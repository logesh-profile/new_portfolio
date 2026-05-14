import { useEffect, useRef, useState } from "react";
import { Award, Brain, Code, Trophy } from "lucide-react";
import { gsap } from "../animations/registerGsap";
import { useCounter } from "../hooks/useCounter";
import GlassCard from "../components/GlassCard";
import SectionTitle from "../components/SectionTitle";

const achievements = [
  { icon: Code, value: 200, suffix: "+", label: "GeeksforGeeks problems" },
  { icon: Brain, value: 60, suffix: "+", label: "LeetCode problems" },
  { icon: Trophy, value: 1, suffix: "st", label: "Place in coding contest" },
  { icon: Award, value: 4, suffix: "+", label: "AI, Python, MATLAB certifications" },
];

function CounterCard({ item, active }) {
  const count = useCounter(item.value, active);
  const Icon = item.icon;

  return (
    <GlassCard className="achievement-card p-6">
      <Icon className="mb-8 text-ember" size={26} />
      <div className="text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
        {count}
        <span className="text-cyan">{item.suffix}</span>
      </div>
      <p className="mt-4 text-sm uppercase tracking-[0.22em] text-white/48">{item.label}</p>
    </GlassCard>
  );
}

export default function Achievements() {
  const root = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".achievement-card", {
        y: 50,
        opacity: 0,
        filter: "blur(12px)",
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 65%",
          onEnter: () => setActive(true),
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="achievements" ref={root} className="section-shell relative overflow-hidden">
      <div className="ambient ambient-ember" />
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionTitle eyebrow="Achievements" title="Proof points from problem solving, contests, and learning." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item) => (
            <CounterCard item={item} active={active} key={item.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
