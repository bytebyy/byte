import { Icon } from "./Icon";
import { SOCIALS } from "../data/profile";
import { ProfilePopout } from "./ProfilePopout";
import { ThemeToggle } from "./ThemeToggle";

const LINKS = [
	{ href: "#trabalhos", label: "Trabalhos" },
	{ href: "#precos", label: "Preços" },
	{ href: "#contato", label: "Contato" },
];

export function Nav() {
	const discord = SOCIALS[0];

	return (
		<header className="nav">
			<ProfilePopout />
			<nav className="nav__links">
				{LINKS.map((link) => (
					<a key={link.href} href={link.href}>
						{link.label}
					</a>
				))}
			</nav>
			<ThemeToggle />
			<a className="btn btn--small" href={discord.href} target="_blank" rel="noreferrer">
				<Icon icon={discord.icon} size={16} />
				Discord
			</a>
		</header>
	);
}
