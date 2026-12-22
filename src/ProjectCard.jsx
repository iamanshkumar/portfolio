import React from "react";

const ProjectCard = ({
  index,
  title,
  tech = [],
  description,
  screenshot,
  liveUrl,
  sourceUrl,
}) => {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className="project-card">
      <div className="project-card-head">
        <span className="card-num" aria-hidden="true">
          {num}
        </span>
        <h3>{title}</h3>
      </div>

      <div className="project-media">
        {screenshot ? (
          <img
            className="project-screenshot"
            src={screenshot}
            alt={`${title} screenshot`}
            loading="lazy"
          />
        ) : (
          <div className="project-screenshot-placeholder" aria-hidden="true">
            <span>{title}</span>
          </div>
        )}
      </div>

      <div className="project-body">
        {tech.length > 0 && (
          <ul className="project-tech" aria-label={`${title} technologies`}>
            {tech.map((item) => (
              <li key={item} className="tech-tag">
                {item}
              </li>
            ))}
          </ul>
        )}

        <p className="project-desc">{description}</p>

        <div className="project-links">
          {liveUrl && (
            <a
              className="btn-link btn-link--accent"
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/website.png" alt="" aria-hidden="true" />
              <span>Website</span>
            </a>
          )}

          {sourceUrl && (
            <a
              className="btn-link"
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/github.png" alt="" aria-hidden="true" />
              <span>Source</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
