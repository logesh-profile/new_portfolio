import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const cursor = ref.current;
    const move = (event) => {
      gsap.to(cursor, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.45,
        ease: "power3.out",
      });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <div ref={ref} className="cursor-glow pointer-events-none fixed left-0 top-0 z-50 hidden md:block" />;
}
