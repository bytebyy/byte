import { useEffect, useRef, useState } from "react";
import { siDiscord } from "simple-icons";
import { DISCORD_PROFILE } from "../data/profile";
import { Icon } from "./Icon";

function Avatar({ size, className }: { readonly size: number; readonly className?: string }) {
	const [failed, setFailed] = useState(false);

	return (
		<span className={`avatar ${className ?? ""}`} style={{ width: size, height: size }}>
			{failed ? (
				<span className="avatar__fallback">{DISCORD_PROFILE.displayName[0]}</span>
			) : (
				<img src={DISCORD_PROFILE.avatar} alt={DISCORD_PROFILE.displayName} onError={() => setFailed(true)} />
			)}
		</span>
	);
}

export function ProfilePopout() {
	const [open, setOpen] = useState(false);
	const [copied, setCopied] = useState(false);
	const [bannerFailed, setBannerFailed] = useState(false);
	const rootRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!open) return;

		const onPointerDown = (event: PointerEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
		};
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpen(false);
		};

		document.addEventListener("pointerdown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("pointerdown", onPointerDown);
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [open]);

	const copyUsername = async () => {
		try {
			await navigator.clipboard.writeText(DISCORD_PROFILE.username);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1600);
		} catch {
			setCopied(false);
		}
	};

	return (
		<div className="profile" ref={rootRef}>
			<button
				className={`profile__trigger ${open ? "is-open" : ""}`}
				onClick={() => setOpen((value) => !value)}
				aria-expanded={open}
				aria-haspopup="dialog"
				aria-label="Ver meu perfil"
			>
				<Avatar size={40} />
				<span className="profile__status" />
			</button>

			{open && (
				<div className="popout" role="dialog" aria-label={`Perfil de ${DISCORD_PROFILE.displayName}`}>
					<div className="popout__banner">
						{!bannerFailed && <img src={DISCORD_PROFILE.banner} alt="" onError={() => setBannerFailed(true)} />}
					</div>

					<div className="popout__avatar-wrap">
						<Avatar size={88} className="popout__avatar" />
						<span className="popout__status" title="Online" />
					</div>

					<div className="popout__body">
						<h3 className="popout__name">{DISCORD_PROFILE.displayName}</h3>
						<p className="popout__username">
							{DISCORD_PROFILE.username} <span>•</span> {DISCORD_PROFILE.headline}
						</p>

						<div className="popout__section">
							<p className="popout__label">Sobre mim</p>
							<p className="popout__bio">{DISCORD_PROFILE.bio}</p>
						</div>

						<div className="popout__actions">
							<a className="popout__btn popout__btn--primary" href={DISCORD_PROFILE.url} target="_blank" rel="noreferrer">
								<Icon icon={siDiscord} size={16} />
								Abrir no Discord
							</a>
							<button className="popout__btn" onClick={copyUsername}>
								{copied ? "Copiado!" : "Copiar usuário"}
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
