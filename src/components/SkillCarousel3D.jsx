import { motion } from "framer-motion";

const colors = ["#6ee7ff", "#9b7cff", "#7ef5c8", "#ffb86b"];

export default function SkillCarousel3D({ skills }) {
  return (
    <div className="skill-stage" aria-label="Rotating 3D skills carousel">
      <motion.div
        className="skill-ring"
        animate={{ rotateY: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {skills.map((skill, index) => {
          const angle = (360 / skills.length) * index;
          return (
            <motion.div
              className="skill-chip"
              style={{
                transform: `rotateY(${angle}deg) translateZ(430px)`,
                "--chip": colors[index % colors.length],
              }}
              whileHover={{ scale: 1.12, z: 70 }}
              key={skill}
            >
              <span>{skill}</span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
