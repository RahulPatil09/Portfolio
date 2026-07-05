import React from "react";
import "./Projects.css";

import project1 from "../../assets/images/project1.png";
import project2 from "../../assets/images/project2.png";

const projectData = [
  {
    id: 1,
    image: project1,
    title: "Money Manager",
    description:
      "A full stack personal finance management application for tracking income, expenses, and monthly budgets with secure authentication and an interactive dashboard.",

    tech: [
      "Java",
      "Spring Boot",
      "React",
      "MySQL",
      "REST API",
    ],

    github: "https://github.com/yourusername/money-manager",
    live: "https://your-demo-link.com",
  },

  {
    id: 2,
    image: project2,
    title: "Resume Builder",

    description:
      "A responsive Resume Builder application that allows users to generate professional resumes using customizable templates and export them as PDF.",

    tech: [
      "Spring Boot",
      "React",
      "MongoDB",
      "JavaScript",
    ],

    github: "https://github.com/yourusername/resume-builder",
    live: "https://your-demo-link.com",
  },

];

const Projects = () => {
  return (
    <section className="projects" id="projects">

      <div className="projects-container">

        <div className="projects-heading">

          <h4>My Work</h4>

          <h2>Featured Projects</h2>

          <p>
            Here are some projects that demonstrate my experience in
            Java Full Stack Development using Spring Boot,
            React.js, REST APIs, and SQL databases.
          </p>

        </div>

        <div className="projects-grid">

          {projectData.map((project) => (

            <div className="project-card" key={project.id}>

              <div className="project-image">

                <img
                  src={project.image}
                  alt={project.title}
                />

              </div>

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-stack">

                  {project.tech.map((tech, index) => (
                    <span key={index}>
                      {tech}
                    </span>
                  ))}

                </div>

                <div className="project-buttons">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Projects;