import "./App.css";
import { useState } from "react";
import {
  Home,
  User,
  Code2,
  Briefcase,
  Folder,
  Mail,
  Download,
  Moon,
  Send,
  MapPin,
  Phone,
  GraduationCap,
  Database,
  Server,
  Smartphone,
  ExternalLink,
} from "lucide-react";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiPython,
} from "react-icons/si";

const PROFILE = {
  github: "https://github.com/Zuha-Mehar",
  linkedin: "www.linkedin.com/in/zuha-mehar-025604417",
  email: "zuhamehar19@gmail.com",
  phone: "+91 8050799902",
  location: "India",
  resume: "/resume/Zuha_Mehar_Resume.pdf",
};

function App() {
  const [isLightMode, setIsLightMode] = useState(false);

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
  };

  return (
    <div className={`portfolio-page ${isLightMode ? "light-mode" : ""}`}>
      <Sidebar isLightMode={isLightMode} toggleTheme={toggleTheme} />

      <main className="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

function Sidebar({ isLightMode, toggleTheme }) {
  return (
    <aside className="sidebar">
      <div className="logo-box">
        <h1>ZM</h1>
        <p>Zuha Mehar</p>
      </div>

      <nav className="nav-menu">
        <a className="nav-item active" href="#home">
          <Home size={18} />
          Home
        </a>

        <a className="nav-item" href="#about">
          <User size={18} />
          About
        </a>

        <a className="nav-item" href="#skills">
          <Code2 size={18} />
          Skills
        </a>

        <a className="nav-item" href="#projects">
          <Folder size={18} />
          Projects
        </a>

        <a className="nav-item" href="#experience">
          <Briefcase size={18} />
          Experience
        </a>

        <a className="nav-item" href="#contact">
          <Mail size={18} />
          Contact
        </a>
      </nav>

      <div className="connect-box">
        <p>LET&apos;S CONNECT</p>

        <div className="social-icons">
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            <FaGithub />
          </a>

          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>

          <a href={`mailto:${PROFILE.email}`}>
            <FaEnvelope />
          </a>
        </div>

        <a className="resume-btn" href={PROFILE.resume} download>
          <Download size={16} />
          Download Resume
        </a>
      </div>

      <div className="dark-mode">
        <div>
          <span>{isLightMode ? "☀" : "☾"}</span>
          <p>{isLightMode ? "Light Mode" : "Dark Mode"}</p>
        </div>

        <button className="toggle" onClick={toggleTheme}>
          <span></span>
        </button>
      </div>
    </aside>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-text">
        <h2>Hi, I&apos;m</h2>
        <h1>Zuha Mehar</h1>
        <h3>Computer Science Engineer</h3>

        <p>
          I build modern, responsive and AI-powered applications that solve
          real-world problems and create meaningful impact.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work →
          </a>
          <a href="#contact" className="secondary-btn">
            Contact Me ↗
          </a>
        </div>

        <div className="tech-icons">
          <SiReact className="react-icon" />
          <SiTypescript className="ts-icon" />
          <SiJavascript className="js-icon" />
          <SiTailwindcss className="tw-icon" />
          <SiNodedotjs className="node-icon" />
          <SiPython className="py-icon" />
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <span className="hero-star star-one">✦</span>
        <span className="hero-star star-two">✦</span>
        <span className="hero-star star-three">◆</span>

        <div className="hero-monitor">
          <div className="monitor-glow"></div>

          <div className="mini-card left-card">
            <span></span>
            <span></span>
          </div>

          <div className="mini-card right-card">
            <span></span>
            <span></span>
          </div>

          <div className="monitor-top-lines">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="hero-code-symbol">&lt;/&gt;</div>

          <div className="monitor-bottom-lines">
            <span></span>
            <span></span>
          </div>

          <div className="monitor-stand"></div>
          <div className="monitor-base"></div>
        </div>

        <div className="hero-code-card">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="glass-card about-section" id="about">
      <div className="section-heading">
        <span className="section-icon">
          <User size={24} />
        </span>
        <h2>About Me</h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <p>
            I&apos;m a Computer Science Engineering graduate with a passion for
            building web, mobile and AI applications. I enjoy turning ideas into
            real products using clean code and modern technologies.
          </p>

          <div className="stats">
            <div className="stat-card">
              <GraduationCap size={32} />
              <h3>8.7</h3>
              <p>CGPA</p>
            </div>

            <div className="stat-card">
              <Briefcase size={32} />
              <h3>3+</h3>
              <p>Projects</p>
            </div>

            <div className="stat-card">
              <Server size={32} />
              <h3>1+</h3>
              <p>Internship</p>
            </div>
          </div>
        </div>

        <div className="laptop-art">
          <div className="laptop-screen">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="laptop-base"></div>

          <div className="coffee-cup">
            <span>&lt;/&gt;</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    {
      icon: <Code2 size={22} />,
      title: "Frontend",
      items: [
        "React.js",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "HTML5, CSS3",
      ],
    },
    {
      icon: <Smartphone size={22} />,
      title: "Mobile",
      items: ["React Native", "Expo", "AsyncStorage", "React Navigation"],
    },
    {
      icon: <Server size={22} />,
      title: "Backend",
      items: ["Node.js", "Express.js", "REST APIs", "Next.js API Routes"],
    },
    {
      icon: <Database size={22} />,
      title: "Database",
      items: ["PostgreSQL", "Prisma ORM", "MongoDB"],
    },
    {
      icon: <Code2 size={22} />,
      title: "Tools",
      items: ["Git, GitHub", "VS Code", "Postman", "Vercel, Docker"],
    },
  ];

  return (
    <section className="glass-card skills-section" id="skills">
      <div className="section-heading">
        <span className="section-icon">◇</span>
        <h2>Skills</h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-column" key={skill.title}>
            <div className="skill-title">
              <span className="skill-icon">{skill.icon}</span>
              <h3>{skill.title}</h3>
            </div>

            <ul>
              {skill.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "InternTrack",
      subtitle: "Job Application Tracker",
      description:
        "Full-stack web app to track job applications, manage stages, set reminders and analyze progress with charts.",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
      image: "/images/interntrack.png",
      className: "project-image-one",
      link: "https://interntrack-job-application-tracker.vercel.app/",
    },
    {
      title: "FocusFlow AI",
      subtitle: "Study Productivity App",
      description:
        "React Native app with Pomodoro timer, task manager, streaks, mood check-in, burnout risk detection and AI study plan.",
      tags: ["React Native", "Expo", "TypeScript", "AsyncStorage"],
      image: "/images/focusflow.png",
      className: "project-image-two",
      link: "https://your-focusflow-live-link.com",
    },
    {
      title: "HealthScan AI",
      subtitle: "Product Health Analyzer",
      description:
        "AI app that scans product images or ingredient lists and gives health score with detailed explanations.",
      tags: ["Python", "FastAPI", "OCR", "AI/NLP"],
      image: "/images/healthscan.png",
      className: "project-image-three",
      link: "https://your-healthscan-live-link.com",
    },
  ];
  return (
    <section className="glass-card projects-section" id="projects">
      <div className="project-section-top">
        <div className="section-heading">
          <span className="section-icon">
            <Folder size={24} />
          </span>
          <h2>Projects</h2>
        </div>

        <a href="#projects" className="view-projects-link">
          View All Projects →
        </a>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <div className={`project-image ${project.className}`}>
              <img
                src={project.image}
                alt={`${project.title} preview`}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <div className="project-fallback">
                <div className="project-window">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>

            <div className="project-title-row">
              <div>
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
              </div>

              <a
                href={project.link}
                className="external-icon"
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={18} />
              </a>
            </div>

            <p className="project-description">{project.description}</p>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="glass-card experience-section" id="experience">
      <div className="section-heading">
        <span className="section-icon">
          <Briefcase size={24} />
        </span>
        <h2>Experience</h2>
      </div>

      <div className="experience-card">
        <div className="experience-line">
          <span></span>
        </div>

        <div className="experience-logo">
          <GraduationCap size={38} />
        </div>

        <div className="experience-info">
          <h3>AI Engineer Accelerator Program Intern</h3>
          <p className="company-name">iSpark Learning Solutions</p>

          <p className="experience-description">
            Worked on AI/ML fundamentals, data preprocessing, model building,
            evaluation and end-to-end AI project development.
          </p>
        </div>

        <div className="experience-date">
          <span>3 Months</span>
          <p>Dec 2024 – Mar 2025</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="glass-card contact-section" id="contact">
      <div className="contact-left">
        <div className="section-heading">
          <span className="section-icon">
            <Send size={24} />
          </span>
          <h2>Get In Touch</h2>
        </div>

        <p>
          I&apos;m open to internship opportunities and exciting projects. Feel
          free to reach out to me!
        </p>
      </div>

      <div className="contact-item">
        <Mail size={28} />
        <p>{PROFILE.email}</p>
      </div>

      <div className="contact-item">
        <Phone size={28} />
        <p>{PROFILE.phone}</p>
      </div>

      <div className="contact-item">
        <MapPin size={28} />
        <p>{PROFILE.location}</p>
      </div>

      <a className="send-btn" href={`mailto:${PROFILE.email}`}>
        Send Message →
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <h2>ZM</h2>

      <p>© 2025 Zuha Mehar. All rights reserved.</p>

      <div className="footer-links">
        <a href={PROFILE.github} target="_blank" rel="noreferrer">
          GitHub
        </a>

        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>

        <a href={`mailto:${PROFILE.email}`}>Email</a>
      </div>
    </footer>
  );
}

export default App;
