export default function MagicText({ block, revealCount }) {
  const text = block.text || "";
  const effect = block.effect || "none";

  return (
    <span
      className="magic-text-container"
      style={{ filter: effect !== "none" ? `url(#${effect}Filter)` : "none" }}
    >
      {text.split("").map((ch, i) => {
        const revealed = i < revealCount;

        return (
          <span
            key={i}
            className={[
              "magic-char",
              revealed ? "is-revealed" : "is-hidden",
              `magic-effect-${effect}`
            ].join(" ")}
            style={{ "--char-index": i }}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        );
      })}
    </span>
  );
}
