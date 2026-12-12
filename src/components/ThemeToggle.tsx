import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

function readTheme(): Theme {
	return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function ThemeToggle() {
	const [theme, setTheme] = useState<Theme>(readTheme);

	useEffect(() => {
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem(STORAGE_KEY, theme);
		} catch {
			return;
		}
	}, [theme]);

	const next: Theme = theme === "dark" ? "light" : "dark";

	return (
		<button
			className="theme-toggle"
			onClick={() => setTheme(next)}
			aria-label={next === "dark" ? "Ativar tema escuro" : "Ativar tema claro"}
			title={next === "dark" ? "Tema escuro" : "Tema claro"}
		>
			<svg className="theme-toggle__sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
				<circle cx="12" cy="12" r="4.5" />
				<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
			</svg>
			<svg className="theme-toggle__moon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
				<path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
			</svg>
		</button>
	);
}
