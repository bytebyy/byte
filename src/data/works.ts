import type { TechId } from "./tech";

export type AreaId = "roblox" | "web";

export interface Area {
	readonly id: AreaId;
	readonly title: string;
	readonly description: string;
}

export interface Work {
	readonly id: string;
	readonly title: string;
	readonly area: AreaId;
	readonly summary: string;
	readonly tech: readonly TechId[];
	readonly year: number;
	readonly thumbnail?: string;
	readonly video?: string;
	readonly href?: string;
}

export const AREAS: readonly Area[] = [
	{
		id: "roblox",
		title: "Roblox",
		description: "Sistemas, combate, UI e jogos completos. Servidor autoritativo, código tipado e sem memory leak.",
	},
	{
		id: "web",
		title: "Sites / Landing pages",
		description: "Portfólios, landing pages e sites de studio. Rápidos, responsivos e com animação que tem motivo.",
	},
];

const media = (name: string) => ({ thumbnail: `works/${name}.jpg`, video: `works/${name}.mp4` });

export const WORKS: readonly Work[] = [
	{
		id: "buggy",
		title: "Sistema de Veículo",
		area: "roblox",
		summary: "Buggy com suspensão, drift e marca de pneu no chão.",
		tech: ["luau", "roblox-studio"],
		year: 2026,
		...media("buggy"),
	},
	{
		id: "sprite2d",
		title: "Luta 2D com Sprite",
		area: "roblox",
		summary: "Luta lateral em pixel art: combo, dash, defesa, golpe pesado e especial.",
		tech: ["luau", "roblox-studio"],
		year: 2026,
		...media("sprite2d"),
	},
	{
		id: "ishin",
		title: "Ishin Interactive",
		area: "web",
		summary: "Site de um estúdio de jogos: abertura com sakura animada, time de devs e contato.",
		tech: ["html", "css", "js"],
		year: 2026,
		...media("ishin"),
	},
	{
		id: "brisa",
		title: "Brisa AI",
		area: "web",
		summary: "Chat de IA própria com modos Geral, Estudo, Zoeira, Desafio e Código, e fontes nas respostas.",
		tech: ["react", "ts", "node"],
		year: 2026,
		...media("brisa"),
	},
	{
		id: "shark9x",
		title: "Portfólio Shark9x",
		area: "web",
		summary: "Portfólio de dev Roblox com janela de código animada, vídeos dos sistemas e jogos.",
		tech: ["html", "css", "js"],
		year: 2026,
		...media("shark9x"),
	},
	{
		id: "kcoffee",
		title: "Portfólio KCoffee",
		area: "web",
		summary: "Portfólio de artista GFX/2D com galerias em carrossel e mascote que reage na tela.",
		tech: ["html", "css", "js"],
		year: 2026,
		...media("kcoffee"),
	},
];
