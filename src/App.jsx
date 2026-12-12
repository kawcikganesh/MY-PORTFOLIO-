import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Bot,
  Braces,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  GlobeCode,
  GraduationCap,
  Mail,
  Menu,
  Rocket,
  Sparkles,
  X,
} from "lucide-react";
import profileImage from "./profile.jpg";
import "./App.css";

const skills = [
  { name: "JavaScript", icon: Braces },
  { name: "HTML & CSS", icon: Code2 },
  { name: "React.js", icon: Rocket },
  { name: "Python", icon: Sparkles },
  { name: "Java", icon: Code2 },
  { name: "C", icon: Braces },
  { name: "C++", icon: Braces },
  { name: "MySQL", icon: Database },
  { name: "API Integration", icon: GlobeCode },
  { name: "Chatbot Development", icon: Bot },
];

const projects = [
  {
    number: "01",
    name: "UrbanPulse",
    type: "SMART CITY · AI · BIG DATA",
    description:
      "A concept dashboard that brings live intelligence into urban decision-making through clean data visualization and interactive user flows.",
    tags: ["React", "Data Visuals", "Dashboard"],
  },
  {
    number: "02",
    name: "Disaster Awareness Bot",
    type: "AI · SOCIAL IMPACT",
    description:
      "An awareness-driven chatbot experience designed to guide users through safety information, emergency resources, and preparedness tips.",
    tags: ["Chatbot", "UX", "AI"],
  },
  {
    number: "03",
    name: "Portfolio Experience",
    type: "PERSONAL BRAND · WEB DESIGN",
    description:
      "A portfolio concept focused on storytelling, visual identity, and clear communication of skills, projects, and future ambitions.",
    tags: ["Design", "Branding", "Frontend"],
  },
];

const stats = [
  { value: "3+", label: "Academic & personal projects" },
  { value: "2026", label: "Expected graduation" },
  { value: "IT", label: "B.Tech specialization" },
];

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/kawcikganesh", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kawcik-ganesh-507401329/", external: true },
  { label: "Email", href: "https://outlook.office.com/mail/deeplink/compose?to=kawcikganesh@gmail.com&subject=Portfolio%20Opportunity", external: true },
];

function SocialIcon({ label }) {
  if (label === "GitHub") {
    return (
      <svg className="social-brand-icon github-icon" viewBox="0 0 19 19" aria-hidden="true">
        <use href="/icons.svg#github-icon" />
      </svg>
    );
  }

  if (label === "LinkedIn") {
    return <span className="social-brand-icon linkedin-icon" aria-hidden="true">in</span>;
  }

  return <Mail className="social-brand-icon email-icon" size={17} aria-hidden="true" />;
}

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" },
};

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");
  const sceneRef = useRef(null);

  const updateContactForm = (event) => {
    const { name, value } = event.target;
    setContactForm((current) => ({ ...current, [name]: value }));
  };

  const submitContactForm = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(contactForm.subject);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`,
    );

    setFormStatus("Opening Microsoft Outlook with the prepared message...");
    window.location.href = `https://outlook.office.com/mail/deeplink/compose?to=kawcikganesh@gmail.com&subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("kawcikganesh@gmail.com");
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.prompt("Copy this email address:", "kawcikganesh@gmail.com");
    }
  };

  useEffect(() => {
    const canvas = sceneRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let scrollProgress = 0;
    let pointerX = 0;
    let pointerY = 0;

    const points = Array.from({ length: 90 }, (_, index) => ({
      x: ((index * 47) % 101) / 101 - 0.5,
      y: ((index * 71) % 97) / 97 - 0.5,
      z: 0.15 + ((index * 29) % 85) / 100,
      size: 0.5 + (index % 4) * 0.25,
    }));

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const handlePointer = (event) => {
      pointerX = (event.clientX / width - 0.5) * 2;
      pointerY = (event.clientY / height - 0.5) * 2;
    };

    const handleScroll = () => {
      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = scrollRange > 0 ? window.scrollY / scrollRange : 0;
    };

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height);

      const focal = Math.min(width, height) * 0.9;
      const rotation = (reduceMotion ? 0 : time * 0.00008) + scrollProgress * 0.9;
      const cosine = Math.cos(rotation);
      const sine = Math.sin(rotation);

      context.save();
      context.translate(width * 0.5 + pointerX * 12, height * 0.48 + pointerY * 8);

      points.forEach((point) => {
        const rotatedX = point.x * cosine - point.z * sine;
        const rotatedZ = point.x * sine + point.z * cosine;
        const perspective = focal / (1.25 + rotatedZ);
        const x = rotatedX * perspective;
        const y = point.y * perspective + scrollProgress * height * 0.08;

        if (x < -width || x > width || y < -height || y > height) return;

        context.beginPath();
        context.arc(x, y, point.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(117, 189, 168, ${0.22 + point.z * 0.38})`;
        context.fill();
      });

      context.globalAlpha = 0.24;
      context.strokeStyle = "#75bda8";
      context.lineWidth = 0.5;
      for (let ring = 1; ring <= 5; ring += 1) {
        context.beginPath();
        context.ellipse(
          0,
          scrollProgress * height * 0.05,
          ring * 76 + pointerX * 8,
          ring * 26 + pointerY * 5,
          rotation * 0.25,
          0,
          Math.PI * 2,
        );
        context.stroke();
      }
      context.restore();

      if (!reduceMotion) frame = window.requestAnimationFrame(draw);
    };

    resize();
    handleScroll();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointer, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointer);
    };
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <canvas ref={sceneRef} className="site-canvas" aria-hidden="true" />
      <main className="portfolio-shell">
      {/* ───── Navbar ───── */}
      <nav className="topbar">
        <a className="brand" href="#home">
          KG<span>.</span>
        </a>

        <div className="nav-links">
          {navItems.map(({ label, href }) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </div>

        <button
          className="hamburger-btn"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* ───── Mobile Menu Overlay ───── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.nav
              className="mobile-nav"
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {navItems.map(({ label, href }) => (
                <a key={label} href={href} onClick={closeMobileMenu}>
                  {label}
                </a>
              ))}
              <div className="mobile-social-row">
                {socialLinks.map(({ label, href, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    onClick={closeMobileMenu}
                    aria-label={label}
                    title={label}
                  >
                    <SocialIcon label={label} />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ───── Hero ───── */}
      <motion.section className="hero" id="home" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <div className="hero-copy">
          <div className="status-pill">
            <span className="status-dot" />
            FRONTEND DEVELOPMENT · AI · UI/UX
          </div>

          <h1>
            Kawcik Ganesh
            <span className="gradient-text">Software &amp; Web Developer</span>
          </h1>

          <p className="tagline">I build thoughtful digital products for real-world problems.</p>

          <p className="intro">
            Third-year B.Tech Information Technology student at Sri Sairam Engineering College,
            with an interest in frontend engineering, artificial intelligence, and human-centered design.
            I turn ideas into accessible, scalable, and polished web experiences.
          </p>

          <div className="hero-meta">
            <span>Seeking internship opportunities</span>
            <span>Open to project collaborations</span>
          </div>

          <div className="action-row">
            <a className="primary-btn" href="#projects">
              Explore my work
              <ArrowUpRight size={18} />
            </a>
            <a className="secondary-btn" href="#contact">
              Let&apos;s connect
            </a>
            <a className="secondary-btn resume-btn" href="/resume.pdf" download>
              <Download size={16} />
              Resume
            </a>
          </div>

          <div className="social-row">
            {socialLinks.map(({ label, href, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                aria-label={label}
                title={label}
              >
                <SocialIcon label={label} />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="signal-ring ring-one" />
          <div className="signal-ring ring-two" />

          <div className="portrait-frame">
            <div className="portrait-card">
              <img src={profileImage} alt="Kawcik Ganesh in formal professional attire" />
              <div className="portrait-caption">
                <div>
                  <span>AVAILABLE FOR</span>
                  <strong>Internships &amp; Placements</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ───── About ───── */}
      <motion.section className="content-section" id="about" {...fadeUp}>
        <div className="section-heading">
          <p className="eyebrow">01 / ABOUT ME</p>
          <h2>
            Engineering with <span>clarity and purpose.</span>
          </h2>
        </div>

        <div className="about-layout">
          <div className="about-copy">
            <p>
              I approach development through a product mindset: understand the problem, simplify the
              experience, implement with care, and validate the result. My work combines frontend
              development with a strong foundation in information technology.
            </p>
            <p>
              I am currently focused on React, modern JavaScript, responsive interface design, and
              applied AI. I value readable code, consistent visual systems, accessibility, and reliable delivery.
            </p>
          </div>

          <div className="stats-grid">
            {stats.map(({ value, label }) => (
              <div key={label} className="stat-card">
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ───── Skills ───── */}
      <motion.section className="content-section" id="skills" {...fadeUp}>
        <div className="section-heading">
          <p className="eyebrow">02 / MY TOOLKIT</p>
          <h2>
            Technical skills and <span>focus areas.</span>
          </h2>
        </div>

        <div className="skills-grid">
          {skills.map(({ name, icon: Icon }, index) => (
            <div key={name} className="skill-card">
              <div className="skill-topline">
                <span className="skill-index">{String(index + 1).padStart(2, "0")}</span>
                <Icon size={18} />
              </div>
              <span className="skill-name">{name}</span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ───── Projects ───── */}
      <motion.section className="content-section" id="projects" {...fadeUp}>
        <div className="section-heading">
          <p className="eyebrow">03 / SELECTED WORK</p>
          <h2>
            Selected <span>projects.</span>
          </h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.number} className="project-card">
              <div className="project-head">
                <span className="project-number">{project.number}</span>
                <ArrowUpRight size={18} />
              </div>
              <p className="project-type">{project.type}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <div className="tag-list">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      {/* ───── Education ───── */}
      <motion.section className="content-section" id="education" {...fadeUp}>
        <div className="section-heading">
          <p className="eyebrow">04 / EDUCATION</p>
          <h2>
            Learning with <span>purpose.</span>
          </h2>
        </div>

        <div className="education-card">
          <div className="education-badge">
            <GraduationCap size={22} />
          </div>
          <div className="education-copy">
            <p className="study-tag">CURRENTLY PURSUING</p>
            <h3>B.Tech — Information Technology</h3>
            <p>Sri Sairam Engineering College</p>
            <span>3rd Year Student • 2026</span>
          </div>
        </div>
      </motion.section>

      {/* ───── Contact ───── */}
      <motion.section className="contact-section" id="contact" {...fadeUp}>
        <p className="eyebrow">05 / LET&apos;S BUILD</p>
        <h2>
          Have an idea? <span>Let&apos;s create it.</span>
        </h2>
        <p>
          I&apos;m open to collaborations, product thinking, and meaningful technology conversations.
        </p>
        <form className="contact-form" onSubmit={submitContactForm}>
          <div className="form-row">
            <label>
              <span>Name</span>
              <input
                type="text"
                name="name"
                value={contactForm.name}
                onChange={updateContactForm}
                placeholder="Your name"
                required
              />
            </label>
            <label>
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={contactForm.email}
                onChange={updateContactForm}
                placeholder="you@example.com"
                required
              />
            </label>
          </div>
          <label>
            <span>Subject</span>
            <input
              type="text"
              name="subject"
              value={contactForm.subject}
              onChange={updateContactForm}
              placeholder="Project, internship, or collaboration"
              required
            />
          </label>
          <label>
            <span>Message</span>
            <textarea
              name="message"
              value={contactForm.message}
              onChange={updateContactForm}
              placeholder="Tell me about your opportunity or idea"
              rows="5"
              required
            />
          </label>
          <button className="primary-btn form-submit" type="submit">
            Send message
            <ArrowUpRight size={18} />
          </button>
          {formStatus && <p className="form-status" role="status">{formStatus}</p>}
        </form>

        <div className="contact-actions">
          <a className="primary-btn" href="https://outlook.office.com/mail/deeplink/compose?to=kawcikganesh@gmail.com&subject=Portfolio%20Opportunity" target="_blank" rel="noreferrer">
            <Mail size={18} />
            Say hello
            <ArrowUpRight size={18} />
          </a>
          <button className="copy-email-btn" type="button" onClick={copyEmail}>
            {emailCopied ? <Check size={18} /> : <Copy size={18} />}
            {emailCopied ? "Email copied" : "Copy email"}
          </button>
        </div>


        <article className="linkedin-profile-card">
          <div className="linkedin-profile-main">
            <div className="linkedin-monogram" aria-hidden="true">KG</div>
            <div className="linkedin-profile-copy">
              <p className="linkedin-label"><span className="linkedin-mark">in</span> LinkedIn Profile</p>
              <h3>Kawcik Ganesh</h3>
              <p>Information Technology Student</p>
              <span>Sri Sairam Engineering College</span>
            </div>
          </div>
          <a
            className="linkedin-profile-link"
            href="https://www.linkedin.com/in/kawcik-ganesh-507401329/"
            target="_blank"
            rel="noreferrer"
          >
            View LinkedIn profile
            <ArrowUpRight size={17} />
          </a>
        </article>

        <div className="contact-links">
          {socialLinks.map(({ label, href, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              aria-label={label}
              title={label}
            >
              <SocialIcon label={label} />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </motion.section>

      {/* ───── Footer ───── */}
      <footer className="footer">
        <a className="brand" href="#home">
          KG<span>.</span>
        </a>
        <p>Designed and built by Kawcik Ganesh © 2026</p>
      </footer>
    </main>
    </>
  );
}

export default App;
