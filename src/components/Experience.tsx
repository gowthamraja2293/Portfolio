import { useState } from "react";
import { FiBriefcase, FiCalendar, FiMapPin, FiChevronRight } from "react-icons/fi";
import { experiences } from "../data/portfolio";
import experienceImg from "../../assets/experience.png";

function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeExp = experiences[activeIndex];

  return (
    <section className="experience" id="experience">
      <h2 className="section-title" data-reveal="up">
        Professional <span className="gradient-text">Experience</span>
      </h2>
      <p className="section-subtitle" data-reveal="up">
        Select a role to explore my impact across social media strategy, SaaS motion content, brand video editing, and performance marketing.
      </p>

      <div className="exp-split-layout">
        {/* Left Column: Visual Spotlight + Interactive Role Tabs */}
        <div className="exp-left-rail" data-reveal="left">
          <div className="exp-portrait-stage">
            <div className="exp-portrait-arc" aria-hidden="true" />
            <div className="exp-portrait-glow" aria-hidden="true" />
            <img
              src={experienceImg}
              alt="Gowtham — Digital Marketing Specialist"
              className="exp-portrait-img"
            />
            <div className="exp-portrait-caption">
              <span className="exp-caption-badge">💼 Marketing &amp; Creative Journey</span>
              <p>Meta Ads • DaVinci Resolve • GA4 • AI Content</p>
            </div>
          </div>

          <div className="exp-role-tabs" role="tablist" aria-label="Experience roles">
            {experiences.map((exp, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`${exp.role}-${exp.company}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`exp-role-tab${isActive ? " active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <div className="exp-tab-main">
                    <div className="exp-tab-top">
                      <span className="exp-tab-company">{exp.company}</span>
                      {exp.isCurrent && (
                        <span className="exp-tab-live">
                          <span className="pulse-dot" /> Present
                        </span>
                      )}
                    </div>
                    <div className="exp-tab-role">{exp.role}</div>
                    <div className="exp-tab-duration">{exp.duration}</div>
                  </div>
                  <FiChevronRight className="exp-tab-arrow" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Animated Role Detail Stage */}
        <div className="exp-detail-stage" data-reveal="right">
          <div
            key={`${activeExp.role}-${activeExp.company}`}
            className="exp-detail-card"
            role="tabpanel"
          >
            <div className="exp-detail-topbar" />

            <div className="exp-detail-header">
              <div>
                <div className="experience-meta-top">
                  <span className="experience-company-name">
                    <FiBriefcase /> {activeExp.company}
                  </span>

                  {activeExp.location && (
                    <span className="experience-location">
                      <FiMapPin /> {activeExp.location}
                    </span>
                  )}

                  {activeExp.type && (
                    <span className="experience-type-tag">{activeExp.type}</span>
                  )}
                </div>

                <h3 className="exp-detail-title">{activeExp.role}</h3>
              </div>

              <div className="experience-duration-badge">
                <FiCalendar />
                <span>{activeExp.duration}</span>
              </div>
            </div>

            <div className="responsibilities-title">Key Responsibilities &amp; Impact</div>
            <ul className="experience-bullets">
              {activeExp.description.map((point, idx) => (
                <li
                  key={idx}
                  className="exp-bullet-animated"
                  style={{ "--bullet-idx": idx } as React.CSSProperties}
                >
                  <span className="bullet-icon">✦</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="experience-skills-row">
              {activeExp.skills.map((skill) => (
                <span key={skill} className="experience-skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
