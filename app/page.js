'use client';

import { useState } from 'react';

const courses = [
  {
    title: "Security Management and Governance",
    provider: "Accenture",
    category: "GRC & Security Governance",
  },
  {
    title: "ISO 27001",
    provider: "The Art of Service",
    category: "Information Security",
  },
  {
    title: "NIST Cybersecurity Framework (CSF) 2.0",
    provider: "The Art of Service",
    category: "GRC & Risk Management",
  },
  {
    title: "Ethical Hacking",
    provider: "Simplilearn",
    category: "Ethical Hacking",
  },
  {
    title: "Introduction to Penetration Testing",
    provider: "Centri",
    category: "Penetration Testing",
  },
  {
    title: "Penetration Testing",
    provider: "Simplilearn",
    category: "Penetration Testing",
  },
  {
    title: "Security Governance at Scale",
    provider: "FutureLearn / AWS",
    category: "Cloud Security Governance",
  },
];

const projects = [
  {
    number: '01',
    category: 'LOG ANALYSIS',
    title: 'SSH Brute-Force Log Analyzer',
    description:
      'Built and tested a Python log-analysis project using sample Linux authentication logs to identify repeated failed SSH login attempts from the same IP address within a configurable time window. It also detects a successful SSH login following repeated failures and generates a CSV report.',
    tools: ['Python', 'Linux auth.log', 'MITRE ATT&CK T1110'],
    link: 'https://github.com/prachisable/ssh-bruteforce-log-analyzer',
  },
  {
    number: '02',
    category: 'NETWORK INVESTIGATION',
    title: 'Email and PCAP Investigation',
    description:
      'Analysed a training PCAP in Wireshark and examined SMTP communication, email metadata, MIME content, message subject and attachment indicators. Findings are documented without treating the sample test message as confirmed phishing.',
    tools: ['Wireshark', 'PCAP', 'SMTP', 'MIME'],
    link: 'https://github.com/prachisable/email-pcap-investigation-wireshark',
  },
  {
    number: '03',
    category: 'WINDOWS SECURITY',
    title: 'Windows Security Baseline Audit',
    description:
      'Created and ran a read-only PowerShell audit to review Windows Firewall profiles, Microsoft Defender status, Windows Update service, UAC configuration, Remote Desktop setting and Guest account status. Generated a CSV report with PASS / WARNING / ERROR results.',
    tools: ['PowerShell', 'Windows Security', 'CSV Reporting'],
    link: 'https://github.com/prachisable/windows-security-baseline-audit',
  },
];

const skillGroups = [
  {
    number: '01',
    title: 'SOC & Cybersecurity',
    items: [
      'SOC fundamentals',
      'Security monitoring',
      'SIEM concepts',
      'Log analysis',
      'Incident response fundamentals',
      'Phishing awareness',
      'MITRE ATT&CK fundamentals',
      'Vulnerability assessment',
    ],
  },
  {
    number: '02',
    title: 'Networking & Operating Systems',
    items: [
      'TCP/IP',
      'DNS',
      'HTTP / HTTPS',
      'Firewalls',
      'Linux fundamentals',
      'Windows security logs',
      'SMTP',
    ],
  },
  {
    number: '03',
    title: 'Security Tools & Scripting',
    items: [
      'Wireshark',
      'PowerShell',
      'Python (basic)',
      'Splunk (fundamentals)',
      'Git',
      'GitHub',
    ],
  },
  {
    number: '04',
    title: 'Development & Compliance',
    items: [
      'Java',
      'JavaScript',
      'React.js',
      'Next.js',
      'Laravel',
      'HTML & CSS',
      'Tailwind CSS',
      'SQL / MySQL',
      'Project compliance management',
    ],
  },
];

const experience = [
  {
    period: 'DEC 2025 — PRESENT',
    role: 'Associate',
    company: 'Wipro Limited',
    detail: 'Working in project compliance management.',
  },
  {
    period: 'JUN 2024 — SEP 2025',
    role: 'Software Engineer',
    company: 'Sai Ashirwad Informatia',
    detail:
      'Built 10+ responsive web applications using React.js, Next.js, Tailwind CSS and Laravel.',
  },
  {
    period: 'JUN 2023 — MAY 2024',
    role: 'Computer Science Lab Instructor',
    company: 'PACE Junior Science College',
    detail:
      'Supported computer science laboratory sessions and student learning.',
  },
  {
    period: 'JAN 2020 — FEB 2020',
    role: 'Web Development Intern',
    company: '3 Star IT Solution, Satara',
    detail: 'Designed website front pages using HTML and CSS.',
  },
];

const academicProjects = [
  {
    title: 'Secured Self-Distributive System Using Cloud Computing',
    detail:
      'Academic project using Java, NetBeans and MySQL, focused on secure data access and privacy-preserving access-control concepts.',
  },
  {
    title: 'Text Summarization Using NLP Technology',
    detail:
      'Academic project using Python, Flask, HTML and CSS, focused on extractive single-document text summarization.',
  },
];


const navigation = [
  ['home', 'Home'],
  ['profile', 'Profile'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['courses', 'Courses'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('ALL');

  const visibleProjects =
    filter === 'ALL'
      ? projects
      : projects.filter((project) => project.category === filter);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          PS<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>

        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          {navigation.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>

        <a className="topbar-cta" href="mailto:sabaleprachi16@gmail.com">
          CONTACT <span>↗</span>
        </a>
      </header>

      <section className="hero page-shell" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="live-dot" />
            CYBERSECURITY / PROFESSIONAL PORTFOLIO
          </div>
          <p className="hero-kicker">
            PRACTICAL LEARNING. SECURITY-FOCUSED THINKING.
          </p>
          <h1>
            Prachi
            <br />
            <span>Sable.</span>
          </h1>
          <div className="hero-role">
            <span className="role-index">01</span>
            <div>
              <strong>SOC ANALYST (L1)</strong>
              <p>Cybersecurity · Security Compliance</p>
            </div>
          </div>
          <p className="hero-summary">
            Computer Science Engineering graduate targeting an entry-level L1
            SOC Analyst / Cybersecurity Analyst role. Currently working as an
            Associate in project compliance management at Wipro.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              EXPLORE SECURITY PROJECTS <span>↗</span>
            </a>
            <a className="button-secondary" href="#profile">
              ABOUT ME <span>↓</span>
            </a>
          </div>
          <div className="hero-meta">
            <span>MAHARASHTRA, INDIA</span>
            <span>PYTHON / WIRESHARK / POWERSHELL</span>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Portfolio overview">
          <div className="panel-topline">
            <span>PROFILE SNAPSHOT</span>
            <span className="panel-status">● ACTIVE</span>
          </div>
          <div className="monogram">
            PS<span>.</span>
          </div>
          <p className="panel-name">PRACHI SABLE</p>
          <p className="panel-role">SOC ANALYST (L1) · CYBERSECURITY</p>
          <div className="panel-rule" />
          <div className="panel-row">
            <span>FOCUS</span>
            <strong>Security Operations</strong>
          </div>
          <div className="panel-row">
            <span>HANDS-ON PROJECTS</span>
            <strong>03</strong>
          </div>
          <div className="panel-row">
            <span>EDUCATION</span>
            <strong>B.Tech · CSE</strong>
          </div>
          <div className="panel-footer">
            <span>LOG ANALYSIS</span>
            <span>NETWORK TRAFFIC</span>
            <span>WINDOWS AUDIT</span>
          </div>
        </aside>

        <div className="hero-bottomline">
          <span>PORTFOLIO / 2026</span>
          <a href="#profile">SCROLL TO EXPLORE ↓</a>
        </div>
      </section>

      <section className="profile-section section page-shell" id="profile">
        <div className="section-label">
          <span>01 / PROFILE</span>
          <i />
          <span>BACKGROUND & DIRECTION</span>
        </div>
        <div className="profile-layout">
          <div>
            <p className="overline">ABOUT ME</p>
            <h2>
              Building a foundation
              <br />
              in <span>cybersecurity.</span>
            </h2>
          </div>
          <div className="profile-copy">
            <p className="profile-lead">
              I am a Computer Science Engineering graduate targeting an
              entry-level L1 SOC Analyst / Cybersecurity Analyst role.
            </p>
            <p>
              I currently work at Wipro as an Associate in project compliance
              management. My previous experience includes software development
              and computer science instruction.
            </p>
            <p>
              My hands-on practice includes Python-based SSH brute-force log
              analysis, Wireshark-based SMTP / PCAP investigation and
              PowerShell-based Windows security baseline auditing.
            </p>
            <div className="profile-tags">
              <span>LOG ANALYSIS</span>
              <span>NETWORK INVESTIGATION</span>
              <span>SECURITY AUDITING</span>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section section page-shell" id="skills">
        <div className="section-label">
          <span>02 / SKILLS</span>
          <i />
          <span>CORE KNOWLEDGE & TOOLS</span>
        </div>
        <div className="section-intro">
          <h2>
            Technical <span>toolkit.</span>
          </h2>
          <p>Skills and knowledge areas listed in my professional profile.</p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.number}>
              <div className="skill-card-head">
                <span>{group.number}</span>
                <span className="skill-symbol">+</span>
              </div>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    <span className="skill-bullet" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-section section page-shell" id="projects">
        <div className="section-label">
          <span>03 / SELECTED WORK</span>
          <i />
          <span>CYBERSECURITY PROJECTS</span>
        </div>
        <div className="section-intro projects-intro">
          <h2>
            Practice into
            <br />
            <span>projects.</span>
          </h2>
          <p>
            Hands-on work covering authentication-log analysis, network traffic
            investigation and Windows security configuration review.
          </p>
        </div>

        <div className="project-filters" aria-label="Filter projects">
          {[
            'ALL',
            'LOG ANALYSIS',
            'NETWORK INVESTIGATION',
            'WINDOWS SECURITY',
          ].map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? 'filter-active' : ''}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="project-list">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-content">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tools">
                  {project.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>
              <a
                className="project-open"
                href={project.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} on GitHub`}
              >
                <span>VIEW ON GITHUB</span>
                <b>↗</b>
              </a>
            </article>
          ))}
        </div>
        <a
          className="github-link"
          href="https://github.com/prachisable"
          target="_blank"
          rel="noreferrer"
        >
          VIEW GITHUB PROFILE ↗
        </a>
      </section>

<section className="courses-section section page-shell" id="courses">
  <div className="section-label">
    <span>04 / CERTIFICATIONS</span>
    <i />
    <span>PROFESSIONAL LEARNING</span>
  </div>

  <div className="section-intro">
    <h2>
      Knowledge & <span>certifications.</span>
    </h2>
    <p>
      Continuous learning across cybersecurity, ethical hacking,
      penetration testing and security governance.
    </p>
  </div>

  <div className="courses-grid">
    {courses.map((course, index) => (
      <article className="course-card" key={course.title + course.provider}>
        <div className="course-number">
          {String(index + 1).padStart(2, '0')}
        </div>

        <div className="course-content">
          <h3>{course.title}</h3>
          <p className="course-provider">{course.provider}</p>
          <span className="course-category">
            {course.category}
          </span>
          <span className="course-status">
            COMPLETED
          </span>
        </div>
      </article>
    ))}
  </div>
</section>

      <section
        className="experience-section section page-shell"
        id="experience"
      >
        <div className="section-label">
          <span>04 / EXPERIENCE</span>
          <i />
          <span>PROFESSIONAL JOURNEY</span>
        </div>
        <div className="section-intro">
          <h2>
            Experience & <span>work.</span>
          </h2>
          <p>
            Professional experience across project compliance, software
            development, computer science instruction and web development.
          </p>
        </div>
        <div className="experience-list">
          {experience.map((item, index) => (
            <article className="experience-item" key={item.company}>
              <div className="experience-index">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div className="experience-main">
                <p className="experience-period">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="experience-company">{item.company}</p>
                <p className="experience-detail">{item.detail}</p>
              </div>
              {index === 0 && <span className="current-label">CURRENT</span>}
            </article>
          ))}
        </div>
      </section>

      <section className="academic-section section page-shell">
        <div className="section-label">
          <span>05 / ACADEMIC WORK</span>
          <i />
          <span>ACADEMIC PROJECTS</span>
        </div>
        <div className="academic-grid">
          {academicProjects.map((project, index) => (
            <article className="academic-card" key={project.title}>
              <span>ACADEMIC PROJECT / 0{index + 1}</span>
              <h3>{project.title}</h3>
              <p>{project.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="education-section section page-shell" id="education">
        <div className="section-label">
          <span>06 / EDUCATION</span>
          <i />
          <span>ACADEMIC QUALIFICATIONS</span>
        </div>
        <div className="education-grid">
          <article className="education-card">
            <span>2019 — 2022</span>
            <h3>B.Tech</h3>
            <p>Computer Science Engineering</p>
            <strong>DBATU · First Class with Distinction</strong>
          </article>
          <article className="education-card">
            <span>2017 — 2019</span>
            <h3>Diploma</h3>
            <p>Computer Engineering</p>
            <strong>First Class with Distinction</strong>
          </article>
        </div>
      </section>

      <section className="contact-section section page-shell" id="contact">
        <div className="section-label">
          <span>07 / CONTACT</span>
          <i />
          <span>GET IN TOUCH</span>
        </div>
        <p className="overline">CONNECT WITH ME</p>
        <h2>
          Let&apos;s connect
          <br />
          <span>professionally.</span>
        </h2>
        <p className="contact-note">
          For opportunities and professional conversations.
        </p>
        <a className="contact-email" href="mailto:sabaleprachi16@gmail.com">
          sabaleprachi16@gmail.com <span>↗</span>
        </a>
        <div className="contact-links">
          <a
            href="https://www.linkedin.com/in/prachi-sabale-8b07901b9"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN ↗
          </a>
          <a
            href="https://github.com/prachisable"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB ↗
          </a>
          <a href="mailto:sabaleprachi16@gmail.com">EMAIL ↗</a>
        </div>
      </section>

      <footer className="footer page-shell">
        <a className="wordmark" href="#home">
          PS<span>.</span>
        </a>
        <span>PRACHI SABLE · SOC ANALYST (L1) PORTFOLIO</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
