import React, { useEffect, useState } from "react";
import "./Hero.css";

import profile from "../../assets/images/profile.png";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
} from "react-icons/fa";

const roles = [
  "Java Full Stack Developer",
  "Spring Boot Developer",
  "React Developer",
  "Backend Developer",
];

const Hero = () => {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(currentRole.substring(0, text.length + 1));

        if (text === currentRole) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        setText(currentRole.substring(0, text.length - 1));

        if (text === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* Left Section */}
        <div className="hero-content">

          <p className="hero-intro">
            👋 Hello, I'm
          </p>

          <h1>
            Rahul <span>Patil</span>
          </h1>

          <h2>
            {text}
            <span className="cursor">|</span>
          </h2>

          <p className="hero-description">
            Passionate Java Full Stack Developer specializing in
            <strong> Spring Boot</strong>, <strong> React.js</strong>,
            <strong> REST APIs</strong>, and <strong> SQL Databases</strong>.
            I enjoy building scalable, responsive, and user-friendly web
            applications while continuously learning modern technologies.
          </p>

          <div className="hero-buttons">

            {/* Download Resume */}
            <a
              href="/Resume.pdf"
              download="Rahul_Patil_Resume.pdf"
              className="btn-primary"
            >
              Download Resume
            </a>

            {/* View Projects */}
            <a
              href="#projects"
              className="btn-secondary"
            >
              View Projects
            </a>

          </div>

          {/* Social Links */}
          <div className="social-icons">

            <a
              href="https://github.com/RahulPatil09"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/rahulpatil6451/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="rahulpatil6451@gmail.com"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>

          </div>

        </div>

        {/* Right Section */}
        <div className="hero-image">

          <div className="image-circle">

            <img
              src={profile}
              alt="Rahul Patil"
            />

          </div>

        </div>

      </div>

      {/* Scroll Down */}
      <a href="#about" className="scroll-down">
        <FaArrowDown />
      </a>

    </section>
  );
};

export default Hero;