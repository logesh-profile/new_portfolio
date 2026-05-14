import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { gsap } from "../animations/registerGsap";
import AnimatedText from "../components/AnimatedText";
import HeroScene from "../components/HeroScene";

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".word-reveal", {
        yPercent: 115,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.045,
        delay: 0.35,
      });
      gsap.from(".hero-meta", { y: 24, opacity: 0, duration: 1, stagger: 0.12, delay: 0.85, ease: "power3.out" });
      gsap.to(".hero-scene", {
        yPercent: 18,
        scale: 1.08,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-copy", {
        yPercent: -16,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "45% top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={root} className="relative min-h-screen overflow-hidden">
      <div className="hero-ambient" />
      <div className="hero-scene absolute inset-0">
        <HeroScene />
      </div>
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-5 pb-28 pt-36 md:px-10 lg:pb-20">
        <div className="hero-copy max-w-5xl">
          <p className="hero-meta mb-5 text-xs font-medium uppercase tracking-[0.55em] text-cyan/80">LOGESHWARAN M</p>
          <AnimatedText
            as="h1"
            text="Creative Developer & Future Engineer"
            className="block text-balance text-5xl font-semibold leading-[0.9] tracking-[-0.055em] text-white md:text-8xl lg:text-[8.5rem]"
          />
          <p className="hero-meta mt-8 max-w-2xl text-lg leading-8 text-white/66 md:text-2xl md:leading-9">
            Building immersive digital experiences through code, AI, and interactive design.
          </p>
        </div>
        <a href="#story" className="hero-meta absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/45">
          <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
          <ChevronDown className="animate-bounce" size={20} />
        </a>
      </div>
    </section>
  );
}
