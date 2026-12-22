// Bandeiras em SVG (o Windows não exibe emojis de bandeira).
const stripes = Array.from({ length: 7 }, (_, i) => <rect key={i} y={i * 3.077} width="30" height="1.539" fill="#b22234" />);
const stars = Array.from({ length: 12 }, (_, i) => <circle key={i} cx={1.6 + (i % 4) * 2.9} cy={1.9 + Math.floor(i / 4) * 3.4} r="0.65" fill="#fff" />);

export function Flag({ locale }: { locale: "en" | "es" }) {
  return (
    <svg width="24" height="16" viewBox="0 0 30 20" aria-hidden="true" focusable="false" className="block rounded-[2px]">
      {locale === "en" ? (
        <>
          <rect width="30" height="20" fill="#fff" />
          {stripes}
          <rect width="13" height="10.77" fill="#3c3b6e" />
          {stars}
        </>
      ) : (
        <>
          <rect width="30" height="20" fill="#aa151b" />
          <rect y="5" width="30" height="10" fill="#f1bf00" />
        </>
      )}
    </svg>
  );
}
