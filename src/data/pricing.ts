import type { AreaId } from "./works";
import type { TechId } from "./tech";

export interface PriceTier {
	readonly id: string;
	readonly area: AreaId;
	readonly title: string;
	readonly price: number | null;
	readonly from?: boolean;
	readonly tech: readonly TechId[];
	readonly includes: readonly string[];
	readonly featured?: boolean;
}

export const PRICING: readonly PriceTier[] = [
	{
		id: "site-basic",
		area: "web",
		title: "Site básico",
		price: 120,
		tech: ["html", "css", "js"],
		includes: ["Uma página responsiva", "Animações leves", "Publicação inclusa"],
	},
	{
		id: "landing",
		area: "web",
		title: "Landing page",
		price: 200,
		tech: ["html", "css", "js"],
		includes: ["Seções sob medida", "Vídeo ou 3D no topo", "Otimizada para celular"],
		featured: true,
	},
	{
		id: "site-react",
		area: "web",
		title: "Site React",
		price: 350,
		tech: ["react", "ts", "vite"],
		includes: ["Várias páginas", "Painel para editar conteúdo", "Código tipado"],
	},
	{
		id: "roblox-system",
		area: "roblox",
		title: "Sistema Roblox",
		price: 150,
		from: true,
		tech: ["luau", "roblox-ts"],
		includes: ["Servidor autoritativo", "Código limpo e documentado", "Suporte após a entrega"],
		featured: true,
	},
	{
		id: "roblox-ui",
		area: "roblox",
		title: "UI programada",
		price: 120,
		from: true,
		tech: ["luau", "roblox-ts"],
		includes: ["Montagem a partir da sua arte", "Animações e transições", "Funciona em PC e celular"],
	},
	{
		id: "roblox-game",
		area: "roblox",
		title: "Jogo completo",
		price: 400,
		from: true,
		tech: ["luau", "roblox-ts", "roblox-studio"],
		includes: ["Escopo combinado", "Salvamento com ProfileStore", "Entregas por etapa"],
	},
];
