import {
	siCss,
	siHtml5,
	siJavascript,
	siLuau,
	siNodedotjs,
	siReact,
	siRobloxstudio,
	siTypescript,
	siVite,
	type SimpleIcon,
} from "simple-icons";

export type TechId = "luau" | "roblox-ts" | "roblox-studio" | "html" | "css" | "js" | "ts" | "react" | "vite" | "node";

export interface Tech {
	readonly label: string;
	readonly icon: SimpleIcon;
}

export const TECH: Readonly<Record<TechId, Tech>> = {
	luau: { label: "Luau", icon: siLuau },
	"roblox-ts": { label: "roblox-ts", icon: siTypescript },
	"roblox-studio": { label: "Roblox Studio", icon: siRobloxstudio },
	html: { label: "HTML", icon: siHtml5 },
	css: { label: "CSS", icon: siCss },
	js: { label: "JavaScript", icon: siJavascript },
	ts: { label: "TypeScript", icon: siTypescript },
	react: { label: "React", icon: siReact },
	vite: { label: "Vite", icon: siVite },
	node: { label: "Node.js", icon: siNodedotjs },
};
