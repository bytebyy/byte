import { useEffect, useRef } from "react";

const FOLLOW_SMOOTHING = 0.18;
const INTERACTIVE = "a, button, [data-cursor]";

export function Cursor() {
	const ringRef = useRef<HTMLDivElement>(null);
	const dotRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!window.matchMedia("(pointer: fine)").matches) return;

		const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
		const ring = { ...target };
		let frame = 0;

		const onMove = (event: PointerEvent) => {
			target.x = event.clientX;
			target.y = event.clientY;
			dotRef.current?.style.setProperty("transform", `translate(${target.x}px, ${target.y}px)`);
			const hovering = (event.target as Element | null)?.closest(INTERACTIVE) !== null;
			ringRef.current?.classList.toggle("is-hovering", hovering);
		};

		const animate = () => {
			ring.x += (target.x - ring.x) * FOLLOW_SMOOTHING;
			ring.y += (target.y - ring.y) * FOLLOW_SMOOTHING;
			ringRef.current?.style.setProperty("transform", `translate(${ring.x}px, ${ring.y}px)`);
			frame = requestAnimationFrame(animate);
		};

		document.documentElement.classList.add("has-cursor");
		window.addEventListener("pointermove", onMove);
		frame = requestAnimationFrame(animate);

		return () => {
			document.documentElement.classList.remove("has-cursor");
			window.removeEventListener("pointermove", onMove);
			cancelAnimationFrame(frame);
		};
	}, []);

	return (
		<>
			<div ref={ringRef} className="cursor-ring" aria-hidden />
			<div ref={dotRef} className="cursor-dot" aria-hidden />
		</>
	);
}
