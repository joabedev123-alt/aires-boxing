// Bandeiras em SVG (o Windows não exibe emojis de bandeira).
const stripes = Array.from({ length: 7 }, (_, i) => <rect key={i} y={i * 3.077} width="30" height="1.539" fill="#b22234" />);
const stars = Array.from({ length: 12 }, (_, i) => <circle key={i} cx={1.6 + (i % 4) * 2.9} cy={1.9 + Math.floor(i / 4) * 3.4} r="0.65" fill="#fff" />);

export function Flag({ locale }: { locale: "en" | "es" | "pt" }) {
  return (
    <svg width="24" height="16" viewBox="0 0 30 20" aria-hidden="true" focusable="false" className="block rounded-[2px]">
      {locale === "pt" ? (
        <>
          <rect width="30" height="20" fill="#009c3b" />
          <path d="M15 2.2 27.5 10 15 17.8 2.5 10Z" fill="#ffdf00" />
          <circle cx="15" cy="10" r="4.6" fill="#002776" />
          <path d="M10.6 8.8q5-.9 8.9 2.5" fill="none" stroke="#fff" strokeWidth="0.9" />
        </>
      ) : locale === "en" ? (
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
