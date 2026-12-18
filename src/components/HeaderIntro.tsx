import { useState } from "react";
import headerImg from "../../assets/header.png";
import "./HeaderIntro.css";

interface HeaderIntroProps {
  onExplore: () => void;
}

function HeaderIntro({ onExplore }: HeaderIntroProps) {
  const [isLeaving, setIsLeaving] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 14, y: ny * 8 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const handleExploreClick = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    onExplore();
  };

  return (
    <header
      className={`header-intro${isLeaving ? " header-intro-leaving" : ""}`}
      id="intro"
      aria-label="Portfolio Introduction"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle Electric-Blue Rim Glow & Arc */}
      <div className="header-intro-arc" aria-hidden="true" />
      <div className="header-intro-glow" aria-hidden="true" />

      {/* Giant Faint Background Wordmark */}
      <div className="header-intro-backdrop-word" aria-hidden="true">
        <span>GOWTHAM</span>
      </div>

      {/* Centered Full-Height Portrait */}
      <div
        className="header-intro-portrait-wrap"
        style={{
          transform: `translate3d(calc(-50% + ${parallax.x}px), ${parallax.y}px, 0)`,
        }}
      >
        <img
          src={headerImg}
          alt="Gowtham — Digital Marketing Specialist"
          className="header-intro-portrait"
        />
      </div>

      {/* Centered Bold Editorial Greeting Overlay */}
      <div className="header-intro-overlay-text">
        <h1 className="header-intro-headline">
          <span>Hello,</span>
          <span>
            I&apos;m <strong className="header-intro-highlight">Gowtham</strong>
          </span>
        </h1>
        <p className="header-intro-role">Digital Marketing Specialist</p>
      </div>

      {/* Minimalist Mouse / Explore Trigger at Bottom Center */}
      <button
        type="button"
        className="header-intro-mouse-btn"
        onClick={handleExploreClick}
        aria-label="Explore portfolio"
        title="Explore Portfolio"
      >
        <span className="header-intro-mouse-icon" aria-hidden="true">
          <span className="header-intro-mouse-wheel" />
        </span>
        <span className="header-intro-mouse-label">Explore</span>
      </button>
    </header>
  );
}

export default HeaderIntro;
