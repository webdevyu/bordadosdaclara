export type OrderGuideline = {
    id: string;
    title: string;
    description: string[];
    highlight?: string;
};

export const orderGuidelines: OrderGuideline[] = [
    {
        id: "contato",
        title: "Contato",
        description: [
            "Me chame no direct ou pelo WhatsApp para iniciar sua encomenda.",
            "Me conte o tema, como maternidade, casamento, decoração, retratos ou frases, e envie uma imagem de referência ou uma ideia em mente.",
        ],
    },
    {
        id: "prazo",
        title: "Prazo",
        description: [
            "Me conte para qual data você precisa da peça.",
            "Trabalho com um prazo de produção de até 15 dias.",
            "Como cada bordado é feito manualmente, recomendo que o pedido seja feito com antecedência.",
        ],
        highlight: "até 15 dias",
    },
    {
        id: "valor",
        title: "Valor",
        description: [
            "O valor da peça é definido de acordo com a complexidade do desenho e o prazo escolhido.",
            "Para garantir sua vaga na agenda, solicito o envio de 50% do valor via Pix ou a confirmação do pagamento via cartão.",
        ],
        highlight: "50%",
    },
    {
        id: "envio",
        title: "Envio",
        description: [
            "Em Sobral, o valor da entrega é definido de acordo com o bairro.",
            "Realizamos envios para todo o país, com frete calculado via CEP.",
            "O custo do envio é de responsabilidade do cliente.",
        ],
    },
    {
        id: "arte",
        title: "Arte",
        description: [
            "Após a confirmação, eu crio o esboço da sua arte e envio para você aprovar.",
            "Alinhamos os detalhes juntos. A produção do bordado só começa quando a arte estiver exatamente como você sonhou.",
        ],
    },
    {
        id: "producao",
        title: "Produção",
        description: [
            "Com a arte aprovada, é hora de dar vida aos pontos.",
            "Assim que finalizado, seu bordado é cuidadosamente embalado e enviado para o seu endereço.",
        ],
    },
];