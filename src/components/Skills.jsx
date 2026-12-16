
import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
  Layers,
  Sparkles,
  ArrowUpRight
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Programming Languages',
    description: 'Languages I use to build application logic.',
    icon: Code2,
    skills: ['Java', 'JavaScript', 'TypeScript']
  },
  {
    title: 'Frontend Development',
    description: 'Building responsive and interactive interfaces.',
    icon: Monitor,
    skills: ['HTML5', 'CSS3', 'React.js']
  },
  {
    title: 'Backend Development',
    description: 'Developing server-side applications and APIs.',
    icon: Server,
    skills: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs']
  },
  {
    title: 'Database Technologies',
    description: 'Working with relational and NoSQL databases.',
    icon: Database,
    skills: ['MySQL', 'MongoDB']
  },
  {
    title: 'Tools & Platforms',
    description: 'Tools used during development and testing.',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'IntelliJ IDEA']
  },
  {
    title: 'Core Concepts',
    description: 'Fundamentals of software development.',
    icon: Layers,
    skills: ['OOP', 'CRUD Operations', 'API Integration', 'MVC Architecture']
  }
]

const leftTechnologies = [
  {
    name: 'Java',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg'
  },
  {
    name: 'Spring Boot',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg'
  },
  {
    name: 'MySQL',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg'
  },
  {
    name: 'Git',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg'
  }
]

const rightTechnologies = [
  {
    name: 'React',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg'
  },
  {
    name: 'Node.js',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg'
  },
  {
    name: 'MongoDB',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg'
  },
  {
    name: 'JavaScript',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg'
  }
]


function FloatingTechnologies({ technologies, side }) {
  return (
    <div className={`tech-floater-column tech-floater-${side}`}>
      {technologies.map((tech, index) => (
        <div
          className="tech-floater"
          key={tech.name}
          style={{
            '--float-delay': `${index * 2}s`,
          }}
        >
          <img src={tech.logo} alt={tech.name} />
          <span>{tech.name}</span>
        </div>
      ))}
    </div>
  )
}



function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container">

<FloatingTechnologies
  technologies={leftTechnologies}
  side="left"
/>

<FloatingTechnologies
  technologies={rightTechnologies}
  side="right"
/>


        {/* SECTION HEADING */}
        <div className="section-heading">
          <span className="section-subtitle">
            WHAT I WORK WITH
          </span>

          <h2 className="section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>

          <p>
            Technologies and tools I use to develop
            modern web applications.
          </p>
        </div>

        {/* SKILLS INTRO */}
        <div className="skills-intro">
          <div className="skills-intro-icon">
            <Sparkles size={25} />
          </div>

          <div>
            <h3>My Technical Toolkit</h3>
            <p>
              From frontend interfaces to backend APIs
              and databases, I enjoy working across
              different layers of application development.
            </p>
          </div>
        </div>

        {/* SKILLS GRID */}
        <div className="skills-grid">

          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <article
                className="skill-card"
                key={group.title}
                style={{ '--card-index': index }}
              >

                <div className="skill-card-top">
                  <div className="skill-icon">
                    <Icon size={25} />
                  </div>

                  <ArrowUpRight
                    className="skill-arrow"
                    size={20}
                  />
                </div>

                <h3>{group.title}</h3>

                <p className="skill-description">
                  {group.description}
                </p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span
                      className="skill-tag"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </article>
            )
          })}

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="skills-bottom">
          <Sparkles size={18} />

          <p>
            Always learning, experimenting and
            improving my development skills.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Skills
