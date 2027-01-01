
"use client";

import { useState } from "react";
import type { MouseEvent } from "react";

const skillGroups = [
  {
    title: "Programming & Core",
    icon: "💻",
    skills: ["Python", "SQL", "OOP", "Data Structures"],
  },
  {
    title: "AI & Machine Learning",
    icon: "🧠",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "AI Agents",
      "NLP",
      "Transformers",
    ],
  },
  {
    title: "Computer Vision",
    icon: "👁️",
    skills: ["OpenCV", "Computer Vision", "Image Processing"],
  },
  {
    title: "Libraries & Frameworks",
    icon: "🛠️",
    skills: ["NumPy", "Pandas", "Scikit-learn", "Flask", "FastAPI"],
  },
  {
    title: "Database & Tools",
    icon: "📁",
    skills: [
      "MySQL",
      "MongoDB",
      "SQLite",
      "ChromaDB",
      "Git",
      "GitHub",
      "REST APIs",
      "VS Code",
      "Microsoft Azure",
    ],
  },
];

const projects = [
  {
    number: "01",
    title: "ConvoPro",
    category: "AI Conversational Assistant",
    description:
      "A ChatGPT-style conversational assistant with cloud-based Groq responses, local Ollama models and MongoDB chat history.",
    technologies: ["Python", "Streamlit", "Groq", "Ollama", "MongoDB"],
    type: "Guided Learning Project",
    github: "https://github.com/m-disha1103/ConvoPro-Private-chatgpt",
    demo: "https://convopro-app-chatgpt.streamlit.app/",
  },
  {
    number: "02",
    title: "StudyPal",
    category: "AI Study Assistant",
    description:
      "An AI study assistant built around Retrieval-Augmented Generation to help users explore learning material and get relevant answers.",
    technologies: ["Python", "LangChain", "ChromaDB", "Hugging Face", "Groq"],
    type: "Guided Learning Project",
    github: "https://github.com/m-disha1103/StudyPal-Assistent",
    demo: "https://studypal-assistent.streamlit.app/",
  },
  {
    number: "03",
    title: "Fake Review Detection",
    category: "Machine Learning",
    description:
      "A machine learning application that processes review text and classifies reviews using text features and a trained model.",
    technologies: ["Python", "Flask", "NLP", "Scikit-learn", "TF-IDF"],
    type: "Machine Learning Project",
    github: "https://github.com/m-disha1103/fake-review-detection",
    demo: "https://fake-review-detection-8en8.onrender.com",
  },
  {
    number: "04",
    title: "AI Customer Service Chatbot",
    category: "NLP & Machine Learning",
    description:
      "A chatbot that uses NLP-based intent classification to understand user queries and provide relevant responses.",
    technologies: ["Python", "FastAPI", "NLP", "TF-IDF", "Logistic Regression"],
    type: "Academic Project",
    github: "https://github.com/m-disha1103/AI-Based-Customer-Service-Chatbot",
    demo: "",
  },
];

function handleMagneticMove(e: MouseEvent<HTMLAnchorElement>) {
  if (window.matchMedia("(hover: none)").matches) return;

  const button = e.currentTarget;
  const rect = button.getBoundingClientRect();
  const x = e.clientX - (rect.left + rect.width / 2);
  const y = e.clientY - (rect.top + rect.height / 2);

  button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
}

function resetMagnetic(e: MouseEvent<HTMLAnchorElement>) {
  e.currentTarget.style.transform = "";
}

function handleCardTilt(e: MouseEvent<HTMLElement>) {
  if (window.matchMedia("(hover: none)").matches) return;

  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const rotateX = (y / rect.height - 0.5) * -8;
  const rotateY = (x / rect.width - 0.5) * 8;

  card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
}

function resetCardTilt(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.transform = "";
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProjects = projects.filter((project) => {
    const searchableText = [
      project.title,
      project.category,
      project.description,
      project.type,
      ...project.technologies,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(searchTerm.trim().toLowerCase());
  });

  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          disha<span>.</span>dev ♡
        </a>

        <div className="nav-links">
          {["Home", "About", "Skills", "Projects", "Contact"].map((item) => {
            const section = item.toLowerCase();

            return (
              <a
                key={section}
                href={`#${section}`}
                className={activeTab === section ? "active" : ""}
                onClick={() => setActiveTab(section)}
              >
                {item}
              </a>
            );
          })}
        </div>

        <a
          href="#contact"
          className="nav-button magnetic-button"
          onMouseMove={handleMagneticMove}
          onMouseLeave={resetMagnetic}
        >
          Let's Connect ↗
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            Open to opportunities
          </div>

          <p className="eyebrow">HELLO THERE! I'M</p>

          <h1>
            Disha<span className="name-accent"> Malviya.</span>
          </h1>

          <h2>
            Software Developer
            <br />
            <span>& AI/ML Enthusiast</span>
          </h2>

          <p className="hero-description">
            A curious developer who loves turning ideas into meaningful digital
            experiences. Exploring the world of technology, one project at a
            time.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>
            <a href="#contact" className="secondary-button">
              Say Hello ♡
            </a>
          </div>

          <div className="hero-footer">
            <span>Based in Indore, India</span>
            <span>✿ Building with curiosity</span>
          </div>
        </div>

        {/* MY LITTLE CORNER */}
        <div className="hero-art">
          <div className="my-little-corner-art">
            <img
              src="/images/my-little-corner.png"
              alt="A Little Space to Create - pastel illustration of Disha working at her laptop."
              className="corner-illustration"
            />
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <p>DESIGNING IDEAS</p>
        <span>✿</span>
        <p>BUILDING PROJECTS</p>
        <span>✿</span>
        <p>LEARNING EVERY DAY</p>
        <span>✿</span>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div className="about-heading">
          <p className="eyebrow">GET TO KNOW ME ✿</p>
          <h2>
            A little bit about <span>myself.</span>
          </h2>
          <p>Every developer has a story. Here's a little piece of mine.</p>
        </div>

        <div className="about-content">
          <div className="about-visual">
            <div className="about-photo-wrapper">
              <img
                src="/images/disha-profile.webp"
                alt="Disha Malviya"
                className="about-photo"
              />
            </div>
            <div className="about-sticker">Made with ♡</div>
          </div>

          <div className="about-text">
            <h3>Hello, I'm Disha! 🌷</h3>

            <p>
              I'm a final-year B.Tech student specializing in Artificial
              Intelligence and Machine Learning. I enjoy exploring technology
              and turning ideas into practical projects.
            </p>

            <p>
              My interests include software development, machine learning and
              Generative AI. I love learning new things and improving my skills
              through hands-on projects.
            </p>

            <p>
              I'm currently looking forward to opportunities where I can learn,
              contribute and grow as a software developer.
            </p>

            <div className="about-tags">
              <span>☕ Curious learner</span>
              <span>💻 Tech enthusiast</span>
              <span>🌸 Creative thinker</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills-section" id="skills">
        <div className="skills-heading">
          <p className="eyebrow">WHAT I WORK WITH ✿</p>
          <h2>
            My Technical <span>Toolkit.</span>
          </h2>
          <p>
            Technologies and tools I've explored through my learning and
            projects.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>
              <div className="skill-icon">{group.icon}</div>
              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects-section" id="projects">
        <div className="projects-heading">
          <p className="eyebrow">MY RECENT WORK ✿</p>
          <h2>
            Projects I've <span>worked on.</span>
          </h2>
          <p>
            A collection of projects built while learning, experimenting and
            exploring technology.
          </p>

          {/* EXPANDABLE PROJECT SEARCH */}
          <div className={`project-search ${searchOpen ? "expanded" : ""}`}>
            <button
              type="button"
              className="search-toggle"
              aria-label={searchOpen ? "Close project search" : "Search projects"}
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen(!searchOpen);
                if (searchOpen) setSearchTerm("");
              }}
            >
              <span>{searchOpen ? "×" : "⌕"}</span>
            </button>

            {searchOpen && (
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search projects or technologies..."
                aria-label="Search projects or technologies"
                autoFocus
              />
            )}
          </div>

          {searchOpen && (
            <p className="search-hint">
              Try Python, NLP, FastAPI, or a project name ✿
            </p>
          )}
        </div>

        <div className="projects-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <article
                className="project-card"
                key={project.number}
                onMouseMove={handleCardTilt}
                onMouseLeave={resetCardTilt}
              >
                <div className="project-card-top">
                  <span>{project.number}</span>
                  <span>✧</span>
                </div>

                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>

                <p className="project-description">{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-type">{project.type}</div>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link github-link"
                  >
                    GitHub ↗
                  </a>

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link demo-link"
                    >
                      Live Demo ↗
                    </a>
                  ) : (
                    <span className="project-link unavailable-link">
                      Demo unavailable
                    </span>
                  )}
                </div>
              </article>
            ))
          ) : (
            <div className="no-projects">
              <span>🌷</span>
              <h3>No projects found!</h3>
              <p>Try another project name or technology.</p>
              <button
                type="button"
                onClick={() => setSearchTerm("")}
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="contact-content">
          <p className="eyebrow">LET'S CONNECT ✿</p>

          <h2>
            Have an opportunity in <span>mind?</span>
          </h2>

          <p className="contact-description">
            I'm always happy to connect, explore opportunities and learn from
            new experiences. Feel free to reach out!
          </p>

          <a href="mailto:disham492@gmail.com" className="contact-email">
            Get in Touch ↗
          </a>

          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/dishamalviya/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/m-disha1103"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>Made with ♡ by Disha · 2026</footer>
    </main>
  );
}
