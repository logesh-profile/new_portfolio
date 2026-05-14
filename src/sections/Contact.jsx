import { useEffect, useRef } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { gsap, revealUp } from "../animations/registerGsap";
import GlassCard from "../components/GlassCard";

const socials = [
  { icon: Mail, label: "Email", href: "mailto:your.email@example.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/" },
  { icon: Github, label: "GitHub", href: "https://github.com/" },
];

export default function Contact() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealUp(".contact-reveal", { scrollTrigger: { trigger: root.current, start: "top 70%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={root} className="relative min-h-screen overflow-hidden bg-black px-5 py-24 md:px-10 md:py-36">
      <div className="contact-light" />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="contact-reveal mb-5 text-xs uppercase tracking-[0.5em] text-cyan/75">Contact</p>
          <h2 className="contact-reveal max-w-4xl text-5xl font-semibold leading-[0.9] tracking-[-0.055em] md:text-8xl">
            Let’s Build Something Exceptional.
          </h2>
          <div className="contact-reveal mt-10 flex flex-wrap gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a className="glow-button" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" key={label}>
                <Icon size={18} />
                {label}
              </a>
            ))}
          </div>
        </div>
        <GlassCard className="contact-reveal p-5 md:p-7">
          <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
            <label className="field-label">
              Name
              <input className="field-input" type="text" placeholder="Your name" />
            </label>
            <label className="field-label">
              Email
              <input className="field-input" type="email" placeholder="your@email.com" />
            </label>
            <label className="field-label">
              Message
              <textarea className="field-input min-h-36 resize-none" placeholder="Tell me what we are building..." />
            </label>
            <button className="glow-button w-full justify-center" type="submit">
              <Send size={18} />
              Send Message
            </button>
          </form>
        </GlassCard>
      </div>
    </section>
  );
}
