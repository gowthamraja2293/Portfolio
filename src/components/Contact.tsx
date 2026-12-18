import { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { profile } from "../data/portfolio";

type SubmitStatus = "idle" | "sending" | "sent" | "error";

const EMAILJS_CONFIG = {
  serviceId: "service_fmydpu5",
  templateId: "template_8qe28y6",
  publicKey: "lmAY_KfJLVfAAFuVT",
};

function isValidKey(value: string) {
  return Boolean(value) && !value.startsWith("YOUR_");
}

function Contact() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim() || "Portfolio Inquiry";
    const message = String(data.get("message") || "").trim();

    if (
      !isValidKey(EMAILJS_CONFIG.serviceId) ||
      !isValidKey(EMAILJS_CONFIG.templateId) ||
      !isValidKey(EMAILJS_CONFIG.publicKey)
    ) {
      setStatus("error");
      setFeedback(
        "EmailJS keys are not configured. Update serviceId, templateId, and publicKey in Contact.tsx."
      );
      return;
    }

    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    setStatus("sending");
    setFeedback("");

    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          name,
          email,
          subject,
          message,
        },
        { publicKey: EMAILJS_CONFIG.publicKey }
      );

      setStatus("sent");
      setFeedback("Message sent successfully! I'll get back to you soon.");
      form.reset();
      resetTimerRef.current = window.setTimeout(() => {
        setStatus("idle");
        setFeedback("");
      }, 4500);
    } catch (error) {
      console.error("EmailJS send failed:", error);
      setStatus("error");
      setFeedback("Failed to send message. Please try again or email directly.");
    }
  };

  return (
    <section className="contact" id="contact">
      <h2 className="section-title" data-reveal="up">
        Get In <span className="gradient-text">Touch</span>
      </h2>
      <p className="contact-subtitle" data-reveal="up">
        Open to Digital Marketing Specialist roles, freelance brand campaigns, video editing, and social media growth collaborations.
      </p>

      <div className="contact-grid">
        <div className="contact-info" data-reveal="left">
          <div className="contact-info-card">
            <span className="contact-info-icon">
              <FiMail />
            </span>
            <div>
              <span className="contact-info-label">EMAIL</span>
              <a href={`mailto:${profile.email}`} className="contact-info-value">
                {profile.email}
              </a>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-info-icon">
              <FiPhone />
            </span>
            <div>
              <span className="contact-info-label">PHONE</span>
              <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="contact-info-value">
                {profile.phone}
              </a>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-info-icon">
              <FiMapPin />
            </span>
            <div>
              <span className="contact-info-label">LOCATION</span>
              <span className="contact-info-value">{profile.location}</span>
            </div>
          </div>

          <div className="contact-social-links">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-btn"
            >
              LinkedIn ↗
            </a>
            <a href={`mailto:${profile.email}`} className="contact-social-btn">
              Email Me ↗
            </a>
            <a
              href="/Gowtham_Resume.pdf"
              download="Gowtham_Resume.pdf"
              className="contact-social-btn"
            >
              Download Resume ↓
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} data-reveal="right">
          <div className="contact-form-row">
            <div className="contact-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Your name"
                required
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Digital marketing role / brand campaign"
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Tell me about your brand, campaign goals, or opportunity..."
              required
            />
          </div>

          <button type="submit" className="contact-submit" disabled={status === "sending"}>
            {status === "sending"
              ? "Sending..."
              : status === "sent"
                ? "Message Sent ✓"
                : "Send Message ↗"}
          </button>

          {feedback && (
            <p
              className={`contact-form-feedback ${status === "error" ? "is-error" : "is-success"}`}
              role="status"
              aria-live="polite"
            >
              {feedback}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
