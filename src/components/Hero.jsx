
import {
  CodeXml,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
  Download,
  Sparkles,
} from 'lucide-react'

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content">

          <div className="hero-badge">
            <span className="status-dot"></span>
            <Sparkles size={15} />
            Open to new opportunities
          </div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1 className="hero-title">
            Monika <span className="gradient-text">Rajendran</span>
          </h1>

          <h2 className="hero-role">
            Full Stack <span className="gradient-text">
              Developer
            </span>
          </h2>

          <p className="hero-description">
            I build modern, responsive and user-friendly
            web applications. Passionate about Java,
            Spring Boot and MERN Stack development,
            with a focus on clean code and solving
            real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              className="btn-outline"
              target="_blank"
              rel="noreferrer"
            >
              Download Resume
              <Download size={17} />
            </a>
          </div>

          {/* <a
  href="https://github.com/YOUR_GITHUB_USERNAME"
  target="_blank"
  rel="noreferrer"
  aria-label="GitHub"
>
  <CodeXml size={20} />
</a> */}

{/* <a
  href="https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME/"
  target="_blank"
  rel="noreferrer"
  aria-label="LinkedIn"
>
  <BriefcaseBusiness size={20} />
</a> */}

        </div>

        {/* RIGHT PROFILE IMAGE */}
        <div className="hero-visual">

          <div className="hero-glow"></div>

          <div className="profile-frame">
            <img
              src="/images/profile.png"
              alt="Monika - Full Stack Developer"
              className="profile-image"
            />
          </div>

          <div className="floating-card floating-card-top">
            <span>✦</span>
            <div>
              <strong>Creative</strong>
              <small>Problem Solver</small>
            </div>
          </div>

          <div className="floating-card floating-card-bottom">
            <span>⌘</span>
            <div>
              <strong>Full Stack</strong>
              <small>Developer</small>
            </div>
          </div>

        </div>

      </div>

      <div className="hero-scroll">
        <span></span>
        Scroll to explore
      </div>
    </section>
  )
}

export default Hero
