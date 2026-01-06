import MagicText from "./MagicText";

export default function AnimatedTextDisplay({ blocks, currentBlockIndex, currentCharIndex }) {
  if (!blocks || blocks.length === 0)
    return <p className="opacity-50 italic text-center">Nenhum bloco.</p>;

  const completed = blocks.slice(0, currentBlockIndex);
  const current = blocks[currentBlockIndex];

  // Mapeamento de fontes fixas por efeito
  const effectFonts = {
    blood: "'Blood Script', serif",      
    glitch: "'Share Tech Mono', monospace",
    water: "'Marck Script', cursive",
    none: "sans-serif"
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {completed.map(b => (
        <div
          key={b.id}
          className="text-center"
          style={{ fontSize: b.fontSize, fontFamily: effectFonts[b.effect] || "sans-serif" }}
        >
          <span className={b.effect === "blood" ? "apply-blood-gooey-filter" : ""}>
            <MagicText block={b} revealCount={b.text.length} />
          </span>
        </div>
      ))}

      {current && (
        <div
          className="text-center"
          style={{ fontSize: current.fontSize, fontFamily: effectFonts[current.effect] || "sans-serif" }}
        >
          <span className={current.effect === "blood" ? "apply-blood-gooey-filter" : ""}>
            <MagicText block={current} revealCount={currentCharIndex} />
          </span>
        </div>
      )}
    </div>
  );
}

