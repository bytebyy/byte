import { PROFILE, SOCIALS } from "../data/profile";
import { Icon } from "./Icon";

export function Contact() {
	return (
		<section id="contato" className="section contact">
			<header className="section__head" data-reveal>
				<p className="mono section__index">04</p>
				<h2 className="section__title">Bora fazer algo?</h2>
			</header>

			<div className="socials">
				{SOCIALS.map((social, index) => (
					<a
						key={social.label}
						className="social"
						href={social.href}
						target="_blank"
						rel="noreferrer"
						data-reveal
						style={{ transitionDelay: `${index * 70}ms` }}
					>
						<Icon icon={social.icon} size={32} className="social__icon" />
						<span className="social__label">{social.label}</span>
						<span className="social__handle mono">{social.handle}</span>
						<span className="social__arrow" aria-hidden>
							↗
						</span>
					</a>
				))}
			</div>

			<footer className="footer mono">
				<span>
					© {new Date().getFullYear()} {PROFILE.name}
				</span>
				<span>{PROFILE.location}</span>
			</footer>
		</section>
	);
}
