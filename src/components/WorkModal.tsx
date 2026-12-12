import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AREAS, type Work } from "../data/works";
import { TechList } from "./TechList";

interface WorkModalProps {
	readonly work: Work | null;
	readonly onClose: () => void;
}

export function WorkModal({ work, onClose }: WorkModalProps) {
	const closeRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!work) return;

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") onClose();
		};

		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKeyDown);
		closeRef.current?.focus();

		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [work, onClose]);

	if (!work) return null;

	const area = AREAS.find((candidate) => candidate.id === work.area);

	return createPortal(
		<div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={onClose}>
			<article className="modal__panel" onClick={(event) => event.stopPropagation()}>
				<button ref={closeRef} className="modal__close" onClick={onClose} aria-label="Fechar">
					✕
				</button>

				<div className="modal__media">
					{work.video ? (
						<video src={work.video} poster={work.thumbnail} autoPlay muted loop playsInline controls />
					) : work.thumbnail ? (
						<img src={work.thumbnail} alt="" />
					) : (
						<div className="preview__fallback">
							<strong>{work.title}</strong>
						</div>
					)}
				</div>

				<div className="modal__body">
					<div className="modal__meta mono">
						<span>{area?.title}</span>
						<span>{work.year}</span>
					</div>
					<h3 id="modal-title" className="modal__title">
						{work.title}
					</h3>
					<p className="modal__summary">{work.summary}</p>
					<TechList tech={work.tech} />
					{work.href && (
						<a className="btn modal__link" href={work.href} target="_blank" rel="noreferrer">
							Ver projeto ↗
						</a>
					)}
				</div>
			</article>
		</div>,
		document.body,
	);
}
