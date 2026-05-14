import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function ScrollProgress() {
  const bar = useRef(null);

  useEffect(() => {
    gsap.to(bar.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25,
      },
    });
  }, []);

  return <div ref={bar} className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-cyan via-violet to-ember" />;
}
