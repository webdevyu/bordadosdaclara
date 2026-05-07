export type StoreLinkVariant = "primary" | "secondary" | "soft";

export type StoreLink = {
    id: string;
    label: string;
    description?: string;
    href: string;
    variant?: StoreLinkVariant;
    isExternal?: boolean;
};

export type SocialLink = {
    id: string;
    label: string;
    href: string;
};

export const storeProfile = {
    name: "Bordados da Clara",
    handle: "@claradosbordados",
    headline: "arte bordada à mão",
    description:
        "Bordados personalizados feitos no Ceará, com cuidado, delicadeza e afeto em cada ponto.",
    numberHref:
        "https://wa.me/5588988080629?text=Oi%21%20Quero%20fazer%20uma%20encomenda%20de%20bordado.",
};

export const featuredLink: StoreLink = {
    id: "orcamento",
    label: "Começar minha encomenda",
    description: "Me conte sua ideia, prazo e referências pelo WhatsApp.",
    href: storeProfile.numberHref,
    variant: "primary",
    isExternal: true,
};

export const storeLinks: StoreLink[] = [
    {
        id: "catalogo",
        label: "Ver catálogo de inspirações",
        description:
            "Conheça peças já produzidas e possibilidades de bordados personalizados.",
        href: "/catalogo",
        variant: "soft",
    },
    {
        id: "como-funciona",
        label: "Como funcionam as encomendas",
        description: "Prazos, valores, envio, arte e produção.",
        href: "#encomendas",
        variant: "soft",
    },
];
export const socialLinks: SocialLink[] = [
    {
        id: "whatsapp",
        label: "WhatsApp",
        href: storeProfile.numberHref,
    },
];