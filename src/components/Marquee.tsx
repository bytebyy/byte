import { Icon } from "./Icon";
import { TECH } from "../data/tech";

export function Marquee() {
	const items = Object.values(TECH);
	const track = [...items, ...items];

	return (
		<div className="marquee" aria-hidden>
			<div className="marquee__track">
				{track.map((tech, index) => (
					<span key={index} className="marquee__item">
						<Icon icon={tech.icon} size={22} />
						{tech.label}
					</span>
				))}
			</div>
		</div>
	);
}
