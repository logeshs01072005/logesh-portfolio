import React, { useState } from 'react';
import {
  ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download,
  Code2, BrainCircuit, Database, Layers3, ExternalLink, MapPin,
  GraduationCap, BriefcaseBusiness, Sparkles, ChevronRight
} from 'lucide-react';

const skills = [
  { title: 'Programming', items: ['Python', 'SQL'] , icon: Code2 },
  { title: 'AI & Intelligence', items: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Generative AI', 'LLMs'], icon: BrainCircuit },
  { title: 'Web & Backend', items: ['React', 'FastAPI'], icon: Layers3 },
  { title: 'Data', items: ['Database Management', 'Data Analysis fundamentals'], icon: Database },
];

const certifications = [
  { name: 'Cloud Computing', issuer: 'NPTEL', note: 'Course completed' },
  { name: 'R Programming', issuer: 'IIT Bombay Spoken Tutorial', note: 'Course completed' },
  { name: 'UI Design Collaboration', issuer: 'NPTEL', note: 'Participated' },
  { name: 'AI/ML Workshop', issuer: 'Edu Skills Tech Camp', note: 'Participated' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navItems = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Education', '#education'], ['Contact', '#contact']];

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">LS</span><span>Logesh S<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> OPEN TO LEARNING & OPPORTUNITIES</div>
            <h1>Building ideas<br/>with <span className="accent-text">intelligence.</span></h1>
            <p className="hero-lead">Hi, I'm <strong>Logesh S</strong> — a Computer Science and Engineering graduate interested in AI, Machine Learning and Generative AI.</p>
            <p className="hero-sub">I enjoy learning emerging technologies and turning ideas into practical applications.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-light" href="#contact">Get in touch <Mail size={16}/></a>
            </div>
            <div className="hero-meta"><span><MapPin size={15}/> India</span><span className="meta-divider"/> <span>Computer Science & Engineering</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
            <div className="hero-monogram"><span>LS</span><small>LEARN · BUILD · GROW</small></div>
            <div className="floating-card card-top"><BrainCircuit size={17}/><span>AI & ML</span></div>
            <div className="floating-card card-bottom"><Code2 size={17}/><span>Developer mindset</span></div>
            <div className="visual-caption">Curiosity → Code → Impact</div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span/></a>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="about-grid">
            <div><h2>Curious by nature.<br/><span className="muted-heading">Driven to create.</span></h2></div>
            <div className="about-copy">
              <p className="large-copy">I'm a Computer Science and Engineering graduate building my foundation across software development, AI and intelligent systems.</p>
              <p>Currently, I am an intern at <strong>Infosys</strong>, where I continue to strengthen my technical knowledge and professional skills. I enjoy exploring how AI can solve real-world problems and creating applications that are useful, clear and reliable.</p>
              <div className="about-tags"><span>Continuous learner</span><span>Problem solver</span><span>Technology enthusiast</span></div>
            </div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap section-block">
            <div className="section-kicker">02 / TOOLKIT</div>
            <div className="section-heading-row"><h2>Skills & <span className="muted-heading">interests.</span></h2><p>A growing toolkit for building practical technology solutions.</p></div>
            <div className="skills-grid">
              {skills.map(({title, items, icon: Icon}, i) => <article className="skill-card" key={title}>
                <div className="skill-card-top"><span className="skill-index">0{i+1}</span><Icon size={22} strokeWidth={1.6}/></div>
                <h3>{title}</h3><div className="skill-list">{items.map(item => <span key={item}>{item}</span>)}</div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading-row"><h2>Projects with <span className="muted-heading">purpose.</span></h2><p>Applying engineering and AI concepts to real-world problem spaces.</p></div>
          <article className="project-card">
            <div className="project-visual">
              <div className="project-chip"><Sparkles size={14}/> FEATURED PROJECT</div>
              <div className="route-graphic">
                <div className="route-node node-a"><span/></div><div className="route-line"><i/><i/><i/></div><div className="route-node node-b"><span/></div>
                <div className="route-label label-a">CHENNAI</div><div className="route-label label-b">ROTTERDAM</div>
                <div className="route-center"><BrainCircuit size={28}/><span>AMFO</span></div>
              </div>
              <div className="project-visual-footer">AGENTIC AI · MARITIME LOGISTICS</div>
            </div>
            <div className="project-content">
              <div className="project-number">PROJECT / 001</div>
              <h3>Agentic AI for Maritime Freight Pricing & Route Optimization</h3>
              <p className="project-desc">An AI-powered maritime freight platform designed to support route analysis, pricing calculations and quotation generation through a coordinated agent-based workflow.</p>
              <div className="project-features">
                <div><span className="feature-dot"/> Route Agent — evaluates route information and route scores.</div>
                <div><span className="feature-dot"/> Price Agent — calculates freight costs and pricing components.</div>
                <div><span className="feature-dot"/> Margin Agent — calculates selling price and profit using target margin.</div>
                <div><span className="feature-dot"/> Quotation Service — combines outputs to generate a quotation.</div>
              </div>
              <div className="project-stack">{['Python', 'FastAPI', 'React', 'Multi-agent workflow'].map(x => <span key={x}>{x}</span>)}</div>
              <div className="project-status"><span className="status-dot"/> In development</div>
            </div>
          </article>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap section-block">
            <div className="section-kicker">04 / EXPERIENCE</div>
            <div className="section-heading-row"><h2>Learning through <span className="muted-heading">experience.</span></h2></div>
            <div className="timeline">
              <div className="timeline-mark"><BriefcaseBusiness size={19}/></div>
              <div className="timeline-body"><div className="timeline-top"><div><h3>Intern</h3><p className="timeline-org">Infosys</p></div><span className="timeline-date">November 2026 – Present</span></div><p>Developing technical knowledge, strengthening problem-solving abilities and gaining professional experience in a technology-focused environment.</p><span className="timeline-tag">Internship</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="education">
          <div className="section-kicker">05 / EDUCATION & LEARNING</div>
          <div className="education-grid">
            <div><h2>Foundation for<br/><span className="muted-heading">what's next.</span></h2><div className="education-card"><GraduationCap size={22}/><div><h3>B.E. / B.Tech — Computer Science & Engineering</h3><p>Undergraduate degree</p><span>Computer Science & Engineering</span></div></div></div>
            <div className="cert-column"><h3 className="cert-heading">Certifications & learning</h3>{certifications.map((c, i) => <div className="cert-row" key={c.name}><span className="cert-count">0{i+1}</span><div><strong>{c.name}</strong><p>{c.issuer}</p></div><span className="cert-note">{c.note}</span></div>)}</div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="section-kicker">06 / CONTACT</div>
            <div className="contact-content"><div><h2>Have an idea?<br/><span className="contact-muted">Let's connect.</span></h2><p>I'm always happy to connect with people, learn from new perspectives and explore opportunities in technology.</p></div>
              <div className="contact-links">
                <a href="mailto:your.email@example.com"><Mail size={18}/> your.email@example.com <ArrowUpRight size={16}/></a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn profile <ArrowUpRight size={16}/></a>
                <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={18}/> GitHub profile <ArrowUpRight size={16}/></a>
              </div>
            </div>
            <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">LS</span><span>Logesh S<span className="brand-dot">.</span></span></a><span>Designed & built with curiosity.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;