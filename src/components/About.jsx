
import { GraduationCap, BriefcaseBusiness, MapPin, Code2, ArrowUpRight } from 'lucide-react'

function About() {
  return (
    <section className="about section" id="about">
      <div className="container">

        {/* SECTION HEADING */}
        <div className="section-heading">
          <span className="section-subtitle">GET TO KNOW ME</span>

          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>

          <p>
            A little introduction about my journey,
            passion and goals.
          </p>
        </div>

        <div className="about-container">

          {/* LEFT PROFILE CARD */}
          <div className="about-profile">

            <div className="about-profile-image">
              <img
                src="/images/profile.png"
                alt="Monika R."
              />
            </div>

            <h3>Monika R.</h3>

            <p className="about-role">
              Full Stack Developer
            </p>

            <div className="about-location">
              <MapPin size={16} />
              Tamil Nadu, India
            </div>

            <div className="about-profile-line"></div>

            <div className="about-profile-footer">
              <span className="about-online-dot"></span>
              Open to new opportunities
            </div>

          </div>

          {/* RIGHT INTRODUCTION */}
          <div className="about-content">

            <span className="about-greeting">
              Hello! Nice to meet you 👋
            </span>

            <h3>
              I'm Monika, a passionate
              <span className="gradient-text">
                {' '}Full Stack Developer.
              </span>
            </h3>

            <p>
              I am an aspiring Full Stack Developer with a Bachelor of Engineering degree in Electronics and Communication Engineering. I enjoy building modern web applications and turning innovative ideas into effective digital solutions.
            </p>

            <p>
              My technical interests include Java,
              Spring Boot, React.js, Node.js, Express.js,SQL
              and MongoDB. I have gained practical
              backend development experience through
              my Software Developer internship at
              Kevell Corp.
            </p>

            <p>
              I am passionate about learning new
              technologies, writing clean code,
              solving real-world problems and growing
              as a professional Full Stack Developer.
            </p>

            {/* INFORMATION CARDS */}
            <div className="about-info-grid">

              <div className="about-info-card">
                <div className="about-info-icon">
                  <GraduationCap size={21} />
                </div>

                <div>
                  <span>Education</span>
                  <strong>B.E. – ECE</strong>
                  <small>2025 Graduate</small>
                </div>
              </div>

              <div className="about-info-card">
                <div className="about-info-icon">
                  <BriefcaseBusiness size={21} />
                </div>

                <div>
                  <span>Internship</span>
                  <strong>Kevell Corp</strong>
                  <small>Software Developer Trainee</small>
                </div>
              </div>

              <div className="about-info-card">
                <div className="about-info-icon">
                  <Code2 size={21} />
                </div>

                <div>
                  <span>Specialization</span>
                  <strong>Full Stack</strong>
                  <small>Java & MERN Stack</small>
                </div>
              </div>

              <div className="about-info-card">
                <div className="about-info-icon">
                  <MapPin size={21} />
                </div>

                <div>
                  <span>Location</span>
                  <strong>Tamil Nadu</strong>
                  <small>India</small>
                </div>
              </div>

            </div>

            {/* CAREER GOAL */}
            <div className="about-goal">
              <h4>My Career Objective</h4>

              <p>
                To start my career as a Full Stack Developer,
                contribute to innovative software projects
                and continuously improve my development
                and problem-solving skills.
              </p>
            </div>

            <a href="#experience" className="about-button">
              Explore My Journey
              <ArrowUpRight size={18} />
            </a>

          </div>
        </div>
      </div>
    </section>
  )
}

export default About
