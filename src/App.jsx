import { useEffect, useState } from 'react';
import { projects, projectFilters } from './data/projects.js';
import { techIcons } from './data/techIcons.js';

const skills = {
  'Programming & Frontend': ['Python', 'JavaScript', 'HTML5', 'CSS3', 'React', 'Tailwind CSS', 'Responsive design'],
  'Backend Development': ['FastAPI', 'Node.js', 'Express', 'REST APIs', 'CRUD', 'Authentication', 'Flask', 'Django'],
  'Database Management': ['MySQL', 'PostgreSQL', 'SQL', 'SQLAlchemy', 'Supabase', 'Firebase', 'Firestore', 'MongoDB'],
  'Artificial Intelligence & Machine Learning': ['Machine Learning', 'Deep Learning', 'Computer Vision', 'YOLOv8', 'OpenCV', 'Predictive analytics', 'AI API integration'],
  'Developer Tools': ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker', 'Chrome DevTools', 'npm'],
  'Cloud & Deployment': ['Firebase Hosting', 'Supabase'],
  'Data & Design': ['Power BI', 'DAX', 'Data Modeling', 'Figma', 'Canva', 'Photoshop', 'Lightroom', 'Blender'],
  'Core Concepts': ['Full-stack development', 'Database design', 'API integration', 'Debugging', 'Version control'],
};

const navigation = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  
  ['Research', 'research'],
  ['Experience', 'experience'],
  ['Achievements', 'achievements'],
  ['Contact', 'contact'],
];

function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>;
}

function Tags({ items }) {
  return <div className="tags">{items.map((item) => <span key={item}>{item}</span>)}</div>;
}

function SkillBadge({ item }) {
  const icon = techIcons[item];
  const initials = item.split(/[\s&]/)[0].slice(0, 2).toUpperCase();
  return (
    <span className="skill-badge">
      {icon
        ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} /></svg>
        : <span aria-hidden="true">{initials}</span>}
      {item}
    </span>
  );
}

const jobTitles = [
  'Software Developer',
  'Full-Stack Development Enthusiast',
  'AI & ML Enthusiast',
  'Web Developer',
  'Python Developer',
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/SudharshanM2413', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sudharshan-m-76349533b/', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:sudharshanofficial2413@gmail.com', icon: 'mail' },
];

function SocialIcon({ type }) {
  if (type === 'github') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.64-1.24-1.64-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.14 1.71 1.14 1 .7 2.64.5 3.28.38.1-.73.39-1.23.7-1.52-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.43 3.04-1.14 3.04-1.14.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.3-2.61 5.24-5.1 5.52.4.35.74 1.03.74 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>;
  }
  if (type === 'linkedin') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.16 7.7a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2ZM3.35 9.25h3.62v11.4H3.35V9.25Zm5.88 0h3.47v1.56h.05c.48-.9 1.66-1.85 3.42-1.85 3.66 0 4.34 2.4 4.34 5.52v6.17h-3.62v-5.47c0-1.3-.02-2.96-1.8-2.96-1.8 0-2.07 1.4-2.07 2.87v5.56H9.23V9.25Z" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.3 5.1A2.3 2.3 0 0 1 5.6 2.8h12.8a2.3 2.3 0 0 1 2.3 2.3v13.8a2.3 2.3 0 0 1-2.3 2.3H5.6a2.3 2.3 0 0 1-2.3-2.3V5.1Zm2.2.2 6.5 5.1 6.5-5.1H5.5Zm13 2.1-5.8 4.5a1.1 1.1 0 0 1-1.4 0L5.5 7.4v11.5h13V7.4Z" /></svg>;
}

function App() {
  const [filter, setFilter] = useState('All Projects');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [titleIndex, setTitleIndex] = useState(0);
  const [contactStatus, setContactStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme-v2') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme-v2', theme);
    } catch {
      // Theme selection still works when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (entry.target.id) setActiveSection(entry.target.id);
        entry.target.classList.add('is-visible');
        if (entry.target.classList.contains('reveal-on-scroll')) {
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '-18% 0px -62% 0px' });
    document.querySelectorAll('main section[id], .reveal-on-scroll').forEach((element) => {
      if (element.matches('.reveal-on-scroll')) element.classList.add('has-motion');
      if (element.matches('main section[id]:not(.hero)')) element.classList.add('section-reveal');
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleHashNavigation() {
      if (!window.location.hash) return;
      const id = window.location.hash.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      setActiveSection(id);
      window.requestAnimationFrame(() => {
        smoothScrollToSection(target);
      });
    }

    handleHashNavigation();
    window.addEventListener('hashchange', handleHashNavigation);
    return () => window.removeEventListener('hashchange', handleHashNavigation);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;
    const interval = window.setInterval(() => {
      setTitleIndex((index) => (index + 1) % jobTitles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  const visibleProjects = filter === 'All Projects'
    ? projects
    : projects.filter((project) => project.filters.includes(filter));

  async function submitContact(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    form.append('access_key', 'a33a919a-83c5-4c63-87e7-8b7b3e90675c');
    form.append('subject', `Portfolio enquiry: ${String(form.get('subject') || 'New message')}`);
    form.append('from_name', 'Sudharshan Portfolio');
    form.append('replyto', String(form.get('email') || ''));

    setSubmitting(true);
    setContactStatus('Sending your message...');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: form,
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send the message.');
      }

      formElement.reset();
      setContactStatus('Message sent successfully. Thank you!');
    } catch (error) {
      setContactStatus(error.message || 'Could not send the message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  function scrollToSection(event, id) {
    event.preventDefault();
    setActiveSection(id);
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    window.history.pushState(null, '', `#${id}`);
    smoothScrollToSection(target);
  }

  function smoothScrollToSection(target) {
    window.clearInterval(smoothScrollToSection.timer);
    document.documentElement.classList.add('is-programmatic-scrolling');

    const header = document.querySelector('.site-header');
    const offset = (header?.offsetHeight || 78) + 18;
    const start = window.scrollY;
    const destination = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
    const distance = destination - start;
    const duration = Math.min(1400, Math.max(800, Math.abs(distance) * 0.5));
    const startedAt = performance.now();

    smoothScrollToSection.timer = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      window.scrollTo({ top: start + distance * eased, left: 0, behavior: 'auto' });
      if (progress >= 1) {
        window.clearInterval(smoothScrollToSection.timer);
        document.documentElement.classList.remove('is-programmatic-scrolling');
      }
    }, 16);
  }

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Sudharshan M',
    url: 'https://sudharshan-2413.web.app/',
    email: 'mailto:sudharshanofficial2413@gmail.com',
    jobTitle: 'Software Developer',
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'Dhanalakshmi Srinivasan College of Engineering and Technology',
    },
    sameAs: [
      'https://github.com/SudharshanM2413',
      'https://www.linkedin.com/in/sudharshan-m-76349533b/',
    ],
  };

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="nav wrap" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Sudharshan M home" onClick={(event) => scrollToSection(event, 'home')}>Sudharshan<span>.</span></a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="nav-links" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button>
          <div className={`nav-links${menuOpen ? ' is-open' : ''}`} id="nav-links">
            {navigation.map(([label, id]) => <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} onClick={(event) => scrollToSection(event, id)}>{label}</a>)}
          </div>
          <a className="nav-resume" href="/SudharshanM24_Resume.pdf" download="SudharshanM24_Resume.pdf">Resume <span aria-hidden="true">↓</span></a>
          <button className="theme-toggle" type="button" aria-label="Switch color theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☼' : '☾'}</button>
        </nav>
      </header>

      <main id="main">
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <Eyebrow><span className="status-dot" /> HELLO, I'M</Eyebrow>
            <h1>Sudharshan M<span className="accent">.</span></h1>
            <p className="hero-role">I’m a <span key={titleIndex} className="role-text">{jobTitles[titleIndex]}</span></p>
            <p className="hero-intro">A final-year Artificial Intelligence &amp; Data Science student building modern web applications and exploring intelligent systems that solve practical problems.</p>
            <div className="actions">
              <a className="button button-primary" href="#projects" onClick={(event) => scrollToSection(event, 'projects')}>Explore My Work <span aria-hidden="true">↗</span></a>
              <a className="button button-outline" href="#contact" onClick={(event) => scrollToSection(event, 'contact')}>Let’s Talk</a>
              <a className="button button-outline" href="/SudharshanM24_Resume.pdf" download="SudharshanM24_Resume.pdf">Download Resume <span aria-hidden="true">↓</span></a>
            </div>
            <div className="social-links" aria-label="Social profiles">
              {socialLinks.map((link) => <a key={link.label} href={link.href} aria-label={link.label} title={link.label} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noreferrer' : undefined}><SocialIcon type={link.icon} /></a>)}
              <a className="hero-email" href="mailto:sudharshanofficial2413@gmail.com">sudharshanofficial2413@gmail.com</a>
            </div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-frame">
              <img src="/profile.jpg" alt="Portrait of Sudharshan M" fetchPriority="high" />
            </div>
          </div>
        </section>

        <div className="wrap">
          <div className="stats-strip">
            <div><strong>Web <span>+</span> AI</strong><small>Development domains</small></div>
            <div><strong>2027</strong><small>Expected graduation</small></div>
            <div><strong>5<span>+</span></strong><small>Web projects built</small></div>
            <div><strong>01</strong><small>Final-year research project</small></div>
          </div>
        </div>

        <section id="about" className="section wrap">
          <Eyebrow>01 / ABOUT</Eyebrow>
          <div className="section-heading"><h2>Curiosity meets code.</h2></div>
          <div className="about-grid reveal-on-scroll">
            <p>I am Sudharshan M, a final-year B.Tech Artificial Intelligence and Data Science student at Dhanalakshmi Srinivasan College of Engineering and Technology. I have worked on institutional websites, client projects and computer vision prototypes, with an interest in building practical, user-friendly software.</p>
            <p>I'm currently expanding my knowledge in full-stack development, backend engineering and AI integration.</p>
            <div className="interest-list"><span>Artificial Intelligence</span><span>Web Development</span><span>Data Science</span><span>Full-stack Engineering</span></div>
          </div>
        </section>

        <section id="skills" className="section wrap">
          <Eyebrow>02 / TOOLKIT</Eyebrow>
          <div className="section-heading"><h2>Technologies I work with.</h2></div>
          <div className="skills-grid">
            {Object.entries(skills).map(([title, items], index) => (
              <article className="surface-card skill-card reveal-on-scroll" key={title}>
                <span className="skill-icon" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <div className="skill-items">{items.map((item) => <SkillBadge item={item} key={item} />)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section wrap">
          <Eyebrow>03 / PROJECTS</Eyebrow>
          <div className="section-heading"><h2>Ideas into reality.</h2></div>
          <div className="filters" aria-label="Filter projects">
            {projectFilters.map((category) => <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
          </div>
          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <article className="project-card reveal-on-scroll" key={project.slug}>
                <a className="project-img" href={`/project.html?project=${project.slug}`} aria-label={`View ${project.name} project details`}>
                  {project.preview
                    ? <img src={project.preview} alt={`${project.name} website screenshot`} loading="lazy" width="800" height="425" />
                    : <span className="project-placeholder"><strong>{project.mark}</strong><small>PROJECT PREVIEW</small></span>}
                </a>
                <div className="project-content">
                  <p className="project-status"><span />{project.category} <span className="status-separator">·</span> {project.status}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <Tags items={project.tech} />
                  <div className="project-actions">
                    <a className="text-button" href={`/project.html?project=${project.slug}`}>View Details <span>↗</span></a>
                    {project.live && <a className="text-button" href={project.live} target="_blank" rel="noreferrer">Live Demo <span>↗</span></a>}
                    {project.repo && <a className="text-button" href={project.repo} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="research" className="section wrap">
          <Eyebrow>04 / RESEARCH</Eyebrow>
          <article className="research-card reveal-on-scroll">
            <div className="research-copy">
              <span className="research-label"><span /> FINAL-YEAR PROJECT · IN DEVELOPMENT</span>
              <h2>AI-Powered Conversational Inventory Management and Predictive Analytics System</h2>
              <p>This proposed system explores converting multilingual voice and text instructions into structured inventory records. Planned capabilities include entity extraction, demand forecasting and reorder-point calculations; these are research objectives, not completed features.</p>
              <h3>Project objectives</h3>
              <ul className="research-objectives"><li>Interpret voice or text inventory instructions.</li><li>Extract structured inventory entities from natural language.</li><li>Explore demand forecasting and reorder-point alerts.</li></ul>
              <Tags items={['Python', 'NLP', 'NER', 'Predictive analytics']} />
            </div>
            <div className="architecture-wrap">
              <p className="architecture-label">PROPOSED SYSTEM FLOW</p>
              <ol className="pipeline">
                {['Voice or text input', 'Speech recognition', 'Natural language processing', 'Named entity recognition', 'Inventory database', 'Predictive analytics', 'Dashboard & alerts'].map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}</li>)}
              </ol>
            </div>
          </article>
        </section>

        <section id="experience" className="section wrap">
          <Eyebrow>05 / EXPERIENCE &amp; EDUCATION</Eyebrow>
          <div className="section-heading"><h2>Learning by building.</h2></div>
          <div className="timeline-grid">
            <div className="timeline-column">
              <h3 className="timeline-heading">Education</h3>
              <article className="timeline-item reveal-on-scroll"><span className="timeline-date">2023 — 2027 · EXPECTED</span><h4>B.Tech — Artificial Intelligence and Data Science</h4><p>Dhanalakshmi Srinivasan College of Engineering and Technology · Anna University · CGPA: 7.55</p></article>
              <article className="timeline-item reveal-on-scroll"><span className="timeline-date">2022 — 2023</span><h4>Higher Secondary Certificate — Computer Science</h4><p>Cheran Matric Higher Secondary School · Percentage: 85.67%</p></article>
            </div>
            <div className="timeline-column">
              <h3 className="timeline-heading">Experience</h3>
              <article className="timeline-item reveal-on-scroll"><span className="timeline-date">30 JUNE — 30 JULY 2025</span><h4>Data Science &amp; Machine Learning Intern</h4><p>VEI Technologies · Completed a 30-day internship covering data science and machine learning concepts and assigned industry tasks.</p></article>
              <article className="timeline-item reveal-on-scroll"><span className="timeline-date">INSTITUTIONAL EXPERIENCE</span><h4>College Media &amp; Website Team</h4><p>DSCET · Contributes to institutional website development, responsive interfaces, digital content and deployment.</p></article>
            </div>
          </div>
        </section>

        <section id="achievements" className="section wrap">
          <Eyebrow>06 / ACHIEVEMENTS</Eyebrow>
          <div className="section-heading"><h2>Progress, made tangible.</h2></div>
          <div className="achievements-grid">
            <article className="achievement-card reveal-on-scroll"><span className="achievement-mark">01</span><div><h3>Institutional websites</h3><p>Developed websites for academic institutions and student-facing platforms.</p></div></article>
            <article className="achievement-card reveal-on-scroll"><span className="achievement-mark">02</span><div><h3>Computer vision model</h3><p>Trained a custom YOLOv8 model for a road damage detection prototype.</p></div></article>
            <article className="achievement-card reveal-on-scroll"><span className="achievement-mark">03</span><div><h3>Local AI assistant</h3><p>Built a prototype assistant using local language models and application discovery.</p></div></article>
            <article className="achievement-card reveal-on-scroll"><span className="achievement-mark">04</span><div><h3>Certifications &amp; workshops</h3><p>Completed NPTEL AI in Marketing, LinkedIn Docker and Power BI courses, plus full-stack and web design workshops.</p></div></article>
          </div>
          <div className="services-panel"><div><span className="card-kicker">WHAT I CAN HELP WITH</span><h3>Services</h3></div><Tags items={['Responsive website development', 'Web portals and dashboards', 'Website redesign and deployment', 'AI and computer vision prototypes']} /></div>
        </section>

        <section id="contact" className="section wrap">
          <Eyebrow>07 / CONTACT</Eyebrow>
          <div className="section-heading"><h2>Let's build something.</h2></div>
          <div className="contact-grid">
            <div className="contact-copy">
              <p className="contact-intro">Open to graduate developer roles, internships and project collaborations.</p>
              <a className="contact-email" href="mailto:sudharshanofficial2413@gmail.com">sudharshanofficial2413@gmail.com <span>↗</span></a>
              <p className="contact-location">Tamil Nadu, India <span>·</span> Tamil &amp; English</p>
              <div className="contact-socials">
                {socialLinks.slice(0, 2).map((link) => <a key={link.label} href={link.href} aria-label={link.label} target="_blank" rel="noreferrer"><SocialIcon type={link.icon} />{link.label}</a>)}
              </div>
            </div>
            <form className="surface-card contact-form" onSubmit={submitContact} onChange={() => contactStatus && setContactStatus('')}>
              <input type="checkbox" name="botcheck" value="" tabIndex="-1" autoComplete="off" aria-hidden="true" hidden />
              <label>Name<input name="name" required autoComplete="name" /></label>
              <label>Email<input name="email" type="email" required autoComplete="email" /></label>
              <label>Subject<input name="subject" required /></label>
              <label>Message<textarea name="message" rows="4" required /></label>
              <button className="button button-primary" type="submit" disabled={submitting}>{submitting ? 'Sending...' : 'Send Message'} <span>↗</span></button>
              <p className="form-note" role="status">{contactStatus || 'Your message is sent securely through the contact form.'}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer wrap"><a className="brand footer-brand" href="#home" onClick={(event) => scrollToSection(event, 'home')}>Sudharshan<span>.</span></a><span>© 2026 Sudharshan M</span><a href="#home" onClick={(event) => scrollToSection(event, 'home')}>Back to top ↑</a></footer>
    </>
  );
}

export default App;
