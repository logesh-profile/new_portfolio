import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function revealUp(targets, options = {}) {
  return gsap.fromTo(
    targets,
    { y: 42, opacity: 0, filter: "blur(14px)" },
    {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.08,
      ...options,
    }
  );
}

export { gsap, ScrollTrigger };
