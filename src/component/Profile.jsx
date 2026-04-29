import React from "react";
import { motion } from "framer-motion";

export default function Profile() {
  return (
    <section id="profile" className="profile">
      <motion.div
        className="profile-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* LEFT - IMAGE */}
        <div className="profile-left">
          <img src="/profile.jpg" alt="Vikash" />
        </div>

        {/* RIGHT - INFO */}
        <div className="profile-right">
          <h2>Vikash Ragu</h2>
          <h4>Frontend Developer • React Specialist</h4>

          <p className="about">
            I am a passionate frontend developer focused on building modern,
            responsive, and high-performance web applications using React.
            I love creating premium UI/UX experiences and interactive designs
            that stand out.
          </p>

          <div className="info">
            <p><strong>Location:</strong> India</p>
            <p><strong>Experience:</strong> Fresher / Self-Taught</p>
            <p><strong>Skills:</strong> React, JavaScript, CSS, UI Design</p>
          </div>

          <div className="profile-links">
            <a href="https://github.com/vikashragu84-code" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>

            <a href="https://www.linkedin.com/in/vikash-ragu-935890360" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>

           <a href="/resume.pdf" download>
             Resume
           </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}