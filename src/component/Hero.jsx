import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero hero-flex">
      
      {/* LEFT CONTENT */}
      <div className="hero-text">
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Hi, I'm <span className="gradient-text">Vikash Ragu</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Frontend Developer • React Specialist
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          I craft high-performance, modern web experiences
          with smooth UI and strong user impact.
        </motion.p>
      </div>

      {/* RIGHT IMAGE */}
      <motion.div
        className="hero-image"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <img src="/profile.jpg" alt="Vikash" />
      </motion.div>

    </section>
  );
}