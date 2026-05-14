import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-void"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.75, ease: "easeInOut" }}
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              className="h-24 w-24 rounded-full border border-white/10 bg-radial-soft shadow-glow"
              animate={{ rotate: 360, scale: [1, 1.08, 1] }}
              transition={{ rotate: { duration: 2, repeat: Infinity, ease: "linear" }, scale: { duration: 1.2, repeat: Infinity } }}
            />
            <motion.p
              className="text-xs uppercase tracking-[0.55em] text-white/55"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Initializing Experience
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
