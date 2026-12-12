import { useEffect } from "react";

export function useReveal(trigger?: unknown) {
	useEffect(() => {
		const elements = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)");
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					entry.target.classList.add("is-visible");
					observer.unobserve(entry.target);
				}
			},
			{ threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
		);

		elements.forEach((element) => observer.observe(element));
		return () => observer.disconnect();
	}, [trigger]);
}
