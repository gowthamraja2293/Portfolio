import { useRef, useEffect } from "react";
import { FiDownload, FiArrowUpRight, FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { profile } from "../data/portfolio";
import heroBgVideo from "../../assets/hero.mp4";

function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const wasOutOfViewRef = useRef(false);

  const handleLoadedMetadata = () => {
    if (videoRef.current && videoRef.current.currentTime < 0.25) {
      videoRef.current.currentTime = 0.25;
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          wasOutOfViewRef.current = true;
          return;
        }
        if (wasOutOfViewRef.current && videoRef.current) {
          wasOutOfViewRef.current = false;
          videoRef.current.currentTime = 0.25;
          videoRef.current.play().catch(() => {});
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" id="hero" ref={sectionRef}>
      <div className="hero-bg-video-wrap" aria-hidden="true">
        <video
          ref={videoRef}
          src={heroBgVideo}
          autoPlay
          muted
          playsInline
          onLoadedMetadata={handleLoadedMetadata}
          className="hero-bg-video"
        />
        <div className="hero-bg-overlay" />
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <p className="hero-tag">👋 Hello, I&apos;m</p>

          <h1>
            <span className="gradient-text">{profile.name}</span>
          </h1>

          <div className="hero-role-wrap">
            <h2>
              <span>{profile.role}</span>
              <span className="hero-pulse-pill">
                <span className="pulse-dot" />
                Available for Growth
              </span>
            </h2>
          </div>

          <p className="hero-description">{profile.tagline}</p>

          <div className="hero-contact-bar">
            <span className="hero-contact-item">
              <FiMapPin /> {profile.location}
            </span>
            <a href={`mailto:${profile.email}`} className="hero-contact-item">
              <FiMail /> {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="hero-contact-item">
              <FiPhone /> {profile.phone}
            </a>
          </div>

          <div className="hero-actions">
            <a href="#contact" className="hero-btn-primary">
              Let&apos;s Collaborate <FiArrowUpRight />
            </a>
            <a
              href="/Gowtham_Resume.pdf"
              download="Gowtham_Resume.pdf"
              className="hero-btn-secondary"
            >
              <FiDownload /> Grab My CV
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero-social-icon"
              aria-label="LinkedIn"
            >
              in
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hero-social-icon"
              aria-label="Email"
            >
              ✉
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="hero-social-icon"
              aria-label="Phone"
            >
              ☎
            </a>
          </div>
        </div>
      </div>

      <div className="hero-corner-badge">
        <div className="hero-corner-header">
          <span className="hero-corner-dot" />
          <span className="hero-corner-title">Growth &amp; Creative Stack</span>
        </div>
        <div className="hero-corner-pills">
          <span className="hero-corner-pill">Meta Ads</span>
          <span className="hero-corner-pill">DaVinci Resolve</span>
          <span className="hero-corner-pill">Google Analytics 4</span>
          <span className="hero-corner-pill">AI Content</span>
        </div>
        <span className="hero-corner-sub">Digital Marketing • Madurai</span>
      </div>
    </section>
  );
}

export default Hero;
