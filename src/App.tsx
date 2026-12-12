import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Nav } from "./components/Nav";
import { Pricing } from "./components/Pricing";
import { Works } from "./components/Works";

export function App() {
	return (
		<>
			<div className="grain" aria-hidden />
			<Nav />
			<main>
				<Hero />
				<Marquee />
				<Works />
				<Pricing />
				<Contact />
			</main>
		</>
	);
}
