import { useCallback, useRef, useState, type PointerEvent } from "react";
import { AREAS, WORKS, type AreaId, type Work } from "../data/works";
import { useReveal } from "../hooks/useReveal";
import { TechList } from "./TechList";
import { WorkModal } from "./WorkModal";

type Filter = AreaId | "all";

function areaTitle(id: AreaId): string {
	return AREAS.find((area) => area.id === id)?.title ?? "";
}

interface WorkRowProps {
	readonly work: Work;
	readonly index: number;
	readonly onHover: (work: Work | null) => void;
	readonly onOpen: (work: Work) => void;
}

function WorkRow({ work, index, onHover, onOpen }: WorkRowProps) {
	const content = (
		<>
			<span className="work-row__index mono">{String(index + 1).padStart(2, "0")}</span>
			{work.thumbnail && <img className="work-row__thumb" src={work.thumbnail} alt="" loading="lazy" />}
			<div className="work-row__main">
				<h3 className="work-row__title">{work.title}</h3>
				<p className="work-row__summary">{work.summary}</p>
			</div>
			<div className="work-row__side">
				<span className="mono">{areaTitle(work.area)}</span>
				<TechList tech={work.tech} />
			</div>
			<span className="work-row__arrow" aria-hidden>
				↗
			</span>
		</>
	);

	return (
		<li className="work-row" data-reveal onPointerEnter={() => onHover(work)} onPointerLeave={() => onHover(null)}>
			<div
				className="work-row__inner"
				role="button"
				tabIndex={0}
				aria-haspopup="dialog"
				onClick={() => onOpen(work)}
				onKeyDown={(event) => {
					if (event.key !== "Enter" && event.key !== " ") return;
					event.preventDefault();
					onOpen(work);
				}}
			>
				{content}
			</div>
		</li>
	);
}

function Preview({ work }: { readonly work: Work | null }) {
	return (
		<div className={`preview ${work ? "is-open" : ""}`} aria-hidden>
			{work?.video ? (
				<video key={work.id} src={work.video} autoPlay muted loop playsInline />
			) : work?.thumbnail ? (
				<img key={work.id} src={work.thumbnail} alt="" />
			) : (
				<div className="preview__fallback">
					<span className="mono">{work ? areaTitle(work.area) : ""}</span>
					<strong>{work?.title}</strong>
				</div>
			)}
		</div>
	);
}

export function Works() {
	const [filter, setFilter] = useState<Filter>("all");
	const [hovered, setHovered] = useState<Work | null>(null);
	const [opened, setOpened] = useState<Work | null>(null);
	const closeModal = useCallback(() => setOpened(null), []);
	const previewRef = useRef<HTMLDivElement>(null);
	const visible = filter === "all" ? WORKS : WORKS.filter((work) => work.area === filter);
	useReveal(filter);

	const movePreview = (event: PointerEvent<HTMLDivElement>) => {
		const bounds = event.currentTarget.getBoundingClientRect();
		previewRef.current?.style.setProperty("--x", `${event.clientX - bounds.left}px`);
		previewRef.current?.style.setProperty("--y", `${event.clientY - bounds.top}px`);
	};

	return (
		<section id="trabalhos" className="section">
			<header className="section__head" data-reveal>
				<p className="mono section__index">01 — Áreas</p>
			</header>

			<div className="areas">
				{AREAS.map((area) => (
					<button
						key={area.id}
						className={`area ${filter === area.id ? "is-active" : ""}`}
						onClick={() => setFilter(filter === area.id ? "all" : area.id)}
						data-reveal
					>
						<span className="area__count mono">{WORKS.filter((work) => work.area === area.id).length} trabalhos</span>
						<span className="area__title">{area.title}</span>
						<span className="area__description">{area.description}</span>
						<span className="area__arrow" aria-hidden>
							→
						</span>
					</button>
				))}
			</div>

			<header className="section__head section__head--split" data-reveal>
				<div>
					<p className="mono section__index">02</p>
					<h2 className="section__title">Trabalhos</h2>
				</div>
				<div className="filters" role="tablist">
					{(["all", ...AREAS.map((area) => area.id)] as Filter[]).map((id) => (
						<button
							key={id}
							role="tab"
							aria-selected={filter === id}
							className={`filter ${filter === id ? "is-active" : ""}`}
							onClick={() => setFilter(id)}
						>
							{id === "all" ? "Todos" : areaTitle(id)}
						</button>
					))}
				</div>
			</header>

			<div className="work-list" onPointerMove={movePreview}>
				<ul>
					{visible.map((work, index) => (
						<WorkRow
							key={work.id}
							work={work}
							index={index}
							onHover={setHovered}
							onOpen={(selected) => {
								setHovered(null);
								setOpened(selected);
							}}
						/>
					))}
				</ul>
				<div ref={previewRef} className="preview-anchor">
					<Preview work={hovered} />
				</div>
			</div>

			<WorkModal work={opened} onClose={closeModal} />
		</section>
	);
}
