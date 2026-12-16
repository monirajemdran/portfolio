
import React from "react";
import "./Experience.css";

const experiences = [
  {
    role: "Software Developer Trainee",
    company: "Kevell Corp",
    type: "Internship",
    duration: "May 2026 – August 2026",
    description:
      "Worked on backend development for a real-time logistics and truck booking platform.",
    responsibilities: [
      "Developed REST APIs using Node.js and Express.js.",
      "Worked with MongoDB for database operations.",
      "Implemented User, Vendor, Driver, Booking, Payment and Wallet modules.",
      "Tested and debugged APIs using Postman.",
      "Worked on live tracking and logistics-related backend features."
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "Postman", "REST API"]
  }
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <div className="experience-heading">
          <span className="section-subtitle">MY JOURNEY</span>
          <h2>Professional <span>Experience</span></h2>
          <p>
            My professional journey, practical experience
            and the skills I've developed along the way.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div className="experience-card" key={index}>

              <div className="timeline-dot"></div>

              <div className="experience-content">

                <div className="experience-top">
                  <div>
                    <span className="experience-type">
                      {exp.type}
                    </span>

                    <h3>{exp.role}</h3>
                    <h4>{exp.company}</h4>
                  </div>

                  <span className="experience-duration">
                    {exp.duration}
                  </span>
                </div>

                <p className="experience-description">
                  {exp.description}
                </p>

                <ul className="experience-list">
                  {exp.responsibilities.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                <div className="experience-tech">
                  {exp.technologies.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;
