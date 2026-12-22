import React, { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import { PROFILE, SKILL_GROUPS, PROJECTS, SOCIALS } from "./data";

const SECTIONS = [
  { id: "top", crumb: "# ANSH.md", num: "H", label: "ANSH.md", color: "#0b41c2" },
  { id: "about", crumb: "## about", num: "01", label: "about & education", color: "#5d9dc5" },
  { id: "skills", crumb: "## skills", num: "02", label: "technical stack", color: "#1c3d24" },
  { id: "projects", crumb: "## projects", num: "03", label: "selected work", color: "#c7963c" },
  { id: "socials", crumb: "## socials", num: "04", label: "get in touch", color: "#121630" },
];

const App = () => {
  const [activeCrumb, setActiveCrumb] = useState("# ANSH.md");
  const [indexOpen, setIndexOpen] = useState(false);
  const [mdOpen, setMdOpen] = useState(false);

  useEffect(() => {
    const targets = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const match = SECTIONS.find((s) => s.id === visible.target.id);
          if (match) setActiveCrumb(match.crumb);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.4] }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIndexOpen(false);
        setMdOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const jumpTo = (id) => {
    setIndexOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const markdownSource = `# ${PROFILE.name}
> ${PROFILE.headline}

${PROFILE.bio}

## Education
- ${PROFILE.education}

## Technical Skills
${SKILL_GROUPS.map((g) => `- **${g.category}:** ${g.items.join(", ")}`).join("\n")}

## Projects
${PROJECTS.map(
  (p) =>
    `### ${p.title} (${p.tech.join(", ")})\n${p.description}\n- Source: ${p.sourceUrl}${
      p.liveUrl ? `\n- Live: ${p.liveUrl}` : ""
    }`
).join("\n\n")}

## Socials
${SOCIALS.map((s) => `- ${s.label}: ${s.url}`).join("\n")}`;

  return (
    <div className="site">
      <div className="grain" aria-hidden="true" />

      <header className="hud">
        <div className="hud-left">
          <a href="#top" className="hud-brand">
            <span className="hud-brand-main">ANSH</span>
            <span className="hud-dot" aria-hidden="true" />
            <span className="hud-brand-ext">md</span>
          </a>
          {activeCrumb !== "# ANSH.md" && (
            <span className="hud-crumb" aria-live="polite">
              {activeCrumb}
            </span>
          )}
        </div>

        <nav className="hud-right" aria-label="Primary controls">
          <button
            type="button"
            className="pill pill--ghost"
            onClick={() => setMdOpen(true)}
          >
            read .md
          </button>
          <button
            type="button"
            className={`pill pill--pink ${indexOpen ? "is-open" : ""}`}
            aria-expanded={indexOpen}
            onClick={() => setIndexOpen((prev) => !prev)}
          >
            <span>index</span>
            <span className="pill-icon" aria-hidden="true">
              {indexOpen ? "×" : "="}
            </span>
          </button>
        </nav>
      </header>

      {/* Hero Room (Cobalt Blue) */}
      <section id="top" className="room room--hero">
        <div className="room-inner hero-inner">
          <div className="hero-top">
            <div className="hero-title-wrap">
              <p className="hero-kicker">
                <span className="md-token">&gt;</span> {PROFILE.greeting}
              </p>
              <h1 className="hero-lockup">
                <span className="hero-name">ANSH</span>
                <span className="hero-dot" aria-hidden="true" />
                <span className="hero-ext">md</span>
              </h1>
              <p className="hero-headline">
                <span className="md-token">&gt;</span> {PROFILE.headline}
              </p>
            </div>

            <div className="hero-portrait-card">
              <img className="pfp" src={PROFILE.avatar} alt={PROFILE.name} />
              <span className="portrait-caption">Ansh Kumar</span>
            </div>
          </div>

          <div className="hero-meta">
            <span>ANSH KUMAR</span>
            <a href="#about" className="scroll-cue">
              scroll <span aria-hidden="true">↓</span>
            </a>
            <span>B.TECH CS &amp; DS · 2027</span>
          </div>
        </div>
      </section>

      <main>
        {/* About & Education Room (Warm Paper) */}
        <section id="about" className="room room--paper" aria-labelledby="about-heading">
          <div className="room-inner">
            <h2 id="about-heading" className="room-heading">
              <span className="md-token">##</span> about
            </h2>

            <p className="editorial-lead">{PROFILE.bio}</p>

            <div className="edu-box">
              <span className="edu-label">EDUCATION</span>
              <p className="edu-text">{PROFILE.education}</p>
            </div>

            <div className="cta-row">
              <a className="pill pill--ink" href={PROFILE.resumeUrl} download>
                download resume.pdf
              </a>
              <button
                type="button"
                className="pill pill--outline"
                onClick={() => setMdOpen(true)}
              >
                view raw .md
              </button>
            </div>
          </div>
        </section>

        {/* Skills Room (Forest Green) */}
        <section id="skills" className="room room--forest" aria-labelledby="skills-heading">
          <div className="room-inner">
            <h2 id="skills-heading" className="room-heading room-heading--light">
              <span className="md-token">##</span> skills
            </h2>

            <div className="skill-groups">
              {SKILL_GROUPS.map((group, idx) => (
                <div key={group.category} className="skill-card">
                  <div className="skill-card-head">
                    <span className="card-num" aria-hidden="true">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3>{group.category}</h3>
                  </div>
                  <ul className="skill-list">
                    {group.items.map((skill) => (
                      <li key={skill} className="skill-pill">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Room (Warm Ochre) */}
        <section id="projects" className="room room--ochre" aria-labelledby="projects-heading">
          <div className="room-inner">
            <h2 id="projects-heading" className="room-heading">
              <span className="md-token">##</span> projects
            </h2>

            <div className="projects-grid">
              {PROJECTS.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  index={idx}
                  title={project.title}
                  tech={project.tech}
                  description={project.description}
                  screenshot={project.screenshot}
                  liveUrl={project.liveUrl}
                  sourceUrl={project.sourceUrl}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Closing / Socials Room (Midnight Navy) */}
      <footer id="socials" className="room room--night" aria-labelledby="socials-heading">
        <div className="room-inner night-inner">
          <h2 id="socials-heading" className="room-heading room-heading--light">
            <span className="md-token">##</span> socials
          </h2>

          <p className="outro-quote">
            Building <em className="serif-em">reliable</em> backends &amp;{" "}
            <em className="serif-em">expressive</em> interfaces.
          </p>

          <ul className="social-list">
            {SOCIALS.map((social) => (
              <li key={social.id}>
                <a
                  className="social-pill"
                  href={social.url}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noopener noreferrer" : undefined}
                  download={social.download || undefined}
                >
                  <img src={social.icon} alt="" aria-hidden="true" />
                  <span>{social.handle}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="outro-lockup" aria-hidden="true">
            <span>ANSH</span>
            <span className="hero-dot" />
            <span className="hero-ext">md</span>
            <span className="caret" />
          </div>
        </div>
      </footer>

      {/* Index Overlay */}
      {indexOpen && (
        <div
          className="index-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Section index"
        >
          <div className="index-grid">
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                className="index-card"
                onClick={() => jumpTo(sec.id)}
              >
                <div
                  className="index-card-swatch"
                  style={{ backgroundColor: sec.color }}
                >
                  <span className="index-card-num">{sec.num}</span>
                </div>
                <span className="index-card-title">{sec.label}</span>
              </button>
            ))}

            <button
              type="button"
              className="index-card"
              onClick={() => {
                setIndexOpen(false);
                setMdOpen(true);
              }}
            >
              <div
                className="index-card-swatch"
                style={{ backgroundColor: "#201e1f" }}
              >
                <span className="index-card-num">#</span>
              </div>
              <span className="index-card-title">read the .md file</span>
            </button>
          </div>
        </div>
      )}

      {/* Raw .md Modal */}
      {mdOpen && (
        <div
          className="md-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="ANSH.md raw file"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMdOpen(false);
          }}
        >
          <div className="md-window">
            <div className="md-window-bar">
              <span className="md-filename">ANSH.md</span>
              <div className="md-actions">
                <a className="md-action-btn" href={PROFILE.resumeUrl} download>
                  download pdf
                </a>
                <button
                  type="button"
                  className="md-action-btn"
                  onClick={() => setMdOpen(false)}
                >
                  close
                </button>
              </div>
            </div>
            <pre className="md-content">{markdownSource}</pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
