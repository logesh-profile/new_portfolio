import { useEffect, useRef } from "react";
import { gsap } from "../animations/registerGsap";
import SectionTitle from "../components/SectionTitle";

const events = [
  ["2022", "Started coding journey"],
  ["2023", "Competitive programming & projects"],
  ["2024", "AI and Deep Learning exploration"],
  ["2025", "Frontend development and immersive UI design"],
];

export default function Journey() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-progress",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 72%", end: "bottom 38%", scrub: true } }
      );
      gsap.from(".timeline-item", {
        x: -40,
        opacity: 0,
        filter: "blur(10px)",
        stagger: 0.18,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".timeline", start: "top 72%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={root} className="section-shell">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionTitle eyebrow="Experience" title="A focused path from curiosity to immersive craft." />
        <div className="timeline relative pl-10">
          <div className="absolute left-2 top-0 h-full w-px bg-white/10">
            <div className="timeline-progress h-full origin-top bg-gradient-to-b from-cyan via-violet to-ember shadow-glow" />
          </div>
          <div className="space-y-12">
            {events.map(([year, label]) => (
              <div className="timeline-item relative" key={year}>
                <span className="absolute -left-[2.35rem] top-2 h-4 w-4 rounded-full border border-cyan/70 bg-black shadow-glow" />
                <p className="mb-2 text-sm font-semibold text-cyan">{year}</p>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-4xl">{label}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
