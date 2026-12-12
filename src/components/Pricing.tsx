import { useState } from "react";
import { AREAS, type AreaId } from "../data/works";
import { PRICING, type PriceTier } from "../data/pricing";
import { useReveal } from "../hooks/useReveal";
import { TechList } from "./TechList";

const exact = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const rounded = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function PriceLabel({ tier }: { readonly tier: PriceTier }) {
	if (tier.price === null) return <>Sob consulta</>;
	if (!tier.from) return <>{exact.format(tier.price)}</>;

	return (
		<>
			<span className="tier__from">A partir de</span>
			{rounded.format(tier.price)}
		</>
	);
}

export function Pricing() {
	const [area, setArea] = useState<AreaId>("web");
	const tiers = PRICING.filter((tier) => tier.area === area);
	useReveal(area);

	return (
		<section id="precos" className="section">
			<header className="section__head section__head--split" data-reveal>
				<div>
					<p className="mono section__index">03</p>
					<h2 className="section__title">Preços</h2>
				</div>
				<div className="filters" role="tablist">
					{AREAS.map((option) => (
						<button
							key={option.id}
							role="tab"
							aria-selected={area === option.id}
							className={`filter ${area === option.id ? "is-active" : ""}`}
							onClick={() => setArea(option.id)}
						>
							{option.title}
						</button>
					))}
				</div>
			</header>

			<div className="pricing">
				{tiers.map((tier, index) => (
					<article
						key={tier.id}
						className={`tier ${tier.featured ? "tier--featured" : ""}`}
						data-reveal
						style={{ transitionDelay: `${index * 80}ms` }}
					>
						{tier.featured && <span className="tier__badge mono">mais pedido</span>}
						<h3 className="tier__title">{tier.title}</h3>
						<p className="tier__price">
							<PriceLabel tier={tier} />
						</p>
						<TechList tech={tier.tech} />
						<ul className="tier__includes">
							{tier.includes.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
						<a className="btn btn--block" href="#contato">
							Pedir orçamento
						</a>
					</article>
				))}
			</div>
			<p className="pricing__note mono" data-reveal>
				Valores de referência. O preço final depende do escopo.
			</p>
		</section>
	);
}
