
import React from "react";
import "./Education.css";
import { GraduationCap, Award, BookOpen, Code2 } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Engineering",
    department: "Electronics and Communication Engineering",
    institution: "Kangeyam Institute of Technology",
    year: "2021 – 2025",
    score: "7.9 CGPA"
  },
  {
    degree: "Higher Secondary Certificate",
    department: "Higher Secondary Education",
    institution: "Devanger Higher Secondary School, Chinnalapatti",
    year: "2021",
    score: "85%"
  },
  {
    degree: "Secondary School Leaving Certificate",
    department: "SSLC",
    institution: "Devanger Girls High School, Chinnalapatti",
    year: "2019",
    score: "83%"
  }
];

const certifications = [
  {
    title: "Java Full Stack Development",
    provider: "Uniq Technology",
    description:
      "Training in Java programming, object-oriented concepts, backend development and full-stack application development.",
    icon: "java"
  },
  {
    title: "MERN Stack Development",
    provider: "Uniq Technology",
    description:
      "Training in MongoDB, Express.js, React.js, Node.js and full-stack web application development.",
    icon: "mern"
  },
  {
    title: "Software Developer Internship",
    provider: "Kevell Corp",
    description:
      "Practical experience in backend development, REST APIs, MongoDB, Node.js and Express.js.",
    icon: "internship"
  }
];

function Education() {
  return (
    <section className="education-section" id="education">

      <div className="education-container">

        <div className="education-heading">
          <span>MY BACKGROUND</span>
          <h2>Education & <strong>Certifications</strong></h2>
          <p>
            My academic journey and professional learning experiences.
          </p>
        </div>

        {/* Education */}

        <div className="education-block">

          <h3 className="education-subheading">
            <GraduationCap size={25} />
            Education
          </h3>

          <div className="education-timeline">

            {education.map((item, index) => (
              <div className="education-card" key={index}>

                <div className="education-dot"></div>

                <div className="education-card-content">

                  <span className="education-year">
                    {item.year}
                  </span>

                  <h4>{item.degree}</h4>

                  <p className="education-department">
                    {item.department}
                  </p>

                  <p className="education-institution">
                    {item.institution}
                  </p>

                  <span className="education-score">
                    {item.score}
                  </span>

                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Certifications */}

        <div className="certification-block">

          <h3 className="education-subheading">
            <Award size={25} />
            Certifications & Training
          </h3>

          <div className="certification-grid">

            {certifications.map((item, index) => (
              <div className="certification-card" key={index}>

                <div className="certificate-icon">
                  {item.icon === "java" ? (
                    <Code2 size={28} />
                  ) : item.icon === "mern" ? (
                    <BookOpen size={28} />
                  ) : (
                    <Award size={28} />
                  )}
                </div>

                <span className="certificate-number">
                  0{index + 1}
                </span>

                <h4>{item.title}</h4>

                <h5>{item.provider}</h5>

                <p>{item.description}</p>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}

export default Education;
