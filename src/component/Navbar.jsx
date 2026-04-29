import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ["Projects", "Skills", "Contact"];

  return (
    <motion.nav
      className="nav"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="logo">Vikash Ragu</h2>

      {/* Desktop Links */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {navItems.map((item, index) => (
          <motion.a
            key={index}
            href={`#${item.toLowerCase()}`}
            whileHover={{ scale: 1.1 }}
            onClick={() => setMenuOpen(false)}
          >
            {item}
          </motion.a>
        ))}

        <motion.button
          className="cta"
          whileHover={{ scale: 1.08 }}
        >
          Hire Me
        </motion.button>
      </div>

      {/* Mobile Menu Icon */}
      <div
        className={`menu-toggle ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </motion.nav>
  );
}