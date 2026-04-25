interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
}: Props) {
  return (
    <div className={`mb-14 ${centered ? "text-center" : ""}`}>
      {eyebrow && (
        <p
          className={`text-xs uppercase tracking-[0.25em] font-medium mb-3 ${
            light ? "text-earth-200" : "text-earth-600"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight ${
          light ? "text-white" : "text-stone-900 dark:text-stone-50"
        }`}
        style={{ fontFamily: "var(--font-cormorant, serif)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base md:text-lg max-w-2xl leading-relaxed ${
            centered ? "mx-auto" : ""
          } ${light ? "text-white/60" : "text-stone-500 dark:text-stone-400"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
