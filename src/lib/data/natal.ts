// Catálogos de Natal 2026. Conteúdo sazonal e fixo, por isso fica no código,
// não no banco. Dois públicos usam a mesma lista de produtos:
//   - "empresa": /natal-corporativo (PDF "B2B Catálogo de Natal 2026")
//   - "cliente": /natal (PDF "Catálogo de Natal 2026 | Bubri Confeitaria")
// Cada produto diz para quem aparece (audiences) e pode ter um texto próprio
// para o cliente final (consumerDescription), sem falar de empresa/marca.
// Para a próxima temporada, basta editar este arquivo e trocar as fotos em
// /public/natal.

export type NatalVariant = { label: string; price: number };

export type NatalAudience = "empresa" | "cliente";

export type NatalProduct = {
  id: string;
  name: string;
  description: string;
  photo: string;
  group: "especiais" | "lembrancas" | "sobremesas";
  /** Em quais páginas o produto aparece. Sem o campo, aparece nas duas. */
  audiences?: NatalAudience[];
  /** Texto para o cliente final (/natal). Sem o campo, usa o description. */
  consumerDescription?: string;
  /** Tamanhos/quantidades com preço próprio. Produto de preço único tem uma só. */
  variants: NatalVariant[];
  /** Sabores que a empresa escolhe no pedido. */
  flavors?: string[];
  /** Sabores que já vêm na caixa (só informativo). */
  includedFlavors?: string[];
  badge?: string;
  /** Preço exibido como "a partir de". */
  fromPrice?: boolean;
};

export const NATAL_YEAR = 2026;
/** Último dia para fazer pedidos de Natal. */
export const NATAL_ORDER_DEADLINE = "20/12";
export const NATAL_SPECIAL_CONDITION_QTY = 20;

// Foto do topo da página. As fotos (capa e produtos) podem ser trocadas no
// /admin → Natal; o que está aqui é a foto original, usada quando não há troca.
export const NATAL_COVER_ID = "capa";
export const NATAL_COVER_PHOTO = "/natal/capa.jpg";
// Capa da página do cliente final (/natal).
export const NATAL_CONSUMER_COVER_ID = "capa-natal";
export const NATAL_CONSUMER_COVER_PHOTO = "/natal/capa-natal.jpg";

export const NATAL_GROUPS: {
  value: NatalProduct["group"];
  title: string;
  subtitle: string;
  consumerSubtitle: string;
}[] = [
  {
    value: "especiais",
    title: "Presentes especiais",
    subtitle: "Para clientes, parceiros, lideranças e diretoria.",
    consumerSubtitle: "Para presentear quem você ama, ou levar para a ceia da família.",
  },
  {
    value: "lembrancas",
    title: "Pequenas lembranças",
    subtitle: "Para presentear a equipe inteira, todas com tag personalizada.",
    consumerSubtitle: "Mimos para o amigo secreto, professores, vizinhos e quem mais merecer.",
  },
  {
    value: "sobremesas",
    title: "Sobremesas para a ceia",
    subtitle: "Tortas e guirlanda de brownie para a mesa de Natal.",
    consumerSubtitle: "Tortas e guirlanda de brownie para a mesa de Natal.",
  },
];

export const NATAL_PRODUCTS: NatalProduct[] = [
  {
    id: "box-presenca",
    name: "Box Presença",
    description:
      "O presente mais completo da coleção: vinho, chocotone artesanal, biscoitos natalinos, pão de mel e latinha de chocolates, reunidos numa caixa com alça dourada. Tudo o que a ceia pede, num presente só. Ideal para diretoria, clientes especiais e parceiros estratégicos.",
    consumerDescription:
      "O presente mais completo da coleção: vinho, chocotone artesanal, biscoitos natalinos, pão de mel e latinha de chocolate, reunidos numa caixa com alça dourada. Tudo o que a ceia pede, num presente só.",
    photo: "/natal/box-presenca.jpg",
    group: "especiais",
    variants: [{ label: "Box Presença", price: 348 }],
    badge: "Quantidade limitada",
  },
  {
    id: "caixa-noel",
    name: "Caixa Noel",
    description:
      "Biscoitos amanteigados com carimbos natalinos, chocolate meio amargo com mix de castanhas e chocolate branco com pistache. Um presente feito para ser aberto e dividido, ideal para equipes, clientes e parceiros.",
    consumerDescription:
      "Biscoitos amanteigados carimbados à mão, chocolate ao leite com mix de castanhas e chocolate branco com pistache. Uma edição de Natal pensada para dividir.",
    photo: "/natal/caixa-noel.jpg",
    group: "especiais",
    variants: [{ label: "Caixa Noel", price: 228 }],
  },
  {
    id: "joias-de-cacau",
    name: "Joias de Cacau",
    description:
      "Dezesseis bombons finos pintados à mão nas cores da árvore, com casquinha brilhante e recheio cremoso. Chegam guardados num porta-joias feito para este Natal.",
    photo: "/natal/joias-de-cacau.jpg",
    group: "especiais",
    variants: [{ label: "Joias de Cacau (16 bombons)", price: 198 }],
    includedFlavors: ["Pistache Crocante", "Nutella Crocante", "Caramelo Salgado", "Frutas Vermelhas"],
    badge: "Edição limitada",
  },
  {
    id: "doce-brinde",
    name: "Doce Brinde",
    description:
      "Um brinde para quem fez o ano ser especial: espumante mini e seis doces finos selecionados, em caixa com visor e tag personalizada da empresa.",
    consumerDescription:
      "Um brinde para quem fez o ano ser especial: espumante mini e seis doces finos selecionados, em caixa com visor e fita Bubri.",
    photo: "/natal/doce-brinde.jpg",
    group: "especiais",
    variants: [{ label: "Doce Brinde", price: 180 }],
  },
  {
    id: "chocotone",
    name: "Chocotone",
    description:
      "O presente clássico de fim de ano. Massa macia e perfumada, com gotas de chocolate, em embalagem personalizada com a tag da sua empresa. Ideal para clientes, parceiros e lideranças.",
    consumerDescription:
      "Massa macia e perfumada, com gotas de chocolate e recheio. Um presente pensado para chegar à ceia e ser dividido com quem importa.",
    photo: "/natal/chocotone.jpg",
    group: "especiais",
    variants: [
      { label: "Mini Chocotone (150 g)", price: 54 },
      { label: "Chocotone Grande (800 g)", price: 142 },
    ],
    flavors: ["Pistache Crocante", "Nutella Crocante", "Brigadeiro", "Ninho c/ Frutas Vermelhas"],
    fromPrice: true,
  },
  {
    id: "doces-finos",
    name: "Doces Finos",
    description:
      "Seleção de doces finos com tema natalino em caixa com visor e fita personalizada. Uma lembrança delicada para presentear toda a equipe, personalizável com a marca da sua empresa.",
    consumerDescription:
      "Uma pequena seleção de doces finos em tema natalino: creme brûlée caramelizado, tartelete com frutas vermelhas, pão de mel e pistache crocante.",
    photo: "/natal/doces-finos.jpg",
    group: "lembrancas",
    variants: [
      { label: "Doces Finos — 2 unid.", price: 21 },
      { label: "Doces Finos — 4 unid.", price: 36 },
      { label: "Doces Finos — 6 unid.", price: 53 },
    ],
    fromPrice: true,
  },
  {
    id: "mini-guirlanda",
    name: "Mini Guirlanda",
    description:
      "Brownie artesanal em formato de guirlanda, com casquinha fina por fora e textura úmida por dentro. Decorada com confeitos de Natal e brigadeiro. Com visor transparente e tag personalizada.",
    consumerDescription:
      "Brownie artesanal em formato de guirlanda, com casquinha fina por fora e textura úmida por dentro. Decorada com confeitos de Natal e brigadeiro.",
    photo: "/natal/mini-guirlanda.jpg",
    group: "lembrancas",
    variants: [{ label: "Mini Guirlanda", price: 16 }],
    badge: "A mais vendida de 2025",
  },
  {
    id: "latinha-de-chocolate",
    name: "Latinha de Chocolate",
    description:
      "Chocolate ao leite com o estalo das drágeas crocantes, numa latinha com design personalizado com a identidade da sua empresa. Um presente que continua na mesa de quem ganhou, levando a sua marca junto.",
    consumerDescription:
      "A lata que ninguém consegue abrir uma vez só. Chocolate ao leite com o estalo das drágeas crocantes, numa latinha que continua na casa de quem ganhou.",
    photo: "/natal/latinha-de-chocolate.jpg",
    group: "lembrancas",
    variants: [{ label: "Latinha de Chocolate", price: 42 }],
  },
  {
    id: "pao-de-mel",
    name: "Pão de Mel",
    description:
      "Pão de mel artesanal com recheio de doce de leite da casa e toque dourado, em formato de presente. Com visor transparente e tag personalizada.",
    consumerDescription:
      "Pão de mel artesanal com recheio de doce de leite da casa e toque dourado, em formato de presente. Uma lembrança delicada para o Natal.",
    photo: "/natal/pao-de-mel.jpg",
    group: "lembrancas",
    variants: [
      { label: "Pão de Mel — individual", price: 13 },
      { label: "Pão de Mel — dupla", price: 25 },
      { label: "Pão de Mel — quarteto", price: 49 },
    ],
    fromPrice: true,
  },
  {
    id: "biscoito-natalino",
    name: "Biscoito Natalino",
    description:
      "O Papai Noel que cabe na palma da mão: biscoito amanteigado artesanal, macio e com aquele sabor de baunilha que lembra infância.",
    photo: "/natal/biscoito-natalino.jpg",
    group: "lembrancas",
    variants: [{ label: "Biscoito Natalino", price: 8 }],
  },
  // Sobremesas: só no catálogo do cliente final (/natal).
  {
    id: "torta-frutas-vermelhas",
    name: "Torta Frutas Vermelhas",
    description:
      "Base amanteigada de chocolate, frosting cremoso de cream cheese e uma generosa camada de geleia artesanal de frutas vermelhas. O equilíbrio entre a suavidade do creme e a acidez das frutas. Serve 8 a 12 fatias.",
    photo: "/natal/torta-frutas-vermelhas.jpg",
    group: "sobremesas",
    audiences: ["cliente"],
    variants: [{ label: "Torta Frutas Vermelhas (8 a 12 fatias)", price: 235 }],
  },
  {
    id: "torta-caramelo-salgado",
    name: "Torta Caramelo Salgado com Chocolate",
    description:
      "Caramelo salgado cremoso, ganache de chocolate meio amargo e lascas de amêndoas tostadas entre as camadas. O doce, o salgado e a intensidade do chocolate, com um toque crocante. Serve 8 a 12 fatias.",
    photo: "/natal/torta-caramelo-salgado.jpg",
    group: "sobremesas",
    audiences: ["cliente"],
    variants: [{ label: "Torta Caramelo Salgado com Chocolate (8 a 12 fatias)", price: 225 }],
  },
  {
    id: "torta-maracuja",
    name: "Torta Maracujá com Chocolate",
    description:
      "Ganache cremosa de maracujá feita com a própria fruta, ganache de chocolate e uma camada de geleia artesanal de maracujá. A intensidade do chocolate com a acidez da fruta. Serve 8 a 12 fatias.",
    photo: "/natal/torta-maracuja.jpg",
    group: "sobremesas",
    audiences: ["cliente"],
    variants: [{ label: "Torta Maracujá com Chocolate (8 a 12 fatias)", price: 220 }],
  },
  {
    id: "guirlanda-de-brownie",
    name: "Guirlanda de Brownie",
    description:
      "Brownie de chocolate com interior macio e casquinha delicada, em formato de guirlanda, decorado com brigadeiro cremoso, morangos frescos e miçangas de Natal. Perfeita para adoçar e compartilhar a ceia. Serve 6 a 8 fatias.",
    photo: "/natal/guirlanda-de-brownie.jpg",
    group: "sobremesas",
    audiences: ["cliente"],
    variants: [{ label: "Guirlanda de Brownie (6 a 8 fatias)", price: 180 }],
  },
];

export function natalProductsFor(audience: NatalAudience): NatalProduct[] {
  return NATAL_PRODUCTS.filter((p) => !p.audiences || p.audiences.includes(audience));
}

export function natalDescription(product: NatalProduct, audience: NatalAudience): string {
  return audience === "cliente" ? (product.consumerDescription ?? product.description) : product.description;
}

// ---- Textos do catálogo do cliente final (/natal) ----

export const NATAL_CONSUMER_REASONS: { title: string; text: string }[] = [
  {
    title: "Feito à mão",
    text: "Cada doce é finalizado à mão, peça por peça. Por ser artesanal, cada um é único.",
  },
  {
    title: "Chocolate nobre",
    text: "Trabalhamos com ingredientes de alta qualidade, com destaque para os chocolates belgas Callebaut e Sicao.",
  },
  {
    title: "Pronto para presentear",
    text: "Todos os produtos acompanham fita, tag de Natal com De-Para e sacola.",
  },
  {
    title: "Em até 12x",
    text: "Pix, transferência ou link de cartão com parcelamento em até 12x.",
  },
];

export const NATAL_CONSUMER_STEPS: string[] = [
  "Monte o seu pedido aqui na página (ou mande pelo WhatsApp) com os produtos, a data e se prefere entrega ou retirada.",
  "A Bubri confirma a disponibilidade, a data e a taxa de entrega.",
  "Faça o pagamento para garantir o pedido. Pedidos não pagos são cancelados para liberar a vaga para outra pessoa.",
];

export const NATAL_CONSUMER_PAYMENT_TEXT =
  "Pix, transferência ou link de cartão com parcelamento em até 12x. O pedido é confirmado com o pagamento do valor integral.";

export const NATAL_CONSUMER_DELIVERY_TEXT: string[] = [
  "Entregamos em todas as regiões de São Paulo, com taxa calculada conforme a localização.",
  "Retirada na nossa fábrica: Rua Sebastião Advíncula da Cunha, 492, Capão Redondo (horário a combinar).",
];

export const NATAL_REASONS: { title: string; text: string }[] = [
  {
    title: "Personalização completa",
    text: "Embalagem, fita e tag com a identidade da sua empresa.",
  },
  {
    title: "Ingredientes de alta qualidade",
    text: "Trabalhamos com chocolate nobre Sicao, do grupo Barry Callebaut.",
  },
  {
    title: "Cuidado que vira percepção de marca",
    text: "Cada doce é finalizado à mão, peça por peça. Quem recebe percebe o capricho e associa esse cuidado à sua empresa.",
  },
  {
    title: "Apresentação completa",
    text: "Todos os presentes acompanham fita personalizada, tag de Natal e sacola.",
  },
  {
    title: "Emissão de nota fiscal",
    text: "Empresa formalizada, com CNPJ ativo e emissão de nota fiscal eletrônica.",
  },
  {
    title: "Condições especiais",
    text: `Presentear a equipe inteira tem condição especial. Para pedidos a partir de ${NATAL_SPECIAL_CONDITION_QTY} unidades, preparamos uma proposta exclusiva para a sua empresa.`,
  },
  {
    title: "Entrega para todo o Brasil",
    text: "Entregamos em todas as regiões de São Paulo e enviamos itens selecionados para todo o Brasil. Consulte os produtos disponíveis para envio nacional.",
  },
];

export const NATAL_STEPS: string[] = [
  "Monte o seu pedido aqui na página (ou mande pelo WhatsApp) com a quantidade, os produtos de interesse e a data de entrega desejada.",
  "Receba a proposta com valores, prazo e prévia da personalização.",
  "Aprove a arte e confirme o pedido com o pagamento.",
];

export const NATAL_PRODUCTION_TEXT =
  "A partir de 7 dias após a aprovação da arte e do pagamento. O prazo exato varia conforme o produto, a quantidade e o nível de personalização, e é confirmado na proposta.";

export const NATAL_PAYMENT_TEXT =
  "Pix, transferência bancária, boleto ou cartão de crédito corporativo.";

export const NATAL_DELIVERY_TEXT: string[] = [
  "Entregamos em todas as regiões de São Paulo, com taxa calculada conforme a localização.",
  "Enviamos para todos os estados do Brasil pelos Correios, com frete calculado conforme o destino.",
];

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  });
}

export function lowestPrice(product: NatalProduct): number {
  return Math.min(...product.variants.map((v) => v.price));
}
