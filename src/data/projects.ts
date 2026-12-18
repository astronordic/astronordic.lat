export const DISCORD = "astronordic";
export const GITHUB = "astronordic";

export interface Project {
  id: "trokano" | "trustly" | "buddah" | "neonauth" | "menovapay" | "flark";
  name: string;
  url: string;
  summary: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    id: "trokano",
    name: "trokano",
    url: "https://trokano.com",
    summary: "Marketplace de contas, itens e serviços de jogos. O Pix fica retido até a entrega ser confirmada.",
    tags: ["marketplace", "pix", "custódia"],
  },
  {
    id: "trustly",
    name: "trustly mm",
    url: "https://trustlymm.com",
    summary: "Middleman com custódia no Discord. O vendedor só recebe depois que o comprador confirma.",
    tags: ["discord", "custódia", "pix"],
  },
  {
    id: "buddah",
    name: "buddah marketplace",
    url: "https://buddah.flarkgroup.com",
    summary: "Vitrine de contas de jogos verificadas, com compra imediata ou oferta. Fecha no Discord.",
    tags: ["vitrine", "ofertas", "discord"],
  },
  {
    id: "neonauth",
    name: "neonauth",
    url: "https://auth.flarkgroup.com",
    summary: "Verificação e recuperação de membros. Se o servidor cair, a comunidade volta com o cargo certo.",
    tags: ["oauth2", "backup", "cargos"],
  },
  {
    id: "menovapay",
    name: "menovapay",
    url: "https://menovapay.com",
    summary: "Gateway de pagamento para lojas e plataformas digitais receberem dos seus clientes.",
    tags: ["gateway", "pix", "webhooks"],
  },
  {
    id: "flark",
    name: "flark group",
    url: "https://flarkgroup.com",
    summary: "O grupo que desenvolve e opera esses produtos, da ideia à operação.",
    tags: ["web", "discord", "operação"],
  },
];
