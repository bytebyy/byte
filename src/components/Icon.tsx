import type { SimpleIcon } from "simple-icons";

interface IconProps {
	readonly icon: SimpleIcon;
	readonly size?: number;
	readonly className?: string;
}

export function Icon({ icon, size = 20, className }: IconProps) {
	return (
		<svg
			className={className}
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="currentColor"
			role="img"
			aria-label={icon.title}
		>
			<path d={icon.path} />
		</svg>
	);
}
