import { useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Phone,
  Menu, X, Sparkles, Cpu, BrainCircuit, Code2,
  GraduationCap, BriefcaseBusiness, Trophy, ExternalLink,
  Layers3, Microscope, MapPin
} from "lucide-react";

const GITHUB = "https://github.com/meharr22";
const LINKEDIN = "https://www.linkedin.com/in/mehar-arora-mmmm/";
const EMAIL = "mailto:mehararora47@gmail.com";
const PHONE = "tel:+919306470727";

const projects = [
  {
    number: "01",
    category: "RESEARCH · MACHINE LEARNING",
    title: "AI-Driven Breath-Based Ketosis Estimation",
    description: "A quality-aware breath analytics research pipeline exploring sensor fusion, longitudinal uncertainty modelling and adaptive personalization for non-invasive ketosis monitoring.",
    stack: ["Python", "Scikit-learn", "Sensor Fusion", "Conformal Prediction"],
    accent: "mint",
    mark: "K⁺",
    href: "https://github.com/meharr22/AI_Driven_Breath_Based_Ketosis_Estimation"
  },
  {
    number: "02",
    category: "SPORTS ANALYTICS · DATA SCIENCE",
    title: "Playlytics",
    description: "A sports analytics platform that transforms performance data into actionable insights through interactive analysis and visualizations.",
    stack: ["Python", "Pandas", "Data Analytics", "Visualization"],
    accent: "blue",
    mark: "PL",
    href: "https://github.com/meharr22/playlytics"
  },
  {
    number: "03",
    category: "SPORTS ANALYTICS · CRICKET",
    title: "PitchVision",
    description: "A cricket performance analytics platform focused on turning match and player data into useful performance insights and visual analysis.",
    stack: ["Python", "Pandas", "Analytics", "Visualization"],
    accent: "violet",
    mark: "PV",
    href: "https://github.com/meharr22/PitchVision-Cricket-Performance-Analytics-Platform"
  },
  {
    number: "04",
    category: "PREDICTIVE ANALYTICS · ML",
    title: "ChurnLens",
    description: "A predictive customer churn analytics project exploring customer behaviour, feature analysis and machine-learning-driven retention insights.",
    stack: ["Python", "Scikit-learn", "Pandas", "ML"],
    accent: "orange",
    mark: "CL",
    href: "https://github.com/meharr22/ChurnLens-Predictive-Customer-Churn-Analytics-"
  },
  {
    number: "05",
    category: "GENERATIVE AI · FULL STACK",
    title: "Adaptive AI Interview Coach",
    description: "An interview preparation platform combining resume parsing, semantic retrieval, skill-gap analysis and AI-assisted answer evaluation.",
    stack: ["Python", "FastAPI", "React", "RAG", "ChromaDB"],
    accent: "pink",
    mark: "AI",
    href: "https://github.com/meharr22/adaptive-ai-interview-coach"
  },
  {
    number: "06",
    category: "HEALTHCARE · COMPUTER VISION",
    title: "AI-Based Intracranial Hemorrhage Detection",
    description: "An EfficientNet-B0 deep-learning model for intracranial hemorrhage detection, using image preprocessing, weighted loss and data augmentation.",
    stack: ["Python", "PyTorch", "EfficientNet-B0", "Computer Vision"],
    accent: "mint",
    mark: "ICH",
    href: "https://github.com/meharr22/ICH_Detection"
  },
  {
    number: "07",
    category: "CLOUD · FULL STACK DEVELOPMENT",
    title: "Secure Cloud-Based File Management System",
    description: "A secure file-management platform with authentication, file upload and download, role-based access control, S3 versioning and lifecycle policies.",
    stack: ["Python", "Flask", "AWS S3", "EC2", "IAM"],
    accent: "blue",
    mark: "AWS",
    href: "https://github.com/meharr22/secure-cloud-vault"
  }
];

const skillGroups = [
  { icon: Code2, title: "Programming & CS", items: ["Python", "C++", "C", "SQL", "Data Structures & Algorithms", "OOPs", "Operating Systems", "Computer Networks", "DBMS", "Linux"] },
  { icon: BrainCircuit, title: "AI & Machine Learning", items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "TensorFlow", "PyTorch", "Keras", "Scikit-learn", "Pandas", "NumPy"] },
  { icon: Layers3, title: "Development & Cloud", items: ["FastAPI", "Flask", "Streamlit", "React", "HTML", "CSS", "REST APIs", "MySQL", "SQLite", "AWS S3", "EC2", "IAM", "Git", "GitHub"] },
  { icon: Cpu, title: "Analytics & Engineering", items: ["Excel", "Power BI", "Tableau", "DAX", "Power Query", "EDA", "Statistical Analysis", "Hypothesis Testing", "MATLAB", "Vivado", "LTSpice", "Multisim"] }
];

const experiences = [
  {
    role: "Data Scientist Intern",
    org: "Amgen",
    date: "6-MONTH INTERNSHIP · INCOMING",
    detail: "Selected for a Data Scientist internship with a performance-based pre-placement offer. Looking forward to applying analytics, machine learning and problem-solving to real-world healthcare and business challenges.",
    type: "industry"
  },
  {
    role: "Research Intern",
    org: "Experiential Learning Centre, TIET",
    date: "RESEARCH & DEVELOPMENT",
    detail: "Worked on an AR-based scuba diving training system, developing immersive 3D environments, interactive simulations and user-interaction modules.",
    type: "research"
  },
  {
    role: "AI Intern",
    org: "Experiential Learning Centre, TIET",
    date: "JUNE 2025 — JULY 2025",
    detail: "Developed an EEG-based mind-wandering detection pipeline using CNN–LSTM modelling, signal preprocessing, feature extraction and spectrogram generation.",
    type: "research"
  },
  {
    role: "HR Intern",
    org: "Suvidha Foundation",
    date: "JUNE 2024 — JULY 2024",
    detail: "Managed recruitment operations, candidate coordination and onboarding activities for internship hiring initiatives. Collaborated with TPOs and candidates to ensure effective communication and smooth process execution.",
    type: "industry"
  }
];

function SectionHeading({ eyebrow, title, number }: { eyebrow: string; title: string; number: string }) {
  return (
    <div className="section-heading">
      <div className="section-kicker"><span>{number}</span><span className="kicker-line" />{eyebrow}</div>
      <h2>{title}</h2>
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [["About", "#about"], ["Work", "#work"], ["Experience", "#experience"], ["Leadership", "#leadership"], ["Achievements", "#achievements"], ["Skills", "#skills"], ["Contact", "#contact"]];
  return (
    <header className="site-nav">
      <a className="brand" href="#top" aria-label="Mehar home"><span className="brand-mark">M<span>.</span></span><span>MEHAR</span></a>
      <nav className={open ? "nav-links nav-open" : "nav-links"}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact">LET'S TALK <ArrowUpRight size={14} /></a>
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="hero-content">
        <div className="availability"><span className="pulse-dot" /> ENGINEERING IDEAS INTO IMPACT</div>
        <p className="hero-intro">HELLO, I'M MEHAR</p>
        <h1>Curious mind.<br /><span>Builder's</span> mindset.</h1>
        <p className="hero-copy">Electronics & Computer Engineering student exploring the intersection of <strong>data science, AI and intelligent systems.</strong> I turn complex problems into thoughtful, useful solutions.</p>
        <div className="hero-actions">
          <a className="button-primary" href="#work">EXPLORE MY WORK <ArrowUpRight size={16} /></a>
          <a className="button-ghost" href="#contact">GET IN TOUCH <ArrowUpRight size={16} /></a>
        </div>
        <div className="hero-meta">
          <span><MapPin size={14} /> INDIA</span>
          <span className="meta-divider" />
          <span>THAPAR INSTITUTE OF ENGINEERING & TECHNOLOGY</span>
        </div>
      </div>
      <div className="hero-side-note">DATA SCIENCE&nbsp; / &nbsp;AI&nbsp; / &nbsp;ENGINEERING</div>
      <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={16} /></a>
      <div className="hero-index">01 — 05</div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="about-layout">
        <div><SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title={<>Beyond the<br /><em>obvious.</em></>} /></div>
        <div className="about-copy">
          <p className="about-lead">I like understanding how things work — and then figuring out how to make them work better.</p>
          <p>I'm pursuing a B.E. in Electronics and Computer Engineering at Thapar Institute of Engineering & Technology. My interests span data science, machine learning, signal processing and the space where hardware meets software.</p>
          <p>From working with EEG signals to building analytics platforms and exploring breath-based health monitoring, I enjoy taking ideas from a question to a working prototype.</p>
          <div className="about-stats">
            <div><strong>9.56</strong><span>CGPA</span></div>
            <div><strong>2023–27</strong><span>THAPAR · ECED</span></div>
            <div><strong>300+</strong><span>DSA PROBLEMS SOLVED</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="section work-section">
      <SectionHeading number="02" eyebrow="SELECTED WORK" title={<>Ideas made <em>real.</em></>} />
      <div className="work-intro"><p>A selection of projects across machine learning, research, analytics and computer vision.</p><span>2024 — 2026</span></div>
      <div className="project-grid">
        {projects.map((project) => (
          <a className={`project-card accent-${project.accent}`} href={project.href} target="_blank" rel="noreferrer" key={project.number}>
            <div className="project-top"><span>{project.number} / {project.category}</span><span className="project-arrow"><ArrowUpRight size={18} /></span></div>
            <div className="project-art"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><span>{project.mark}</span><div className="art-cross">✳</div></div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="project-link">VIEW PROJECT <ExternalLink size={13} /></div>
            </div>
          </a>
        ))}
      </div>
      <div className="all-work"><a className="text-link" href={GITHUB} target="_blank" rel="noreferrer">EXPLORE ALL REPOSITORIES <ArrowUpRight size={15} /></a></div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="experience-layout">
        <div className="experience-aside">
          <SectionHeading number="03" eyebrow="WHERE I'VE BEEN" title={<>Learning by<br /><em>doing.</em></>} />
          <p className="aside-copy">Every experience is a chance to ask better questions, learn something new and build with purpose.</p>
        </div>
        <div className="timeline">
          {experiences.map((item, index) => (
            <article className="timeline-item" key={item.org + item.role}>
              <div className="timeline-marker">{index === 0 ? <BriefcaseBusiness size={17} /> : <Microscope size={17} />}</div>
              <div className="timeline-content">
                <div className="timeline-date">{item.date}</div>
                <h3>{item.role}</h3>
                <div className="timeline-org">{item.org}</div>
                <p>{item.detail}</p>
                {index === 0 && <span className="offer-chip"><span className="pulse-dot" /> SELECTED · PPO OFFER</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <SectionHeading number="04" eyebrow="MY TOOLKIT" title={<>Tools of the <em>trade.</em></>} />
      <p className="skills-intro">A growing toolkit for turning ideas, data and experiments into working systems.</p>
      <div className="skills-grid">
        {skillGroups.map(({ icon: Icon, title, items }, index) => (
          <div className="skill-card" key={title}>
            <div className="skill-card-head"><span>0{index + 1}</span><Icon size={20} /><h3>{title}</h3></div>
            <div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section education-section">
      <div className="education-top"><SectionHeading number="05" eyebrow="THE FOUNDATION" title={<>Always a <em>student.</em></>} /><p>Strong fundamentals. A curious mind. A habit of continuous learning.</p></div>
      <div className="education-card">
        <div className="education-icon"><GraduationCap size={24} /></div>
        <div className="education-main"><span>2023 — 2027</span><h3>Thapar Institute of Engineering & Technology</h3><p>B.E. · Electronics and Computer Engineering</p></div>
        <div className="education-grade"><strong>9.56</strong><span>CGPA</span></div>
      </div>
      <div className="achievement-strip">
        <div><Sparkles size={19} /><span>GOLD MEDAL · ACADEMIC EXCELLENCE & MERIT SCHOLARSHIP</span></div>
        <div><Trophy size={19} /><span>BEST PAPER AWARD · EEG MIND-WANDERING DETECTION</span></div>
        <div><GraduationCap size={19} /><span>CLASS X · 98.6%</span></div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="section education-section">
      <SectionHeading number="06" eyebrow="RECOGNITION & LEARNING" title={<>Milestones & <em>certifications.</em></>} />
      <div className="achievement-list">
        <article className="timeline-item"><div className="timeline-marker"><Sparkles size={17} /></div><div className="timeline-content"><h3>Gold Medal for Academic Excellence & Merit Scholarship</h3><p>At TIET for maintaining a CGPA of 9.56.</p></div></article>
        <article className="timeline-item"><div className="timeline-marker"><Trophy size={17} /></div><div className="timeline-content"><h3>Best Paper Award</h3><p>For research on EEG-Based Mind Wandering Detection.</p></div></article>
        <article className="timeline-item"><div className="timeline-marker"><GraduationCap size={17} /></div><div className="timeline-content"><h3>Certifications</h3><p>SQL, Python, Data Analytics, AWS Cloud, IBM AI Fundamentals and Claude 101.</p></div></article>
      </div>
    </section>
  );
}

function Leadership() {
  const roles = [
    { role: "Student Placement Representative (ENC)", org: "TIET", date: "JAN 2025 — DEC 2025", detail: "Coordinated recruitment activities, candidate engagement and communication between students, recruiters and the placement office." },
    { role: "Executive Member, Outreach Team", org: "TEDx TIET", date: "JUN 2024 — MAY 2024", detail: "Managed speaker outreach and stakeholder communication through LinkedIn, email and professional networks for event planning initiatives." },
    { role: "Executive Member, Sponsorship & Organising Team", org: "Thapar Venture Club", date: "AUG 2023 — JAN 2024", detail: "Supported sponsorship outreach, event coordination and stakeholder management for entrepreneurship-focused events." }
  ];
  return (
    <section id="leadership" className="section experience-section">
      <div className="experience-layout">
        <div className="experience-aside"><SectionHeading number="07" eyebrow="BEYOND THE CLASSROOM" title={<>Taking the<br /><em>lead.</em></>} /><p className="aside-copy">Working with people, coordinating initiatives and helping build campus communities.</p></div>
        <div className="timeline">
          {roles.map((item) => <article className="timeline-item" key={item.org + item.role}><div className="timeline-marker"><BriefcaseBusiness size={17} /></div><div className="timeline-content"><div className="timeline-date">{item.date}</div><h3>{item.role}</h3><div className="timeline-org">{item.org}</div><p>{item.detail}</p></div></article>)}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-glow" />
      <div className="contact-content">
        <div className="section-kicker"><span>06</span><span className="kicker-line" />WHAT'S NEXT?</div>
        <h2>Have a good<br /><em>problem?</em></h2>
        <p>I'm always open to interesting ideas, meaningful collaborations and conversations about technology.</p>
        <a className="contact-email" href={EMAIL}>Let's make something matter <ArrowUpRight size={20} /></a>
      </div>
      <div className="contact-bottom">
        <span>MEHAR · 2026</span>
        <div className="social-links">
          <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={EMAIL} aria-label="Email"><Mail size={18} /></a>
          <a href={PHONE} aria-label="Call 9306470727" title="9306470727"><Phone size={18} /><span className="social-phone">9306470727</span></a>
        </div>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </section>
  );
}

export default function Index() {
  return (
    <main className="portfolio-shell">
      <Nav />
      <Hero />
      <About />
      <Work />
      <Experience />
      <Skills />
      <Education />
      <Achievements />
      <Leadership />
      <Contact />
    </main>
  );
}
