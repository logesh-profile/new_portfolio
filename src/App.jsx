import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "./hooks/useLenis";
import CursorGlow from "./components/CursorGlow";
import LoadingScreen from "./components/LoadingScreen";
import NoiseOverlay from "./components/NoiseOverlay";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import StoryIntro from "./sections/StoryIntro";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Journey from "./sections/Journey";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useLenis();

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="relative min-h-screen overflow-x-hidden bg-void text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <LoadingScreen />
        <ScrollProgress />
        <CursorGlow />
        <NoiseOverlay />
        <Navbar />
        <main>
          <Hero />
          <StoryIntro />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Achievements />
          <Contact />
        </main>
      </motion.div>
    </AnimatePresence>
  );
}
