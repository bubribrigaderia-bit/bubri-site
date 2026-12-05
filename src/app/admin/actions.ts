"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { NATAL_CONSUMER_COVER_ID, NATAL_COVER_ID, NATAL_PRODUCTS } from "@/lib/data/natal";
import { notifyIndexNow } from "@/lib/indexNow";

const CATEGORY_VALUES = ["presentes", "casamentos_eventos", "corporativo", "degustacao"] as const;

// O campo de foto manda "" quando o admin clica em "Remover"; tratamos como "sem foto".
const photoUrlSchema = z.preprocess(
  (value) => (value === "" ? null : value),
  z.string().url().nullable().default(null)
);

const productSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Informe o nome do produto").max(120),
  description: z.string().trim().max(400).default(""),
  price_label: z.string().trim().max(60).default(""),
  categories: z
    .array(z.enum(CATEGORY_VALUES))
    .min(1, "Escolha ao menos uma categoria")
    .refine((list) => new Set(list).size === list.length, "Categoria repetida"),
  photo_url: photoUrlSchema,
  active: z.boolean().default(true),
  display_order: z.number().int().default(0),
});

// Atualiza a página no site e avisa os buscadores (IndexNow) que ela mudou.
function publishChange(...args: Parameters<typeof revalidatePath>) {
  revalidatePath(...args);
  notifyIndexNow();
}

export type ActionResult = { success: true } | { success: false; error: string };

export async function upsertProduct(input: unknown): Promise<ActionResult> {
  const parsed = productSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  const { id, ...values } = parsed.data;

  const { error } = id
    ? await supabase.from("products").update(values).eq("id", id)
    : await supabase.from("products").insert(values);

  if (error) return { success: false, error: error.message };

  publishChange("/cardapio");
  return { success: true };
}

export async function toggleProductActive(id: string, active: boolean): Promise<ActionResult> {
  if (!z.string().uuid().safeParse(id).success) {
    return { success: false, error: "ID de produto inválido" };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("products").update({ active }).eq("id", id);

  if (error) return { success: false, error: error.message };

  publishChange("/cardapio");
  return { success: true };
}

export async function deleteProduct(id: string): Promise<ActionResult> {
  if (!z.string().uuid().safeParse(id).success) {
    return { success: false, error: "ID de produto inválido" };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) return { success: false, error: error.message };

  publishChange("/cardapio");
  return { success: true };
}

const pillarSchema = z.object({
  id: z.string().uuid(),
  title: z.string().trim().min(1).max(80),
  description: z.string().trim().min(1).max(300),
  intro: z.string().trim().max(600).default(""),
  photo_url: photoUrlSchema,
});

export async function updatePillar(input: unknown): Promise<ActionResult> {
  const parsed = pillarSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const { id, ...values } = parsed.data;
  const supabase = await createClient();
  const { error } = await supabase.from("pillars").update(values).eq("id", id);

  if (error) return { success: false, error: error.message };

  publishChange("/");
  return { success: true };
}

const OCCASION_SLUGS = ["presentes", "casamentos_eventos", "corporativo", "degustacao"] as const;

const occasionPhotoSchema = z.object({
  id: z.string().uuid().optional(),
  occasion_slug: z.enum(OCCASION_SLUGS),
  photo_url: z.string().url("Envie uma foto"),
  caption: z.string().trim().max(160).default(""),
  display_order: z.number().int().default(0),
  active: z.boolean().default(true),
});

export async function upsertOccasionPhoto(input: unknown): Promise<ActionResult> {
  const parsed = occasionPhotoSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  const { id, ...values } = parsed.data;

  const { error } = id
    ? await supabase.from("occasion_photos").update(values).eq("id", id)
    : await supabase.from("occasion_photos").insert(values);

  if (error) return { success: false, error: error.message };

  publishChange("/[ocasiao]", "page");
  return { success: true };
}

export async function deleteOccasionPhoto(id: string): Promise<ActionResult> {
  if (!z.string().uuid().safeParse(id).success) {
    return { success: false, error: "ID de foto inválido" };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("occasion_photos").delete().eq("id", id);

  if (error) return { success: false, error: error.message };

  publishChange("/[ocasiao]", "page");
  return { success: true };
}

const productOccasionMetaSchema = z.object({
  product_id: z.string().uuid(),
  occasion_slug: z.enum(OCCASION_SLUGS),
  position: z.number().int(),
  event_niche: z.enum(["", "mesa_de_doces", "lembrancinhas"]).default(""),
});

export async function setProductOccasionMeta(input: unknown): Promise<ActionResult> {
  const parsed = productOccasionMetaSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("product_occasion_meta")
    .upsert(parsed.data, { onConflict: "product_id,occasion_slug" });

  if (error) return { success: false, error: error.message };

  publishChange("/[ocasiao]", "page");
  return { success: true };
}

const corporateClientSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Informe o nome da empresa").max(120),
  logo_url: photoUrlSchema,
  display_order: z.number().int().default(0),
  active: z.boolean().default(true),
});

export async function upsertCorporateClient(input: unknown): Promise<ActionResult> {
  const parsed = corporateClientSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  const { id, ...values } = parsed.data;

  const { error } = id
    ? await supabase.from("corporate_clients").update(values).eq("id", id)
    : await supabase.from("corporate_clients").insert(values);

  if (error) return { success: false, error: error.message };

  publishChange("/corporativo");
  return { success: true };
}

export async function deleteCorporateClient(id: string): Promise<ActionResult> {
  if (!z.string().uuid().safeParse(id).success) {
    return { success: false, error: "ID de cliente inválido" };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("corporate_clients").delete().eq("id", id);

  if (error) return { success: false, error: error.message };

  publishChange("/corporativo");
  return { success: true };
}

const faqSchema = z.object({
  id: z.string().uuid().optional(),
  question: z.string().trim().min(1, "Informe a pergunta").max(200),
  answer: z.string().trim().min(1, "Informe a resposta").max(600),
  display_order: z.number().int().default(0),
  active: z.boolean().default(true),
});

export async function upsertFaqItem(input: unknown): Promise<ActionResult> {
  const parsed = faqSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  const { id, ...values } = parsed.data;

  const { error } = id
    ? await supabase.from("faq_items").update(values).eq("id", id)
    : await supabase.from("faq_items").insert(values);

  if (error) return { success: false, error: error.message };

  publishChange("/contato");
  return { success: true };
}

export async function deleteFaqItem(id: string): Promise<ActionResult> {
  if (!z.string().uuid().safeParse(id).success) {
    return { success: false, error: "ID de pergunta inválido" };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("faq_items").delete().eq("id", id);

  if (error) return { success: false, error: error.message };

  publishChange("/contato");
  return { success: true };
}

const testimonialSchema = z.object({
  id: z.string().uuid().optional(),
  author_name: z.string().trim().min(1, "Informe o nome de quem avaliou").max(80),
  text: z.string().trim().min(1, "Informe o texto da avaliação").max(700),
  rating: z.number().int().min(1).max(5).default(5),
  display_order: z.number().int().default(0),
  active: z.boolean().default(true),
});

export async function upsertTestimonial(input: unknown): Promise<ActionResult> {
  const parsed = testimonialSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  const { id, ...values } = parsed.data;

  const { error } = id
    ? await supabase.from("testimonials").update(values).eq("id", id)
    : await supabase.from("testimonials").insert(values);

  if (error) return { success: false, error: error.message };

  publishChange("/");
  return { success: true };
}

export async function deleteTestimonial(id: string): Promise<ActionResult> {
  if (!z.string().uuid().safeParse(id).success) {
    return { success: false, error: "ID de depoimento inválido" };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("testimonials").delete().eq("id", id);

  if (error) return { success: false, error: error.message };

  publishChange("/");
  return { success: true };
}

const pageContentEntrySchema = z.object({
  page: z.enum(["home", "sobre", "contato"]),
  section_key: z.string().trim().min(1).max(60),
  content: z.string().trim().max(2000),
});

export async function updatePageContent(entries: unknown): Promise<ActionResult> {
  const parsed = z.array(pageContentEntrySchema).min(1).safeParse(entries);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("page_content")
    .upsert(parsed.data, { onConflict: "page,section_key" });

  if (error) return { success: false, error: error.message };

  publishChange(`/${parsed.data[0].page === "home" ? "" : parsed.data[0].page}`);
  return { success: true };
}

const settingsSchema = z.object({
  whatsapp_number: z
    .string()
    .trim()
    .regex(/^\d{10,13}$/, "Use só números, com DDI e DDD (ex: 5511999999999)"),
  business_hours: z.string().trim().min(1).max(120),
  instagram_handle: z.string().trim().min(1).max(60),
  google_reviews_url: z.string().trim().url("Informe uma URL válida"),
  delivery_text: z.string().trim().min(1).max(300),
});

export async function updateSiteSettings(input: unknown): Promise<ActionResult> {
  const parsed = settingsSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  const { data: existing } = await supabase.from("site_settings").select("id").limit(1).single();

  if (!existing) return { success: false, error: "Configurações do site não encontradas" };

  const { error } = await supabase
    .from("site_settings")
    .update(parsed.data)
    .eq("id", existing.id);

  if (error) return { success: false, error: error.message };

  publishChange("/", "layout");
  return { success: true };
}

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const NATAL_PHOTO_IDS = [NATAL_COVER_ID, NATAL_CONSUMER_COVER_ID, ...NATAL_PRODUCTS.map((p) => p.id)];

const natalPhotoSchema = z.object({
  product_id: z.string().refine((id) => NATAL_PHOTO_IDS.includes(id), "Produto de Natal inválido"),
  // "" = voltar para a foto original do catálogo
  photo_url: z.union([z.literal(""), z.string().url()]),
});

export async function setNatalPhoto(input: unknown): Promise<ActionResult> {
  const parsed = natalPhotoSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  const { product_id, photo_url } = parsed.data;

  const { error } = photo_url
    ? await supabase
        .from("natal_photos")
        .upsert({ product_id, photo_url, updated_at: new Date().toISOString() })
    : await supabase.from("natal_photos").delete().eq("product_id", product_id);

  if (error) return { success: false, error: error.message };

  publishChange("/natal-corporativo");
  publishChange("/natal");
  return { success: true };
}

const NATAL_PRODUCT_IDS = NATAL_PRODUCTS.map((p) => p.id);

const natalGalleryAddSchema = z.object({
  product_id: z.string().refine((id) => NATAL_PRODUCT_IDS.includes(id), "Produto de Natal inválido"),
  photo_url: z.string().url("Envie uma foto"),
});

export async function addNatalGalleryPhoto(input: unknown): Promise<ActionResult> {
  const parsed = natalGalleryAddSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  const { data: last } = await supabase
    .from("natal_gallery")
    .select("display_order")
    .eq("product_id", parsed.data.product_id)
    .order("display_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = await supabase
    .from("natal_gallery")
    .insert({ ...parsed.data, display_order: (last?.display_order ?? -1) + 1 });

  if (error) return { success: false, error: error.message };

  publishChange("/natal-corporativo");
  publishChange("/natal");
  return { success: true };
}

export async function deleteNatalGalleryPhoto(id: string): Promise<ActionResult> {
  if (!z.string().uuid().safeParse(id).success) {
    return { success: false, error: "ID de foto inválido" };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("natal_gallery").delete().eq("id", id);

  if (error) return { success: false, error: error.message };

  publishChange("/natal-corporativo");
  publishChange("/natal");
  return { success: true };
}

/** Recebe os ids das fotos extras de um produto na nova ordem. */
export async function reorderNatalGallery(ids: unknown): Promise<ActionResult> {
  const parsed = z.array(z.string().uuid()).min(1).safeParse(ids);
  if (!parsed.success) {
    return { success: false, error: "Ordem de fotos inválida" };
  }

  const supabase = await createClient();
  for (const [index, id] of parsed.data.entries()) {
    const { error } = await supabase
      .from("natal_gallery")
      .update({ display_order: index })
      .eq("id", id);
    if (error) return { success: false, error: error.message };
  }

  publishChange("/natal-corporativo");
  publishChange("/natal");
  return { success: true };
}


export async function uploadImage(formData: FormData): Promise<
  { success: true; url: string } | { success: false; error: string }
> {
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return { success: false, error: "Nenhum arquivo enviado" };
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return { success: false, error: "Envie um arquivo JPG, PNG ou WEBP" };
  }

  if (file.size > MAX_IMAGE_BYTES) {
    return { success: false, error: "O arquivo deve ter até 5MB" };
  }

  const supabase = await createClient();
  const extension = file.name.split(".").pop() ?? "jpg";
  const path = `${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage.from("bubri-media").upload(path, file, {
    contentType: file.type,
    upsert: false,
  });

  if (error) return { success: false, error: error.message };

  const { data } = supabase.storage.from("bubri-media").getPublicUrl(path);
  return { success: true, url: data.publicUrl };
}
