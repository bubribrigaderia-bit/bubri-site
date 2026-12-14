import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/lib/data/settings";
import { getNatalGallery, getNatalPhotos } from "@/lib/data/natalPhotos";
import {
  NATAL_CONSUMER_COVER_ID,
  NATAL_CONSUMER_COVER_PHOTO,
  NATAL_CONSUMER_DELIVERY_TEXT,
  NATAL_CONSUMER_PAYMENT_TEXT,
  NATAL_CONSUMER_REASONS,
  NATAL_CONSUMER_STEPS,
  NATAL_ORDER_DEADLINE,
  NATAL_YEAR,
} from "@/lib/data/natal";
import { NatalCatalog } from "@/components/site/NatalCatalog";
import { NatalAnuncio } from "@/components/site/NatalAnuncio";
import { Reveal } from "@/components/site/Reveal";
import { JsonLd } from "@/components/site/JsonLd";
import { buildWhatsAppLink, formatPhoneForDisplay } from "@/lib/whatsapp";
import { NATAL_CONSUMER_DESCRIPTION, natalCatalogJsonLd } from "@/lib/seo";

// Natal para o cliente final (pessoa física). Mesmos produtos do Natal
// Corporativo, com textos sem "empresa", mais as sobremesas da ceia.
export const metadata: Metadata = {
  title: `Presentes e Doces de Natal em São Paulo ${NATAL_YEAR}`,
  description: NATAL_CONSUMER_DESCRIPTION,
  alternates: { canonical: "/natal" },
  openGraph: {
    title: `Natal ${NATAL_YEAR} | Bubri Confeitaria`,
    description: NATAL_CONSUMER_DESCRIPTION,
    images: [NATAL_CONSUMER_COVER_PHOTO],
  },
};

const WAVE_PATH =
  "M0,64 C220,20 400,20 720,56 C1000,88 1200,92 1440,48 L1440,100 L0,100 Z";

export default async function NatalPage() {
  const [settings, photos, galleryItems] = await Promise.all([
    getSiteSettings(),
    getNatalPhotos(),
    getNatalGallery(),
  ]);
  const gallery = Object.fromEntries(
    Object.entries(galleryItems).map(([id, items]) => [id, items.map((item) => item.photo_url)])
  );

  const whatsapp = buildWhatsAppLink(
    settings.whatsapp_number,
    `Oi! Vim pela página de Natal ${NATAL_YEAR} e quero saber mais sobre os doces de Natal.`
  );

  return (
    <div className="flex flex-col gap-16 pb-24">
      <JsonLd data={natalCatalogJsonLd(photos, "cliente")} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-wine text-white">
        <div className="mx-auto max-w-5xl px-6 pt-12 pb-20 md:pt-16 md:pb-28 grid gap-10 md:grid-cols-[1.15fr_1fr] items-center">
          <div className="flex flex-col gap-5">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#e2c892]">
              Bubri · Natal {NATAL_YEAR}
            </span>
            <h1 className="font-display text-4xl md:text-5xl leading-[1.1] text-balance text-[#f3dfb4]">
              Mais que um doce, uma experiência natalina.
            </h1>
            <p className="text-white/90 max-w-prose">
              Presentes para quem você ama, lembrancinhas para o amigo secreto e sobremesas para a
              ceia. Chocotone recheado, bombons pintados à mão, kits e tortas artesanais feitos em
              São Paulo, prontos para presentear com fita, tag De-Para e sacola.
            </p>
            <div className="flex flex-wrap gap-3 mt-1">
              <a
                href="#colecao"
                className="bg-[#c9a86a] text-[#3c2815] font-bold px-7 py-3.5 rounded-full shadow-lg hover:-translate-y-0.5 hover:bg-[#d9ba7e] transition-all"
              >
                Ver a coleção e montar o pedido
              </a>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-[#c9a86a] text-[#f3dfb4] font-bold px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors"
              >
                Falar no WhatsApp
              </a>
            </div>
            <p className="inline-flex self-start items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-[#f3dfb4]">
              <span aria-hidden="true">✦</span>
              Pedidos de Natal até {NATAL_ORDER_DEADLINE} · em até 12x
            </p>
          </div>
          <img
            src={photos[NATAL_CONSUMER_COVER_ID] ?? NATAL_CONSUMER_COVER_PHOTO}
            alt="Presentes e doces de Natal da Bubri"
            fetchPriority="high"
            className="w-full max-w-sm md:max-w-none justify-self-center rounded-[2rem] shadow-2xl aspect-[5/6] object-cover border-4 border-[#c9a86a]/60"
          />
        </div>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-10 md:h-16 text-paper"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <path fill="currentColor" d={WAVE_PATH} />
        </svg>
      </section>

      {/* Anúncio: destaques com as fotos do ensaio de Natal */}
      <NatalAnuncio />

      {/* Sobre */}
      <Reveal className="mx-auto max-w-5xl px-6 w-full">
        <div className="flex flex-col gap-3 max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl text-ink">
            Doces que dão vontade de dar de presente
          </h2>
          <p className="text-graphite leading-relaxed">
            A Bubri nasceu em 2019, na cozinha de um apartamento, com uma ideia simples: fazer doces
            que as pessoas tenham vontade de dar de presente. Neste Natal, a coleção foi pensada para
            chegar à ceia, à troca de presentes e à casa de quem você quer bem.
          </p>
        </div>
      </Reveal>

      {/* Coleção + montador de pedido */}
      <NatalCatalog
        whatsappNumber={settings.whatsapp_number}
        photos={photos}
        gallery={gallery}
        audience="cliente"
      />

      {/* Por que a Bubri */}
      <Reveal className="mx-auto max-w-5xl px-6 w-full flex flex-col gap-6">
        <h2 className="font-display text-3xl md:text-4xl text-ink">Feito com carinho, do doce à fita</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NATAL_CONSUMER_REASONS.map((reason) => (
            <div
              key={reason.title}
              className="bg-paper-raised rounded-2xl border-2 border-gold p-5 flex flex-col gap-1.5"
            >
              <p className="font-display text-lg text-ink">{reason.title}</p>
              <p className="text-sm text-graphite leading-relaxed">{reason.text}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Como pedir */}
      <Reveal className="mx-auto max-w-5xl px-6 w-full flex flex-col gap-6">
        <h2 className="font-display text-3xl md:text-4xl text-ink">Como pedir</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {NATAL_CONSUMER_STEPS.map((step, i) => (
            <li key={i} className="bg-paper-raised rounded-2xl p-5 flex flex-col gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-wine font-display text-lg text-[#f3dfb4]">
                {i + 1}
              </span>
              <p className="text-sm text-graphite leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line p-5 flex flex-col gap-3">
            <div>
              <p className="font-display text-lg text-ink">Prazo</p>
              <p className="text-sm text-graphite leading-relaxed">
                <strong className="text-ink">Pedidos de Natal até {NATAL_ORDER_DEADLINE}.</strong>{" "}
                As vagas de produção são limitadas: quanto antes, mais datas disponíveis.
              </p>
            </div>
            <div>
              <p className="font-display text-lg text-ink">Pagamento</p>
              <p className="text-sm text-graphite">{NATAL_CONSUMER_PAYMENT_TEXT}</p>
            </div>
          </div>
          <div className="rounded-2xl border border-line p-5 flex flex-col gap-2">
            <p className="font-display text-lg text-ink">Entrega e retirada</p>
            {NATAL_CONSUMER_DELIVERY_TEXT.map((t) => (
              <p key={t} className="text-sm text-graphite leading-relaxed">
                {t}
              </p>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Para empresas */}
      <Reveal className="mx-auto max-w-5xl px-6 w-full">
        <Link
          href="/natal-corporativo"
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border-2 border-gold bg-paper-raised p-6 hover:shadow-lg transition-shadow"
        >
          <span className="flex flex-col gap-1">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent-ink">
              Vai presentear em nome de uma empresa?
            </span>
            <span className="font-display text-xl text-ink">
              Temos o Natal Corporativo, com a marca da empresa na tag e nota fiscal.
            </span>
          </span>
          <span className="shrink-0 font-semibold text-accent-ink group-hover:translate-x-1 transition-transform">
            Ver Natal Corporativo →
          </span>
        </Link>
      </Reveal>

      {/* Contato */}
      <Reveal className="mx-auto max-w-5xl px-6 w-full">
        <div className="bg-paper-raised rounded-2xl p-6 md:p-8 flex flex-col gap-4 items-start">
          <h2 className="font-display text-2xl md:text-3xl text-ink">Ficou com alguma dúvida?</h2>
          <p className="text-graphite">
            Fale com a gente no WhatsApp {formatPhoneForDisplay(settings.whatsapp_number)}.
          </p>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-white font-bold px-8 py-4 rounded-full shadow-lg text-base md:text-lg hover:opacity-90 hover:-translate-y-0.5 transition-all"
          >
            Falar no WhatsApp
          </a>
        </div>
      </Reveal>
    </div>
  );
}
