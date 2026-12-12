import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import { TECH, type TechId } from "../data/tech";

interface Snippet {
	readonly file: string;
	readonly tech: TechId;
	readonly code: string;
}

const SNIPPETS: readonly Snippet[] = [
	{
		file: "StatusEffectService.ts",
		tech: "roblox-ts",
		code: `export class StatusEffectService {
  apply(target: Humanoid, id: EffectId) {
    if (target.Health <= 0) return;
    const effect = STATUS_EFFECTS[id];
    this.track(target).add(effect);
  }
}

// servidor decide. client só mostra.`,
	},
	{
		file: "HitValidator.luau",
		tech: "luau",
		code: `--!strict
local MAX_RANGE = 12

local function isValidHit(player: Player, target: Model): boolean
  local root = player.Character and player.Character.PrimaryPart
  if not root then return false end
  local distance = (root.Position - target:GetPivot().Position).Magnitude
  return distance <= MAX_RANGE
end`,
	},
	{
		file: "Hero.tsx",
		tech: "react",
		code: `export function Hero() {
  const [ref, inView] = useInView();

  return (
    <section ref={ref} className="hero">
      <Title animate={inView}>BYTE</Title>
    </section>
  );
}`,
	},
];

const TYPE_SPEED_MS = 22;
const HOLD_MS = 2600;
const TOKEN_PATTERN =
	/(--.*$|\/\/.*$)|("[^"]*"|'[^']*')|\b(\d+)\b|\b(export|class|const|let|local|function|if|then|return|end|not|and|or|this|import|from)\b|\b([A-Z][A-Za-z_]*)\b|\b([a-z][A-Za-z]*)(?=\()/g;

function highlight(line: string): ReactNode[] {
	const nodes: ReactNode[] = [];
	let cursor = 0;

	for (const match of line.matchAll(TOKEN_PATTERN)) {
		const index = match.index ?? 0;
		if (index > cursor) nodes.push(line.slice(cursor, index));

		const [text, comment, str, num, keyword, type] = match;
		const kind = comment ? "dim" : str ? "str" : num ? "num" : keyword ? "kw" : type ? "type" : "fn";
		nodes.push(
			<span key={index} className={`tok-${kind}`}>
				{text}
			</span>,
		);
		cursor = index + text.length;
	}

	if (cursor < line.length) nodes.push(line.slice(cursor));
	return nodes;
}

export function CodeWindow() {
	const [active, setActive] = useState(0);
	const [typed, setTyped] = useState(0);
	const snippet = SNIPPETS[active];
	const isDone = typed >= snippet.code.length;

	useEffect(() => {
		const timeout = isDone
			? window.setTimeout(() => {
					setActive((current) => (current + 1) % SNIPPETS.length);
					setTyped(0);
				}, HOLD_MS)
			: window.setTimeout(() => setTyped((count) => count + 1), TYPE_SPEED_MS);

		return () => window.clearTimeout(timeout);
	}, [typed, isDone]);

	const selectTab = (index: number) => {
		setActive(index);
		setTyped(0);
	};

	const visibleLines = snippet.code.slice(0, typed).split("\n");
	const totalLines = snippet.code.split("\n").length;

	return (
		<div className="code-window">
			<div className="code-window__bar">
				<div className="code-window__dots" aria-hidden>
					<span />
					<span />
					<span />
				</div>
				<div className="code-window__tabs" role="tablist">
					{SNIPPETS.map((item, index) => (
						<button
							key={item.file}
							role="tab"
							aria-selected={index === active}
							className={`code-window__tab ${index === active ? "is-active" : ""}`}
							onClick={() => selectTab(index)}
						>
							<Icon icon={TECH[item.tech].icon} size={12} />
							{item.file}
						</button>
					))}
				</div>
			</div>
			<pre className="code-window__body" key={active} aria-hidden>
				{Array.from({ length: totalLines }, (_, lineIndex) => {
					const content = visibleLines[lineIndex];
					const hasCaret = lineIndex === visibleLines.length - 1;
					return (
						<div key={lineIndex} className="code-window__line">
							<span className="code-window__number">{lineIndex + 1}</span>
							<span>
								{content !== undefined && highlight(content)}
								{hasCaret && <span className="code-window__caret" />}
							</span>
						</div>
					);
				})}
			</pre>
			<div className="code-window__progress" key={`p${active}`} style={{ animationDuration: `${snippet.code.length * TYPE_SPEED_MS + HOLD_MS}ms` }} />
		</div>
	);
}
