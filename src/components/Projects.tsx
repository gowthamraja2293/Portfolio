import { useState } from "react";
import { campaignProjects } from "../data/portfolio";

const filterCategories = [
  "All Campaigns",
  "SaaS & AI Content",
  "Performance & Growth",
  "Video & Brand Identity",
  "E-Commerce Growth",
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All Campaigns");

  const filtered = campaignProjects.filter((item) => {
    if (activeFilter === "All Campaigns") return true;
    return item.category === activeFilter;
  });

  return (
    <section className="projects" id="projects">
      <h2 className="section-title" data-reveal="up">
        Featured <span className="gradient-text">Campaigns</span>
      </h2>
      <p className="section-subtitle" data-reveal="up">
        Selected brand promotions, SaaS animation workflows, video productions, and marketplace growth initiatives.
      </p>

      <div className="projects-filter-bar" role="tablist" aria-label="Filter campaigns" data-reveal="up">
        {filterCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`project-filter-btn${activeFilter === cat ? " active" : ""}`}
            onClick={() => setActiveFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="projects-container" data-reveal="up">
        {filtered.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-meta-bar">
              <span className="project-category-badge">{project.category}</span>
              <span className="project-status-badge">
                <span className="status-dot" />
                {project.status}
              </span>
            </div>

            <div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-tagline">{project.tagline}</p>
            </div>

            <div className="project-desc-group">
              {project.description.map((desc, idx) => (
                <div key={idx} className="project-desc-item">
                  <span className="project-desc-bullet">›</span>
                  <p>{desc}</p>
                </div>
              ))}
            </div>

            <div>
              <div className="project-tech-label">Tools &amp; Channels</div>
              <div className="project-technologies">
                {project.tools.map((tool) => (
                  <span key={tool} className="project-tech-pill">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
