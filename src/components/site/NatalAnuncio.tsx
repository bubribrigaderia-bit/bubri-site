import {
  NATAL_ORDER_DEADLINE,
  NATAL_PRODUCTS,
  formatBRL,
  lowestPrice,
} from "@/lib/data/natal";

// Anúncio de Natal no topo da página /natal: os campeões da coleção com as
// fotos do ensaio de Natal 2026 (public/natal/anuncio). Preços vêm de natal.ts.
const DESTAQUES: { id: string; photo: string; hook: string }[] = [
  { id: "joias-de-cacau", photo: "/natal/anuncio/joias-arvore.jpg", hook: "Bombons pintados à mão" },
  { id: "caixa-noel", photo: "/natal/anuncio/noel-tampa.jpg", hook: "Para abrir e dividir" },
  { id: "chocotone", photo: "/natal/anuncio/chocotone.jpg", hook: "O clássico da ceia" },
];

const GALERIA: { src: string; alt: string }[] = [
  { src: "/natal/anuncio/joias-flatlay.jpg", alt: "Caixas Joias de Cacau com bombons vermelhos e verdes" },
  { src: "/natal/anuncio/noel-maos.jpg", alt: "Mãos abrindo a Caixa Noel com biscoitos e chocolates" },
  { src: "/natal/anuncio/caixa-arvore.jpg", alt: "Caixa Bubri pendurada na árvore de Natal" },
  { src: "/natal/anuncio/joias-gaveta.jpg", alt: "Gaveta de bombons Joias de Cacau" },
  { src: "/natal/anuncio/noel-mesa.jpg", alt: "Caixa Noel com biscoitos carimbados e chocolate com pistache" },
  { src: "/natal/anuncio/caixa-maos.jpg", alt: "Caixa Bubri com fita caramelo sendo entregue de presente" },
  { src: "/natal/anuncio/joias-aberta.jpg", alt: "Joias de Cacau aberta em frente à árvore de Natal" },
  { src: "/natal/anuncio/noel-fita.jpg", alt: "Caixa Noel com fita Bubri" },
];

export function NatalAnuncio() {
  const destaques = DESTAQUES.map((d) => {
    const product = NATAL_PRODUCTS.find((p) => p.id === d.id);
    return product ? { ...d, product } : null;
  }).filter((d) => d !== null);

  return (
    <section aria-labelledby="natal-anuncio" className="mx-auto max-w-5xl px-6 w-full">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#2b1a0e] text-white shadow-2xl">
        <div className="flex flex-col gap-8 p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#e2c892]">
                Os queridinhos deste Natal
              </span>
              <h2
                id="natal-anuncio"
                className="font-display text-3xl md:text-[2.6rem] leading-[1.1] text-balance text-[#f3dfb4]"
              >
                Presente bonito por fora. Inesquecível por dentro.
              </h2>
              <p className="text-white/85">
                Feitos à mão em São Paulo e entregues prontos para presentear, com fita, tag De-Para
                e sacola. É só escolher para quem.
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
              <span className="rounded-full bg-[#6b0a24] px-4 py-2 text-sm font-semibold text-[#f3dfb4]">
                Pedidos até {NATAL_ORDER_DEADLINE} · vagas limitadas
              </span>
              <span className="text-sm text-white/70">Em até 12x</span>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-3">
            {destaques.map(({ id, photo, hook, product }) => (
              <li key={id}>
                <a
                  href="#colecao"
                  className="group relative block overflow-hidden rounded-2xl border-2 border-[#c9a86a]/50 aspect-[4/5]"
                >
                  <img
                    src={photo}
                    alt={product.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-4">
                    <span className="text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-[#e2c892]">
                      {hook}
                    </span>
                    <span className="font-display text-2xl text-white">{product.name}</span>
                    <span className="text-sm text-white/90">
                      {product.fromPrice ? "a partir de " : ""}
                      <strong className="text-[#f3dfb4] text-base">
                        {formatBRL(lowestPrice(product))}
                      </strong>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div
            className="-mx-6 md:-mx-10 flex gap-3 overflow-x-auto px-6 md:px-10 pb-2 snap-x snap-mandatory [scrollbar-width:thin]"
            aria-label="Fotos da coleção de Natal"
          >
            {GALERIA.map((g) => (
              <img
                key={g.src}
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="h-44 md:h-56 aspect-[2/3] shrink-0 snap-start rounded-xl object-cover"
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#colecao"
              className="bg-[#c9a86a] text-[#3c2815] font-bold px-7 py-3.5 rounded-full shadow-lg hover:-translate-y-0.5 hover:bg-[#d9ba7e] transition-all"
            >
              Escolher meu presente
            </a>
            <span className="text-sm text-white/70">Monte o pedido aqui e finalize pelo WhatsApp.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
