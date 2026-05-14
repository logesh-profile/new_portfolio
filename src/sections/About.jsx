import { useEffect, useRef } from "react";
import { Code2, Cpu, Sparkles } from "lucide-react";
import { gsap, revealUp } from "../animations/registerGsap";
import GlassCard from "../components/GlassCard";
import SectionTitle from "../components/SectionTitle";

const cards = [
  { icon: Code2, title: "Frontend Craft", copy: "Modern interfaces with motion, precision, and strong visual systems." },
  { icon: Sparkles, title: "AI Experiments", copy: "Deep learning projects that turn data and interaction into real utility." },
  { icon: Cpu, title: "Embedded Thinking", copy: "Hardware-aware problem solving through Arduino and connected systems." },
];

export default function About() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealUp(".about-reveal", {
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="section-shell relative">
      <div className="ambient ambient-mint" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="about-reveal">
          <SectionTitle eyebrow="About" title="Engineering curiosity with cinematic taste." />
        </div>
        <div className="space-y-8">
          <p className="about-reveal text-2xl font-medium leading-snug tracking-[-0.03em] text-white/86 md:text-4xl">
            I’m Logeshwaran, an engineering student and creative developer passionate about building immersive digital experiences through code, AI, and interactive design.
          </p>
          <p className="about-reveal text-lg leading-8 text-white/58">
            From deep learning projects to modern frontend interfaces, I enjoy combining technology with creativity to create impactful and visually engaging solutions. My interests span frontend development, artificial intelligence, embedded systems, and cinematic web experiences. I constantly explore modern technologies and push my skills through real-world projects, problem-solving, and experimental web interactions.
          </p>
          <div className="about-reveal grid gap-4 md:grid-cols-3">
            {cards.map(({ icon: Icon, title, copy }) => (
              <GlassCard className="p-5" key={title}>
                <Icon className="mb-6 text-cyan" size={24} />
                <h3 className="mb-3 text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-6 text-white/54">{copy}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
