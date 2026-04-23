import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Background from "../components/Background";
import "../styles/Home.css";
import profile from "../assets/profile.jpg";

const roles = [
  "AI Developer",
  "Machine Learning Engineer",
  "Full Stack Developer",
  "NLP Enthusiast",
];

const Home = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="home">
      <Background />
      <Navbar />

      {/* HERO */}
      <section id="home" className="hero section-full">
        <div className="hero-left">
          <h1>Sai Abhisha Varma Indukuri</h1>
          <h2 className="role">{roles[roleIndex]}</h2>

          <p className="hero-desc">
            Building intelligent systems that merge AI, machine learning, and
            full-stack development to solve real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="/resume.pdf" target="_blank" rel="noreferrer">
              <button className="btn primary">View Resume</button>
            </a>
          </div>
        </div>

        <div className="hero-right">
          <img src={profile} alt="profile" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <div className="section-card">
          <p>
            I am an Artificial Intelligence student passionate about building
            impactful, real-world solutions using machine learning, NLP, and
            full-stack technologies. I enjoy solving complex problems and
            transforming them into scalable, efficient systems. With hands-on
            experience across AI projects and development, I continuously explore
            innovative approaches to create meaningful technological impact.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h2 className="section-title">Skills</h2>

        <div className="grid">
          <div className="section-card">
            <h3>AI & Machine Learning</h3>
            <ul>
              <li>Machine Learning</li>
              <li>Natural Language Processing</li>
              <li>Model Evaluation</li>
            </ul>
          </div>

          <div className="section-card">
            <h3>Web Technologies</h3>
            <ul>
              <li>React.js</li>
              <li>Node.js</li>
              <li>HTML & CSS</li>
            </ul>
          </div>

          <div className="section-card">
            <h3>Programming</h3>
            <ul>
              <li>Python</li>
              <li>JavaScript</li>
            </ul>
          </div>

          <div className="section-card">
            <h3>Data & Tools</h3>
            <ul>
              <li>SQL</li>
              <li>Power BI</li>
              <li>Tableau</li>
              <li>Git & GitHub</li>
            </ul>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section">
        <h2 className="section-title">Experience</h2>

        <div className="grid">
          <div className="section-card">
            <h3>AI Intern — Agilisium</h3>
            <ul>
              <li>
                Developed an NLP-based system to detect drug interactions from
                medical datasets
              </li>
              <li>
                Built preprocessing pipelines for handling real-world healthcare data
              </li>
              <li>
                Improved model performance using evaluation and tuning techniques
              </li>
              <li>
                Focused on building scalable and practical AI solutions
              </li>
            </ul>
          </div>

          <div className="section-card">
            <h3>Hiroshima University Program — Japan</h3>
            <ul>
              <li>
                Participated in an international program focused on AI and robotics
              </li>
              <li>
                Explored real-world applications of AI in robotics systems
              </li>
              <li>
                Collaborated in a global academic environment
              </li>
              <li>
                Gained exposure to advanced research and innovation practices
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECTS — KEEPING YOUR ORIGINAL CLEAN STYLE */}
      <section id="projects" className="section">
        <h2 className="section-title">Projects</h2>

        <div className="project-row">
          <p className="project-type">AI PROJECT • 2024</p>
          <h3>Sahaaya – Elderly Assistance App</h3>
          <p>
            AI-powered platform improving accessibility for elderly individuals
            through intelligent assistance.
          </p>
          <ul>
            <li>Designed NLP-based assistance features</li>
            <li>Focused on accessibility and usability</li>
            <li>Built scalable backend logic</li>
            <li>Optimized real-world interaction flow</li>
          </ul>
          <div className="tags">
            <span>Python</span>
            <span>NLP</span>
            <span>Machine Learning</span>
          </div>
          <a href="https://github.com/Abhishavarma/Sahaaya" target="_blank">
            View Code on GitHub
          </a>
        </div>

        <hr className="project-divider" />

        <div className="project-row">
          <p className="project-type">WEB APP • 2024</p>
          <h3>College Lost & Found System</h3>
          <p>
            Centralized system to efficiently manage lost and found items within
            a university ecosystem.
          </p>
          <ul>
            <li>Built full-stack app using React & Node.js</li>
            <li>Implemented search and filtering features</li>
            <li>Designed user-friendly interface</li>
            <li>Ensured scalability and maintainability</li>
          </ul>
          <div className="tags">
            <span>React</span>
            <span>Node.js</span>
            <span>SQL</span>
          </div>
          <a href="https://github.com/jswetha197-ai/lost-found-system" target="_blank">
            View Code on GitHub
          </a>
        </div>

        <hr className="project-divider" />

        <div className="project-row">
          <p className="project-type">NLP PROJECT • 2024</p>
          <h3>NLP Analysis Project</h3>
          <p>
            NLP pipeline for analyzing large-scale text datasets and extracting
            meaningful insights.
          </p>
          <ul>
            <li>Built preprocessing and tokenization pipelines</li>
            <li>Performed sentiment and text analysis</li>
            <li>Worked with real-world datasets</li>
            <li>Generated actionable insights</li>
          </ul>
          <div className="tags">
            <span>Python</span>
            <span>NLP</span>
          </div>
          <a href="https://github.com/jswetha197-ai/NLP_Project" target="_blank">
            View Code on GitHub
          </a>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="section">
        <h2 className="section-title">Achievements</h2>

        <div className="section-card">
          <h3>Goldman Sachs Possibilities Summit Finalist</h3>
          <ul>
            <li>
              Selected among top 60 students nationwide for the Goldman Sachs
              Possibilities Summit
            </li>
            <li>
              Invited to Bangalore for an exclusive immersive experience at
              Goldman Sachs
            </li>
            <li>
              Recognized for strong analytical thinking, problem-solving ability,
              and innovation potential
            </li>
          </ul>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2 className="section-title">Contact</h2>

        <div className="section-card">
          <p>Email: abhishavarma@gmail.com</p>
          <p>Phone: +91 8331001144</p>
          <p>
            LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/YOUR-LINKEDIN"
              target="_blank"
              rel="noreferrer"
            >
              View Profile
            </a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;