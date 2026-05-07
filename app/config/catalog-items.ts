export type CatalogCategory =
    | "retrato"
    | "familia"
    | "memoria"
    | "botanico"
    | "homenagem";

export type CatalogItem = {
    id: string;
    title: string;
    category: CatalogCategory;
    description: string;
    imageSrc: string;
    imageAlt: string;
    whatsappMessage: string;
};

export const catalogCategoryLabel: Record<CatalogCategory, string> = {
    retrato: "Retrato",
    familia: "Família",
    memoria: "Memória afetiva",
    botanico: "Botânico",
    homenagem: "Homenagem",
};

export const catalogItems: CatalogItem[] = [
    {
        id: "familia-em-linha",
        title: "Família em linha",
        category: "familia",
        description:
            "Retrato familiar bordado em traço contínuo, ideal para eternizar encontros, gerações e momentos especiais.",
        imageSrc: "/catalog/familia.jpeg",
        imageAlt:
            "Bastidor com bordado em linha preta representando uma família reunida",
        whatsappMessage:
            "Oi! Vi o modelo Família em linha no catálogo e queria encomendar um bordado parecido.",
    },
    {
        id: "retrato-afetivo",
        title: "Retrato afetivo",
        category: "retrato",
        description:
            "Bordado personalizado a partir de uma foto de referência, com traços delicados e composição minimalista.",
        imageSrc: "/catalog/retrato-afetivo.jpeg",
        imageAlt:
            "Bastidor com retrato bordado de três pessoas em traço preto",
        whatsappMessage:
            "Oi! Vi o modelo Retrato afetivo no catálogo e queria saber como encomendar um.",
    },
    {
        id: "morangos-bordados",
        title: "Bordado botânico",
        category: "botanico",
        description:
            "Peça colorida e delicada para quem busca um bordado decorativo com elementos naturais, frutas ou flores.",
        imageSrc: "/catalog/morangos.jpeg",
        imageAlt:
            "Bordado colorido de morangos em tecido cru",
        whatsappMessage:
            "Oi! Vi o bordado botânico com morangos no catálogo e queria encomendar algo nesse estilo.",
    },
    {
        id: "homenagem-bordada",
        title: "Homenagem bordada",
        category: "homenagem",
        description:
            "Uma forma sensível de transformar uma lembrança em arte, preservando pessoas queridas em uma peça feita à mão.",
        imageSrc: "/catalog/homenagem.jpeg",
        imageAlt:
            "Bastidor com retrato bordado de uma senhora sorrindo",
        whatsappMessage:
            "Oi! Vi o modelo Homenagem bordada no catálogo e queria conversar sobre uma encomenda.",
    },
    {
        id: "elo-de-amor-eterno",
        title: "Elo de amor eterno",
        category: "memoria",
        description:
            "Retrato bordado com frase personalizada, pensado para representar vínculos, saudade e histórias familiares.",
        imageSrc: "/catalog/elo-amor-eterno.jpeg",
        imageAlt:
            "Bastidor com retrato de três mulheres e frase bordada Um elo de amor eterno",
        whatsappMessage:
            "Oi! Vi o modelo Elo de amor eterno no catálogo e queria encomendar uma peça personalizada.",
    },
];