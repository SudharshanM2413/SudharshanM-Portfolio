import { useEffect } from 'react';
import { projects } from './data/projects.js';

const researchFlow = [
  'Voice or text input',
  'Speech recognition',
  'Natural language processing',
  'Named entity recognition',
  'Inventory database',
  'Predictive analytics',
  'Dashboard and alerts',
];

function Tags({ items }) {
  return <div className="tags">{items.map((item) => <span key={item}>{item}</span>)}</div>;
}

export default function ProjectDetail() {
  const slug = new URLSearchParams(window.location.search).get('project');
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    const title = project ? `${project.name} | Sudharshan M` : 'Project not found | Sudharshan M';
    document.title = title;
    const description = project?.description || 'Explore software and AI projects by Sudharshan M.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', window.location.href);
    const image = project?.preview ? new URL(project.preview, window.location.origin).href : 'https://sudharshan-2413.web.app/profile.jpg';
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', image);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', image);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', window.location.href);
  }, [project]);

  if (!project) {
    return (
      <main className="detail-page">
        <p className="eyebrow">PROJECT NOT FOUND</p>
        <h1>This project isn’t available.</h1>
        <a className="button button-primary" href="/#projects">Back to Projects</a>
      </main>
    );
  }

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.description,
    creator: { '@type': 'Person', name: 'Sudharshan M' },
    url: window.location.href,
    ...(project.live ? { sameAs: project.live } : {}),
  };

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(projectSchema)}</script>
      <header className="site-header">
        <nav className="nav wrap" aria-label="Project navigation">
          <a className="brand" href="/">Sudharshan<span>.</span></a>
          <a className="nav-return" href="/#projects">← All Projects</a>
          <a className="nav-resume" href="/SudharshanM24_Resume.pdf" download="SudharshanM24_Resume.pdf">Resume <span aria-hidden="true">↓</span></a>
        </nav>
      </header>
      <main className="detail-page">
        <div className="detail-breadcrumb"><a href="/">Home</a><span>/</span><a href="/#projects">Projects</a><span>/</span><span>{project.name}</span></div>
        <section className="detail-heading">
          <p className="eyebrow">{project.category} <span>·</span> {project.status}</p>
          <h1>{project.name}</h1>
          <p>{project.description}</p>
          <div className="actions">
            {project.live && <a className="button button-primary" href={project.live} target="_blank" rel="noreferrer">Live Demo <span>↗</span></a>}
            {project.repo && <a className="button button-outline" href={project.repo} target="_blank" rel="noreferrer">GitHub Repository <span>↗</span></a>}
            <a className="button button-outline" href="/#projects">Back to Projects</a>
          </div>
        </section>

        <div className="detail-preview">
          {project.preview
            ? <img src={project.preview} alt={`${project.name} project screenshot`} width="800" height="425" fetchPriority="high" />
            : <div className="project-placeholder"><strong>{project.mark}</strong><small>NO PROJECT SCREENSHOT AVAILABLE</small></div>}
        </div>

        <div className="detail-content-grid">
          <section className="detail-content">
            <p className="eyebrow">PROJECT OVERVIEW</p>
            <h2>Overview</h2>
            <p>{project.description}</p>
            <h2>Scope</h2>
            <p>{project.scope}</p>
            {project.slug === 'inventory-management-ai' && <>
              <h2>Proposed architecture</h2>
              <p>This workflow is part of the project proposal and does not imply these features are complete.</p>
              <ol className="detail-flow">{researchFlow.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
            </>}
          </section>
          <aside className="detail-sidebar">
            <div className="detail-fact"><span>STATUS</span><strong>{project.status}</strong></div>
            <div className="detail-fact"><span>CATEGORY</span><strong>{project.category}</strong></div>
            <div className="detail-fact"><span>TECHNOLOGIES</span><Tags items={project.tech} /></div>
          </aside>
        </div>
      </main>
      <footer className="site-footer wrap"><a className="brand footer-brand" href="/">Sudharshan<span>.</span></a><span>© 2026 Sudharshan M</span><a href="/#projects">Back to Projects ↑</a></footer>
    </>
  );
}
