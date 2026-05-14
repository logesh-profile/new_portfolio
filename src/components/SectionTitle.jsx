export default function SectionTitle({ eyebrow, title, copy }) {
  return (
    <div className="section-heading">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.45em] text-cyan/75">{eyebrow}</p>
      <h2 className="text-balance text-4xl font-semibold leading-[0.95] tracking-[-0.04em] text-white md:text-6xl lg:text-7xl">
        {title}
      </h2>
      {copy && <p className="mt-6 max-w-2xl text-lg leading-8 text-white/58">{copy}</p>}
    </div>
  );
}
