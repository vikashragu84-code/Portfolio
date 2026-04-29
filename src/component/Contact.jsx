import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus("❌ All fields are required");
      return;
    }

    if (!validateEmail(form.email)) {
      setStatus("⚠️ Invalid email format");
      return;
    }

    setLoading(true);
    setStatus("");

    setTimeout(() => {
      setLoading(false);
      setStatus("✅ Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="contact">
      <h2>📩 Get In Touch</h2>

      <div className="contact-container">
        
        {/* LEFT SIDE */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <h3>Let’s work together 🚀</h3>
          <p>
            Have a project idea or want to collaborate? Feel free to reach out.
            I’m always open to discussing new opportunities.
          </p>

          <div className="contact-links">
            <a href="mailto:vikash@email.com">
              <FaEnvelope /> Email
            </a>

            <a href="https://github.com/vikashragu84-code" target="_blank">
              <FaGithub /> GitHub
            </a>

            <a href="https://linkedin.com" target="_blank">
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
          />

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message"
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            disabled={loading}
            className="send-btn"
          >
            {loading ? "Sending..." : "🚀 Send Message"}
          </motion.button>

          {status && <p className="status">{status}</p>}
        </motion.form>
      </div>
    </section>
  );
}