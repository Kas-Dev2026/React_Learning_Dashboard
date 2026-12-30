import './App.css';

// =========================
// NAVBAR COMPONENT
// =========================

function Navbar() {
  return (
    <header className="header">
      <nav className="navbar">

        <a href="#home" className="logo">
          Kasahun <span>Beyene</span>
        </a>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>

          <li>
            <a href="#contact" className="nav-button">
              Let's talk
            </a>
          </li>
        </ul>

      </nav>
    </header>
  );
}


// =========================
// HERO COMPONENT
// =========================

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-content">

        <p className="greeting">HELLO, I AM</p>

        <h1>
          Kasahun <span>Beyene</span>
        </h1>

        <h2>
          Software Engineering Student &
          <span> Web Developer</span>
        </h2>

        <p className="hero-description">
          I'm passionate about technology, creativity, and
          building digital experiences that make a difference.

          I enjoy turning ideas into reality through code,
          exploring new technologies, and continuously
          improving my development skills.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="btn">
            Explore My Work
          </a>

          <a href="#contact" className="btn btn-outline">
            Let's Connect
          </a>

        </div>

        <div className="hero-socials">

          <p>
            <strong>Full Name:</strong> Kasahun Beyene
          </p>

          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:123kas987@gmail.com">
              123kas987@gmail.com
            </a>
          </p>

          <div className="social-links">

            <a
              href="https://github.com/Kas-Dev2026"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/kasahun-beyene"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

          </div>

        </div>

      </div>

      <div className="hero-image">
        <img
          src="/pic.png"
          alt="Portrait of Kasahun Beyene"
        />
      </div>

    </section>
  );
}


// =========================
// ABOUT COMPONENT
// =========================

function About() {
  return (
    <section id="about" className="about">

      <div className="about-content">

        <p className="section-subtitle">
          GET TO KNOW ME
        </p>

        <h2>
          About <span>Me</span>
        </h2>

        <p>
          I'm Kasahun Beyene, a software engineering student
          with a growing interest in web development and technology.
        </p>

        <p>
          I started learning web development because I enjoy
          understanding how websites work and creating things
          that people can interact with. So far, I've been
          working with HTML, CSS, and JavaScript to build
          projects and improve my skills.
        </p>

        <p>
          I'm still learning, experimenting, and challenging
          myself with new ideas. My goal is to become a skilled
          software developer who can turn creative ideas into
          useful and meaningful applications.
        </p>

      </div>

    </section>
  );
}


// =========================
// SKILLS COMPONENT
// =========================

function Skills() {

  const skills = [
    {
      id: 1,
      name: "HTML5",
      description: "Building the structure and content of websites."
    },

    {
      id: 2,
      name: "CSS3",
      description: "Creating attractive layouts and styling web pages."
    },

    {
      id: 3,
      name: "JavaScript",
      description: "Adding functionality and interactivity to websites."
    },

    {
      id: 4,
      name: "Git & GitHub",
      description: "Managing code and sharing my projects."
    },

    {
      id: 5,
      name: "Responsive Design",
      description: "Making websites work across different screen sizes."
    }
  ];

  return (
    <section id="skills" className="skills">

      <div className="skills-content">

        <p className="section-subtitle">
          WHAT I'M LEARNING
        </p>

        <h2>
          My <span>Skills</span>
        </h2>

        <p className="skills-description">
          I'm continuously developing my skills through practice
          and personal projects. Here are some of the technologies
          and tools I've been working with.
        </p>

        <div className="skills-list">

          {skills.map(function (skill) {
            return (
              <div className="skill-item" key={skill.id}>

                <h3>{skill.name}</h3>

                <p>{skill.description}</p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}


// =========================
// PROJECTS COMPONENT
// =========================

function Projects() {

  const projects = [
    {
      id: 1,
      name: "Rock Paper Scissors",
      description:
        "My first interactive JavaScript game. Players can choose rock, paper, or scissors and play against the computer.",
      link: "https://github.com/Kas-Dev2026/Rock_Paper_Scissor-Project",
      linkText: "View Project on GitHub →"
    },

    {
      id: 2,
      name: "My Todo List",
      description:
        "A simple task management application that helps users organize their daily activities and keep track of tasks.",
      link: "https://github.com/Kas-Dev2026/My-Todo-List-project",
      linkText: "View Project on GitHub →"
    },

    {
      id: 3,
      name: "Personal Portfolio",
      description:
        "My personal website, created to introduce myself, share my development journey, and showcase the projects I'm building.",
      link: "https://github.com/Kas-Dev2026",
      linkText: "Visit My GitHub →"
    }
  ];

  return (
    <section id="projects" className="projects">

      <div className="projects-content">

        <p className="section-subtitle">
          MY RECENT WORK
        </p>

        <h2>
          Featured <span>Projects</span>
        </h2>

        <p className="projects-description">
          I believe the best way to improve as a developer
          is by building things. Here are some projects
          I've worked on while learning web development.
        </p>

        <div className="projects-list">

          {projects.map(function (project) {
            return (
              <div className="project-card" key={project.id}>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.linkText}
                </a>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}


// =========================
// CONTACT COMPONENT
// =========================

function Contact() {
  return (
    <section id="contact" className="contact">

      <div className="contact-content">

        <p className="section-subtitle">
          LET'S CONNECT
        </p>

        <h2>
          Let's Start a <span>Conversation</span>
        </h2>

        <p className="contact-description">
          I'm always happy to connect with new people,
          exchange ideas, and explore opportunities.
          Whether you have a project in mind or just want
          to say hello, feel free to reach out!
        </p>

        <div className="contact-socials">

          <a
            href="https://github.com/Kas-Dev2026"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/kasahun-beyene/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://www.instagram.com/kas_effect/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

        </div>

      </div>

    </section>
  );
}


// =========================
// FOOTER COMPONENT
// =========================

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <h3>
          Kasahun<span>Beyene.</span>
        </h3>

        <p>
          Learning, building, and growing one project at a time.
        </p>

        <p className="copyright">
          &copy; 2026 Kasahun Beyene. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}


// =========================
// MAIN APP COMPONENT
// =========================

function App() {
  return (
    <div>

      <Navbar />

      <main>

        <Hero />

        <About />

        <Skills />

        <Projects />

        <Contact />

      </main>

      <Footer />

    </div>
  );
}

export default App;