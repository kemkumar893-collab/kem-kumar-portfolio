import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin,
  Code2, Database, BrainCircuit, Cloud, Menu, X, Download, Sparkles,
  GraduationCap, ExternalLink, Terminal, Layers3, Award
} from 'lucide-react';

const skills = [
  { title: 'Languages', icon: Code2, items: ['Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS'], tone: 'violet' },
  { title: 'Frameworks & Libraries', icon: Layers3, items: ['Node.js', 'Express.js', 'Next.js', 'Tailwind CSS', 'Streamlit'], tone: 'blue' },
  { title: 'Databases', icon: Database, items: ['MySQL', 'MongoDB'], tone: 'mint' },
  { title: 'AI / Machine Learning', icon: BrainCircuit, items: ['Machine Learning', 'Random Forest', 'RAG', 'Gemini API'], tone: 'peach' },
  { title: 'Tools & Platforms', icon: Terminal, items: ['Git', 'GitHub', 'VS Code', 'Metabase'], tone: 'pink' },
];

const projects = [
  {
    number: '01', title: 'Student Result Dashboard',
    description: 'A dashboard to manage and analyze student examination results, with marks management, pass/fail analysis, subject-wise summaries, and performance comparison filters.',
    stack: ['MySQL', 'Metabase', 'Node.js', 'Express.js'], color: 'violet', label: 'Data & backend'
  },
  {
    number: '02', title: 'RAG Document Chatbot',
    description: 'A document-based chatbot designed to retrieve relevant information from uploaded documents and answer user questions through a Streamlit interface.',
    stack: ['Python', 'Streamlit', 'RAG'], color: 'blue', label: 'Generative AI'
  },
  {
    number: '03', title: 'AI Interview Coach',
    description: 'An AI-powered web application for interview preparation, featuring a modern, responsive front end and a clean, modular application structure.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'], color: 'mint', label: 'Full-stack web'
  },
  {
    number: '04', title: 'AI-Based UPI Fraud Detection',
    description: 'A machine learning project that identifies potentially fraudulent UPI transactions using a Random Forest classifier, with Gemini API integration.',
    stack: ['Python', 'Random Forest', 'Gemini API'], color: 'peach', label: 'Machine learning'
  },
];

const certifications = [
  { title: 'AWS Cloud Architecting Training', detail: 'Scalable, secure and highly available cloud architecture; exposure to EC2, S3, VPC, IAM and RDS.' },
  { title: 'MongoDB Skills for Students', detail: 'NoSQL fundamentals, document data modelling, CRUD, querying, indexing, aggregation pipelines and MongoDB Atlas.' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
};

function SectionHeading({ eyebrow, title, accent }) {
  return <div className="section-heading">
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
    <h2>{title} <span>{accent}</span></h2>
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navItems = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Education', '#education'], ['Contact', '#contact']];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">K.</span><span>Kem Kumar<span className="brand-period">.</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div initial="hidden" animate="show" variants={fadeUp}>
              <div className="availability"><span className="pulse" /> OPEN TO INTERNSHIP OPPORTUNITIES</div>
              <p className="hero-kicker">HELLO, I'M</p>
              <h1>Kem Kumar <span className="name-highlight">K<span className="name-dot">.</span></span></h1>
              <h2 className="hero-role">Building useful things<br /><span>with code & curiosity.</span></h2>
              <p className="hero-description">Pre-final year B.Tech Information Technology student exploring backend engineering, full-stack development, and AI-powered applications.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                <a className="button button-secondary" href="/Kem_Kumar_K_CV.pdf" download><Download size={16} /> Download CV</a>
              </div>
              <div className="hero-socials">
                <a href="mailto:kemkumar893@gmail.com" aria-label="Email"><Mail size={17} /></a>
                <a href="tel:+919361347848" aria-label="Phone"><Phone size={17} /></a>
                <a href="https://www.linkedin.com/in/kem-kumar-1236b4342" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
                <a href="https://github.com/kemkumar893-collab" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
                <span className="social-note">Madurai, Tamil Nadu, India</span>
              </div>
            </motion.div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .8 }}>
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="profile-card">
              <div className="profile-card-top"><span className="tiny-label">DEVELOPER PROFILE</span><span className="live-indicator">● LIVE</span></div>
              <div className="avatar-shape"><img src="/profile.webp" alt="Portrait of Kem Kumar K" /></div>
              <div className="profile-card-name">Curious mind.<br /><em>Builder's mindset.</em></div>
              <div className="profile-card-bottom"><span><Code2 size={14} /> BACKEND</span><span><BrainCircuit size={14} /> AI / ML</span></div>
            </div>
            <div className="float-chip chip-python"><span className="chip-icon">Py</span> Python</div>
            <div className="float-chip chip-ai"><Sparkles size={15} /> AI curious</div>
            <div className="float-chip chip-js"><span className="js-icon">JS</span> JavaScript</div>
            <div className="art-caption">LEARN <b>·</b> BUILD <b>·</b> IMPROVE</div>
          </motion.div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={17} /></a>
        </section>

        <section className="about-section section-wrap" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Turning curiosity into" accent="working software." />
          <div className="about-grid">
            <motion.p className="about-lead" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>I'm a <strong>B.Tech Information Technology student</strong> who enjoys building practical applications — from backend systems and dashboards to AI-powered tools.</motion.p>
            <div className="about-detail">
              <p>I've worked with Python, Node.js, and Next.js across projects involving data analysis, document question-answering, interview preparation, and fraud detection. I'm currently looking for a Python Developer, Backend Developer, or MERN Stack internship where I can contribute, learn, and grow as a software engineer.</p>
              <div className="stat-row">
                <div><strong>9.00</strong><span>CGPA</span></div>
                <div><strong>04</strong><span>Featured projects</span></div>
                <div><strong>02</strong><span>Certifications</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <SectionHeading eyebrow="MY TOOLKIT" title="Skills I bring" accent="to the table." />
          <div className="skills-grid">
            {skills.map((group, i) => {
              const Icon = group.icon;
              return <motion.article className={`skill-card ${group.tone}`} key={group.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * .06 }}>
                <div className="skill-card-head"><span className="skill-icon"><Icon size={20} /></span><span className="skill-index">0{i + 1}</span></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </motion.article>;
            })}
          </div>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title="Projects with" accent="purpose." />
          <div className="projects-intro"><p>A few things I've built while learning, experimenting, and solving real-world problems.</p><span>04 PROJECTS</span></div>
          <div className="projects-grid">
            {projects.map((project, i) => <motion.article className={`project-card ${project.color}`} key={project.number} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * .07 }}>
              <div className="project-top"><span className="project-number">{project.number} / 04</span><span className="project-label">{project.label}</span></div>
              <div className="project-visual"><div className="visual-window"><div className="window-dots"><i /><i /><i /></div><div className="visual-lines"><span /><span /><span /><span /></div><div className="visual-orb" /></div></div>
              <h3>{project.title}</h3><p>{project.description}</p>
              <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="project-foot"><span>CONCEPT · BUILD · LEARN</span><ArrowUpRight size={18} /></div>
            </motion.article>)}
          </div>
          <p className="project-note"><Sparkles size={15} /> Project repository and live-demo links can be added when you share their URLs.</p>
        </section>

        <section className="education-section section-wrap" id="education">
          <SectionHeading eyebrow="THE FOUNDATION" title="Education &" accent="certifications." />
          <div className="education-grid">
            <article className="education-card">
              <div className="timeline-icon"><GraduationCap size={21} /></div>
              <span className="eyebrow">CURRENT · 3RD YEAR</span>
              <h3>B.Tech, Information Technology</h3>
              <p>Dhanalakshmi Srinivasan University</p>
              <div className="cgpa-pill">CGPA <strong>9.00</strong></div>
              <div className="school-results"><span>Higher Secondary (12th) <b>85%</b></span><span>Secondary School (10th) <b>98%</b></span></div>
            </article>
            <div className="cert-list">
              {certifications.map((cert, i) => <article className="cert-card" key={cert.title}>
                <div className="cert-icon"><Award size={19} /></div>
                <div><span className="cert-number">CERTIFICATION 0{i + 1}</span><h3>{cert.title}</h3><p>{cert.detail}</p></div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-decoration deco-one" /><div className="contact-decoration deco-two" />
            <div className="contact-content">
              <span className="eyebrow"><span className="eyebrow-dot" /> HAVE AN OPPORTUNITY?</span>
              <h2>Let's build<br /><span>something great.</span></h2>
              <p>I'm interested in internship opportunities and meaningful projects. If you think we'd work well together, I'd love to hear from you.</p>
              <a className="button button-light" href="mailto:kemkumar893@gmail.com">Say hello <ArrowUpRight size={17} /></a>
            </div>
            <div className="contact-details">
              <a href="mailto:kemkumar893@gmail.com"><Mail size={18} /><span><small>EMAIL ME</small>kemkumar893@gmail.com</span><ArrowUpRight size={16} /></a>
              <a href="tel:+919361347848"><Phone size={18} /><span><small>CALL ME</small>+91 93613 47848</span><ArrowUpRight size={16} /></a>
              <div className="contact-location"><MapPin size={18} /><span><small>BASED IN</small>Madurai, Tamil Nadu, India</span></div>
              <div className="contact-social-links">
                <a href="https://www.linkedin.com/in/kem-kumar-1236b4342" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a>
                <a href="https://github.com/kemkumar893-collab" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">K.</span><span>Kem Kumar<span className="brand-period">.</span></span></a>
        <span>Designed with curiosity. Built with code.</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}