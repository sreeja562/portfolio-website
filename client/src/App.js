import React, { useState } from "react";
import "./App.css";
import { motion } from "framer-motion";
import attendance1 from "./assets/images/attendance-system/attendance1.png";
import attendance2 from "./assets/images/attendance-system/attendance2.png";
import attendance3 from "./assets/images/attendance-system/attendance3.png";
import attendance4 from "./assets/images/attendance-system/attendance4.png";

import memory1 from "./assets/images/memory-game/memory1.png";
import memory2 from "./assets/images/memory-game/memory2.png";
import memory3 from "./assets/images/memory-game/memory3.png";
import memory4 from "./assets/images/memory-game/memory4.png";

function App() {
  const [currentImage, setCurrentImage] = useState(0);

  const projects = [
    {
      title: "Student Attendance Management System",

      description:
        "An attendance system using face recognition.",

      images: [
        attendance1,
        attendance2,
        attendance3,
        attendance4
      ],

      
    },

    {
      title: "Memory Game",

      description:
        "Interactive memory card game built using React.js.",

      images: [
        memory1,
        memory2,
        memory3,
        memory4
      ],

    
    }
  ];

  return (
    <div>

      {/* NAVBAR */}

      <nav className="navbar">

        <h2 className="logo">Sreeja</h2>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

      </nav>

      {/* HERO */}

    <motion.section
  className="hero"
  initial={{ opacity: 0, y: 100 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
>

  <h1>Hi, I'm Sreeja </h1>

  <p>
    Full Stack Developer | React Developer | python Developer | MERN Stack Developer
  </p>

  <button>Hire Me</button>

</motion.section>

      {/* ABOUT */}

      <section id="about" className="about">

        <h2>About Me</h2>

        <p>
          I am passionate about building modern web applications
          using React, Node.js, MongoDB, Python, and full stack development.
        </p>

      </section>

      {/* SKILLS */}

      <section id="skills" className="skills">

        <h2>Skills</h2>

        <div className="skills-container">

          <div className="skill-card">React</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">Node.js</div>
          <div className="skill-card">MongoDB</div>
          <div className="skill-card">Python</div>
          <div className="skill-card">MySQL</div>
          <div className="skill-card">Full Stack Development</div>
          

        </div>

      </section>

      {/* PROJECTS */}

    <section id="projects" className="projects">

  <h2>Projects</h2>

  <div className="project-grid">

    {projects.map((p, i) => (

      <motion.div
  key={i}
  className="project-card"
  initial={{ opacity: 0, scale: 0.8 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5 }}
>



        {/* IMAGE SLIDER */}

        <div className="slider">

          <img
            src={p.images[currentImage]}
            alt="project"
            className="project-image"
          />

          <div className="slider-buttons">

            <button
              onClick={() =>
                setCurrentImage(
                  currentImage === 0
                    ? p.images.length - 1
                    : currentImage - 1
                )
              }
            >
              ◀
            </button>

            <button
              onClick={() =>
                setCurrentImage(
                  currentImage === p.images.length - 1
                    ? 0
                    : currentImage + 1
                )
              }
            >
              ▶
            </button>

          </div>

        </div>

        <h3>{p.title}</h3>

        <p>{p.description}</p>

        <a
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Project
        </a>

      </motion.div>

    ))}
  <section id="contact" className="contact">

  <h2>Contact</h2>

  <p>Email: sreejakumbji20@gmail.com</p>

  <p>GitHub: github.com/sreeja</p>

  <p>LinkedIn: linkedin.com/in/sreeja</p>

</section>
  </div>

</section>
    </div>
  );

}

export default App;