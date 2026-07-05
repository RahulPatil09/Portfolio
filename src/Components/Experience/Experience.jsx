import React from "react";
import "./Experience.css";

const Experience = () => {
  return (
    <section className="experience" id="experience">

      <div className="experience-container">

        <div className="experience-heading">
          <h4>My Journey</h4>
          <h2>Experience</h2>
          <p>
            My internship experience and continuous learning journey in
            Java Full Stack Development.
          </p>
        </div>

        <div className="timeline">

          {/* Experience 1 */}

          <div className="timeline-item">

            <div className="timeline-dot"></div>

            <div className="timeline-content">

              <span className="timeline-date">
                Jan 2026 - Present
              </span>

              <h3>Java Full Stack Developer Intern</h3>

              <h4>Dexton Technology</h4>

              <p>
                Developing full stack web applications using Java,
                Spring Boot, React.js, REST APIs, and MySQL while
                following Agile development practices.
              </p>

              <ul>
                <li>Developed responsive web applications using React.js.</li>

                <li>Built RESTful APIs using Spring Boot.</li>

                <li>Integrated frontend with backend services.</li>

                <li>Worked with MySQL database and JDBC.</li>

                <li>Used Git & GitHub for version control.</li>

              </ul>

            </div>

          </div>

          {/* Experience 2 */}

          <div className="timeline-item">

            <div className="timeline-dot"></div>

            <div className="timeline-content">

              <span className="timeline-date">
                2025
              </span>

              <h3>Java Developer Training</h3>

              <h4>Self Learning</h4>

              <p>
                Focused on learning Java Full Stack technologies through
                real-world projects and hands-on practice.
              </p>

              <ul>

                <li>Core Java</li>

                <li>Object-Oriented Programming</li>

                <li>JDBC</li>

                <li>Spring Boot</li>

                <li>React.js</li>

                <li>REST APIs</li>

                <li>SQL & MySQL</li>

              </ul>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Experience;