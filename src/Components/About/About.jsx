import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">

        {/* Left Section */}
        <div className="about-left">
          <h4>Get To Know</h4>
          <h2>About Me</h2>

          <p>
            I'm <span>Rahul Patil</span>, a Computer Science Engineering
            undergraduate passionate about building modern web applications
            using Java Full Stack technologies.
          </p>

          <p>
            My primary expertise includes <strong>Java</strong>,
            <strong> Spring Boot</strong>, <strong>React.js</strong>,
            <strong> REST APIs</strong>, <strong>MySQL</strong>, and
            <strong> Git & GitHub</strong>.
          </p>

          <p>
            I enjoy solving real-world problems through software development,
            writing clean and maintainable code, and continuously learning new
            technologies to become a better software engineer.
          </p>

          <a href="#contact" className="about-btn">
            Let's Connect
          </a>
        </div>

        {/* Right Section */}
        <div className="about-right">

          <div className="about-card">
            <h3>🎓 Education</h3>
            <p>B.Tech in Computer Science Engineering</p>
            <p>CGPA : 7.3</p>
            <p>Graduating in 2026</p>
          </div>

          <div className="about-card">
            <h3>💻 Tech Stack</h3>
            <p>Java</p>
            <p>Spring Boot</p>
            <p>React.js</p>
            <p>MySQL</p>
          </div>

          <div className="about-card">
            <h3>🚀 Career Goal</h3>
            <p>
              Looking for opportunities as a Java Full Stack Developer where I
              can contribute, learn, and grow while building impactful
              software.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;