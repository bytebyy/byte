import { siDiscord, siRoblox, siX, type SimpleIcon } from "simple-icons";

export interface Social {
	readonly label: string;
	readonly handle: string;
	readonly href: string;
	readonly icon: SimpleIcon;
}

export const PROFILE = {
	name: "Byte",
	role: "Programador Roblox & Web",
	yearsCoding: 4,
	location: "Brasil",
	tagline: "Sistemas Roblox que aguentam jogador de verdade. Sites que fazem a pessoa parar de rolar.",
} as const;

export const DISCORD_PROFILE = {
	displayName: "Bytee",
	username: "bytebyy",
	headline: "Developer / Creator",
	bio: "4+ anos programando. Roblox, sites e o que mais der pra codar.",
	avatar: "profile/avatar.jpg",
	banner: "profile/banner.gif",
	url: "https://discord.com/users/1543075905428004960",
} as const;

export const SOCIALS: readonly Social[] = [
	{ label: "Discord", handle: "bytebyy", href: "https://discord.com/users/1543075905428004960", icon: siDiscord },
	{ label: "Roblox", handle: "BLSDsnow", href: "https://www.roblox.com/search/users?keyword=BLSDsnow", icon: siRoblox },
	{ label: "X", handle: "@bytefbx", href: "https://x.com/bytefbx", icon: siX },
];
