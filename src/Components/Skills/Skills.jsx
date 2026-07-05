import React from "react";
import "./Skills.css";

const Skills = () => {
  return (
    <section className="skills" id="skills">

      <div className="skills-container">

        <div className="skills-heading">
          <h4>What I Know</h4>
          <h2>My Skills</h2>
          <p>
            Technologies and tools I use to build modern, scalable, and
            high-performance web applications.
          </p>
        </div>

        <div className="skills-grid">

          {/* Programming Languages */}

          <div className="skill-card">
            <h3>Programming</h3>

            <ul>
              <li>Java</li>
              <li>JavaScript</li>
              <li>HTML5</li>
              <li>CSS3</li>
              <li>SQL</li>
            </ul>

          </div>

          {/* Backend */}

          <div className="skill-card">

            <h3>Backend</h3>

            <ul>
              <li>Spring Boot</li>
              <li>Spring MVC</li>
              <li>JDBC</li>
              <li>REST APIs</li>
              <li>Hibernate</li>
              <li>Maven</li>
            </ul>

          </div>

          {/* Frontend */}

          <div className="skill-card">

            <h3>Frontend</h3>

            <ul>
              <li>React.js</li>
              <li>Bootstrap</li>
              <li>Responsive Design</li>
              <li>CSS Animations</li>
            </ul>

          </div>

          {/* Database */}

          <div className="skill-card">

            <h3>Database</h3>

            <ul>
              <li>MySQL</li>
              <li>PostgreSQL</li>
              <li>MongoDB</li>
            </ul>

          </div>

          {/* Tools */}

          <div className="skill-card">

            <h3>Tools</h3>

            <ul>
              <li>Git</li>
              <li>GitHub</li>
              <li>VS Code</li>
              <li>IntelliJ IDEA</li>
              <li>Postman</li>
            </ul>

          </div>

          {/* Concepts */}

          <div className="skill-card">

            <h3>Concepts</h3>

            <ul>
              <li>OOP</li>
              <li>DBMS</li>
              <li>Operating System</li>
              <li>Computer Networks</li>
              <li>SDLC</li>
              <li>Agile</li>
            </ul>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Skills;