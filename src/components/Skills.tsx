import {
  FiShare2,
  FiVideo,
  FiTarget,
  FiCpu,
  FiFilm,
  FiBarChart2,
} from "react-icons/fi";
import { expertisePillars } from "../data/portfolio";
import areaExpertiseImg from "../../assets/area_expecterise.png";

function getCategoryIcon(title: string) {
  switch (title) {
    case "Social Media Management":
      return <FiShare2 size={20} />;
    case "Video Shooting & Video Editing":
      return <FiVideo size={20} />;
    case "Meta Ads Campaigns":
      return <FiTarget size={20} />;
    case "AI-Powered Content Creation":
      return <FiCpu size={20} />;
    case "Video Hosting & Brand Promotion":
      return <FiFilm size={20} />;
    case "Marketing Research & Google Analytics 4":
      return <FiBarChart2 size={20} />;
    default:
      return <FiShare2 size={20} />;
  }
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <div data-reveal="up">
        <h2 className="section-title">
          Area of <span className="gradient-text">Expertise</span>
        </h2>
        <p className="section-subtitle">
          Core digital marketing capabilities spanning social media management, video production, Meta Ads, AI content workflows, and Google Analytics 4.
        </p>
      </div>

      <div className="expertise-bento-grid">
        {expertisePillars.map((category, idx) => (
          <article
            className={`expertise-bento-card${idx === 2 ? " has-sitting-mascot" : ""}`}
            key={category.title}
            data-reveal="up"
            style={{ "--reveal-delay": `${idx * 75}ms` } as React.CSSProperties}
          >
            {idx === 2 && (
              <img
                src={areaExpertiseImg}
                alt="Gowtham sitting on expertise card"
                className="expertise-sitting-mascot"
              />
            )}
            <div className="expertise-card-topline" aria-hidden="true" />

            <div className="expertise-card-top">
              <div className="skill-card-icon">{getCategoryIcon(category.title)}</div>
              <span className="expertise-card-num">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="expertise-card-body">
              <h3>{category.title}</h3>
              {category.description && (
                <p className="expertise-card-desc">{category.description}</p>
              )}
            </div>

            <div className="expertise-chips">
              {category.skills.map((skill) => (
                <span key={skill} className="expertise-chip">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
