
import React from "react";
import "./Projects.css";
import { ExternalLink, Code2 } from "lucide-react";
const projects = [
  {
    number: "01",
    title: "E-Commerce Platform",
    category: "MERN Stack Development",
    description:
      "A full-stack ecommerce application with buyer, seller and admin functionalities, product management, secure authentication and multiple payment options.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Razorpay"
    ],
    github: "https://github.com/monirajemdran/Ecommerce-Full-Stack",
    demo: "https://shopverse-m5i8.onrender.com",
    status: "Completed"
  },
  
{
  number: "02",
  title: "Employee Management System",
  category: "Java Full Stack Development",
  description:
    "A full-stack employee management application with employee records management, REST API integration and database operations.",
  technologies: [
    "React",
    "Java",
    "Spring Boot",
    "MySQL",
    "REST API"
  ],
  github: "https://github.com/monirajemdran/employeemanagementsystem",
  status: "Completed"
},
,
  {
    number: "03",
    title: "RouteX - Logistics Platform",
    category: "Backend Development",
    description:
      "A logistics and truck booking backend with user, vendor and driver services, booking management, payment, wallet and live tracking features.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "Socket.IO",
      "Postman"
    ],
    github: "",
    demo: "",
    status: "Internship Project"
  }
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <span>MY WORK</span>
          <h2>Featured <strong>Projects</strong></h2>
          <p>
            Turning ideas into functional applications
            through code and creativity.
          </p>
        </div>

        <div className="projects-grid">

          {projects.map((project) => (
            <div className="project-card" key={project.number}>

              <div className="project-top">
                <span className="project-number">
                  {project.number}
                </span>

                <Code2 size={28} />
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-status">
                {project.status}
              </div>

              <div className="project-links">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="github-symbol">GH</span>
                    GitHub
                  </a>
                )}

                
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;
