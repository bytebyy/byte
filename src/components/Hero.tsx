import { useRef, type CSSProperties, type PointerEvent } from "react";
import { siLuau, siReact, siTypescript } from "simple-icons";
import { PROFILE } from "../data/profile";
import { CodeWindow } from "./CodeWindow";
import { Icon } from "./Icon";

export function Hero() {
	const visualRef = useRef<HTMLDivElement>(null);
	const letters = PROFILE.name.toUpperCase().split("");

	const onPointerMove = (event: PointerEvent<HTMLElement>) => {
		const x = event.clientX / window.innerWidth - 0.5;
		const y = event.clientY / window.innerHeight - 0.5;
		visualRef.current?.style.setProperty("--mx", x.toFixed(3));
		visualRef.current?.style.setProperty("--my", y.toFixed(3));
	};

	return (
		<section id="topo" className="hero" onPointerMove={onPointerMove}>
			<div className="hero__grid">
				<div className="hero__intro">
					<h1 className="hero__title" aria-label={PROFILE.name}>
						{letters.map((letter, index) => (
							<span key={index} className="hero__letter" style={{ animationDelay: `${index * 90}ms` }} aria-hidden>
								{letter}
							</span>
						))}
					</h1>
					<p className="hero__role">{PROFILE.role}</p>
					<p className="hero__tagline">{PROFILE.tagline}</p>
					<div className="hero__actions">
						<a className="btn" href="#trabalhos">
							Ver trabalhos
						</a>
						<a className="btn btn--ghost" href="#precos">
							Preços
						</a>
					</div>
					<dl className="hero__stats">
						<div>
							<dt>{PROFILE.yearsCoding}+</dt>
							<dd>anos programando</dd>
						</div>
						<div>
							<dt>2</dt>
							<dd>áreas: Roblox e Web</dd>
						</div>
						<div>
							<dt>100%</dt>
							<dd>código tipado</dd>
						</div>
					</dl>
				</div>

				<div className="hero__visual" ref={visualRef}>
					<CodeWindow />

					<div className="float-card float-card--top" style={{ "--depth": 30 } as CSSProperties}>
						<span className="float-card__check">✓</span>
						<div>
							<strong>0 memory leaks</strong>
							<span>cleanup em tudo</span>
						</div>
					</div>

					<div className="float-card float-card--side" style={{ "--depth": -40 } as CSSProperties}>
						<div className="float-card__icons">
							<Icon icon={siLuau} size={18} />
							<Icon icon={siTypescript} size={18} />
							<Icon icon={siReact} size={18} />
						</div>
						<span>Luau · TS · React</span>
					</div>

					<div className="float-card float-card--bottom" style={{ "--depth": 22 } as CSSProperties}>
						<span className="float-card__pulse" />
						<div>
							<strong>Server-authoritative</strong>
							<span>nunca confie no client</span>
						</div>
					</div>

				</div>
			</div>

			<a className="hero__scroll mono" href="#trabalhos" aria-label="Rolar para trabalhos">
				<span className="hero__scroll-mouse" />
				role
			</a>
		</section>
	);
}
