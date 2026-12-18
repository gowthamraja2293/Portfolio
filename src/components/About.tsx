import { profile } from "../data/portfolio";
import aboutImage from "../../assets/about.png";

const stats = [
  { value: "6+", label: "Core Marketing Pillars" },
  { value: "3", label: "Active & Past Roles" },
  { value: "100%", label: "Data & Creative Focus" },
];

function About() {
  return (
    <section className="about" id="about">
      <h2 className="section-title" data-reveal="up">
        About <span className="gradient-text">Me</span>
      </h2>

      <div className="about-role-badge" data-reveal="up">{profile.role}</div>

      <div className="about-content">
        <div data-reveal="left">
          <div className="about-card">
            <p className="about-intro">{profile.about.intro}</p>

            <ul className="about-highlights">
              {profile.about.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="about-outro">{profile.about.outro}</p>
          </div>

          <div className="about-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="about-stat-card">
                <span className="about-stat-value">{stat.value}</span>
                <span className="about-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-image" data-reveal="right">
          <img src={aboutImage} alt="Gowtham — Digital Marketing Specialist" />
        </div>
      </div>
    </section>
  );
}

export default About;
