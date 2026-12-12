import { Icon } from "./Icon";
import { TECH, type TechId } from "../data/tech";

export function TechList({ tech }: { readonly tech: readonly TechId[] }) {
	return (
		<ul className="tech-list">
			{tech.map((id) => (
				<li key={id} className="tech-chip" title={TECH[id].label}>
					<Icon icon={TECH[id].icon} size={14} />
					{TECH[id].label}
				</li>
			))}
		</ul>
	);
}
