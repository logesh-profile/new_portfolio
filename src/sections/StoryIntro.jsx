import { useEffect, useRef } from "react";
import { gsap } from "../animations/registerGsap";

const scenes = [
  "Started with curiosity.",
  "Turned ideas into intelligent systems.",
  "Exploring AI, embedded systems, and modern web experiences.",
  "Now crafting cinematic and immersive digital interfaces.",
];

export default function StoryIntro() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".story-scene");
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0.18, scale: 0.82, filter: "blur(18px)" },
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            scrollTrigger: {
              trigger: item,
              start: "top 72%",
              end: "center 45%",
              scrub: true,
            },
          }
        );
        gsap.to(item, {
          opacity: 0.12,
          scale: 1.14,
          filter: "blur(16px)",
          scrollTrigger: {
            trigger: item,
            start: "center 42%",
            end: "bottom 20%",
            scrub: true,
          },
        });
      });
      gsap.to(".story-orb", {
        yPercent: 90,
        rotate: 80,
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={root} className="relative min-h-[320vh] overflow-hidden bg-black">
      <div className="sticky top-0 flex h-screen items-center justify-center px-5">
        <div className="story-orb absolute h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(110,231,255,0.22),rgba(155,124,255,0.12)_38%,transparent_68%)] blur-2xl" />
        <div className="relative grid h-full w-full max-w-6xl place-items-center">
          {scenes.map((scene, index) => (
            <h2
              className="story-scene absolute max-w-5xl text-center text-4xl font-semibold leading-[0.95] tracking-[-0.045em] text-white md:text-7xl lg:text-8xl"
              style={{ top: `${18 + index * 19}%` }}
              key={scene}
            >
              {scene}
            </h2>
          ))}
        </div>
      </div>
    </section>
  );
}
