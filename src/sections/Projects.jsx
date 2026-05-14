import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "../animations/registerGsap";
import GlassCard from "../components/GlassCard";
import SectionTitle from "../components/SectionTitle";
import { AIVisual, RadarVisual } from "../components/ProjectVisuals";

const projects = [
  {
    title: "Sign Language Detection Using Deep Learning",
    tag: "AI Vision System",
    description:
      "Built a real-time Sign Language Detection system using CNN (TensorFlow/Keras) with gesture recognition, sentence formation, and speech output integration.",
    Visual: AIVisual,
  },
  {
    title: "Obstacle Avoidance Car",
    tag: "Embedded Autonomy",
    description: "Arduino-based autonomous obstacle avoidance system using ultrasonic sensors and motor drivers.",
    Visual: RadarVisual,
  },
];

export default function Projects() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".project-panel").forEach((panel) => {
        gsap.from(panel.querySelectorAll(".project-reveal"), {
          y: 70,
          opacity: 0,
          filter: "blur(16px)",
          duration: 1.1,
          stagger: 0.11,
          ease: "power3.out",
          scrollTrigger: { trigger: panel, start: "top 65%" },
        });
        gsap.to(panel.querySelector(".project-visual"), {
          yPercent: -12,
          scale: 1.05,
          scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={root} className="relative bg-black py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionTitle eyebrow="Project Showcase" title="Cinematic systems with real engineering underneath." />
        <div className="mt-16 space-y-10 md:mt-24 md:space-y-16">
          {projects.map(({ title, tag, description, Visual }) => (
            <GlassCard className="project-panel relative grid min-h-[34rem] overflow-hidden p-6 md:p-10 lg:grid-cols-[0.95fr_1.05fr] lg:p-12" key={title}>
              <div className="relative z-10 flex flex-col justify-between gap-12">
                <div>
                  <p className="project-reveal mb-5 text-xs uppercase tracking-[0.42em] text-cyan/75">{tag}</p>
                  <h3 className="project-reveal max-w-3xl text-4xl font-semibold leading-[0.95] tracking-[-0.045em] md:text-6xl">{title}</h3>
                  <p className="project-reveal mt-7 max-w-xl text-lg leading-8 text-white/58">{description}</p>
                </div>
                <button className="project-reveal group flex w-fit items-center gap-3 rounded-full border border-white/12 bg-white/8 px-5 py-3 text-sm font-medium text-white/80 backdrop-blur-xl transition hover:border-cyan/50 hover:text-white">
                  Explore Concept <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </div>
              <Visual />
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
