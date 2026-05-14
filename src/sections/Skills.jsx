import { useEffect, useRef } from "react";
import { gsap, revealUp } from "../animations/registerGsap";
import SectionTitle from "../components/SectionTitle";
import SkillCarousel3D from "../components/SkillCarousel3D";

const skills = ["HTML", "CSS", "JavaScript", "React", "GSAP", "Python", "Java", "C", "TensorFlow", "OpenCV", "Arduino", "Embedded Systems", "AI", "Deep Learning"];

export default function Skills() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealUp(".skills-copy", { scrollTrigger: { trigger: root.current, start: "top 70%" } });
      gsap.from(".skill-stage", {
        opacity: 0,
        scale: 0.82,
        rotateX: 18,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ".skill-stage", start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={root} className="section-shell overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="skills-copy">
          <SectionTitle
            eyebrow="Skill System"
            title="A rotating stack for ideas that need code, intelligence, and hardware."
            copy="The toolset spans visual interfaces, AI prototypes, computer vision, and embedded systems."
          />
        </div>
        <div className="mt-16 md:mt-24">
          <SkillCarousel3D skills={skills} />
        </div>
      </div>
    </section>
  );
}
