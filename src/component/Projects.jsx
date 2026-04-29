import React from "react";
import { motion } from "framer-motion";

const data = [
  {
    title: "Pokédex",
    desc: "Search and explore Pokémon with real-time API data and smooth UI",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600",
    tech: ["React", "API", "CSS"],
  },
  {
    title: "Currency Converter",
    desc: "Realtime currency exchange app with clean UI",
    image: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=600",
    tech: ["React", "REST API"],
  },
  {
    title: "AI Emoji Search",
    desc: "Smart emoji search using keyword logic",
    image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=600",
    tech: ["React", "AI"],
  },
  {
    title: "Portfolio Website",
    desc: "Modern animated portfolio with glass UI",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
    tech: ["React", "Framer Motion"],
  },
  {
    title: "Weather App",
    desc: "Live weather updates with location API",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=600",
    tech: ["React", "API"],
  },
  {
    title: "Task Manager",
    desc: "Track daily tasks with local storage support",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600",
    tech: ["React", "LocalStorage"],
  }
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>🚀 Featured Projects</h2>

      <div className="grid">
        {data.map((item, i) => (
          <motion.div
            key={i}
            className="card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ scale: 1.04 }}
          >
            {/* IMAGE */}
            <div className="image-wrapper">
              <img src={item.image} alt={item.title} />

              <div className="overlay">
                {item.live && (
                  <a href={item.live} target="_blank" rel="noreferrer">
                    🚀 Live
                  </a>
                )}

                {item.github && (
                  <a href={item.github} target="_blank" rel="noreferrer">
                    💻 Code
                  </a>
                )}
              </div>
            </div>

            {/* CONTENT */}
            <div className="content">
              <h3>{i + 1}. {item.title}</h3>
              <p>{item.desc}</p>

              <div className="tags">
                {item.tech.map((t, idx) => (
                  <span key={idx}>{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* VIEW ALL */}
      <div style={{ marginTop: "50px", textAlign: "center" }}>
        <a
          href="https://github.com/vikashragu84-code"
          target="_blank"
          rel="noreferrer"
          className="primary-btn"
        >
          View All Projects
        </a>
      </div>
    </section>
  );
}