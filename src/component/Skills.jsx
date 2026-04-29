import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaBootstrap
} from "react-icons/fa";

import {
  SiRedux,
  SiMongodb,
  SiMysql,
  SiPostman
} from "react-icons/si";

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML", icon: FaHtml5, color: "#e34c26" },
      { name: "CSS", icon: FaCss3Alt, color: "#264de4" },
      { name: "JavaScript", icon: FaJs, color: "#f7df1e" },
      { name: "React", icon: FaReact, color: "#61dafb" },
      { name: "Redux", icon: SiRedux, color: "#764abc" },
      { name: "Bootstrap", icon: FaBootstrap, color: "#7952b3" }
    ]
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: FaNodeJs, color: "#3c873a" },
      { name: "MongoDB", icon: SiMongodb, color: "#4db33d" },
      { name: "SQL", icon: SiMysql, color: "#00758f" }
    ]
  },
  {
    category: "Tools",
    items: [
      { name: "Postman", icon: SiPostman, color: "#ff6c37" }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <h2>⚡ Tech Stack</h2>

      {skills.map((group, i) => (
        <div key={i} className="skills-group">
          <h3>{group.category}</h3>

          <div className="skills-grid">
            {group.items.map((skill, index) => {
              const Icon = skill.icon; // ✅ IMPORTANT LINE

              return (
                <motion.div
                  key={index}
                  className="skill-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.05,
                    type: "spring",
                    stiffness: 80
                  }}
                  whileHover={{ y: -6 }}
                >
                  <div className="icon">
                    <Icon size={32} color={skill.color} />
                  </div>
                  <p>{skill.name}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}