import React from "react";
import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import Profile from "./component/Profile";
import Projects from "./component/Projects";
import Skills from "./component/Skills";
import Contact from "./component/Contact";
import "./App.css"

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Profile />
      <Projects />
      <Skills />
      <Contact />
    </>
  );
}

export default App;