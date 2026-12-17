import React from "react";
import { 
  ArrowRight, 
  Download, 
  Mail, 
  Sparkles,
  Zap,
  Code2
} from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { portfolioData } from "../data/portfolioData";

const Hero = ({ onOpenResume }) => {
  const { personal, stats } = portfolioData;

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "120px",
        paddingBottom: "70px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "44px",
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* Left Column: Introductions & CTAs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            {/* Live Availability Badge & Micro-Badges */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <div className="status-pill">
                <span className="status-dot"></span>
                <span>{personal.status}</span>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  color: "var(--text-muted)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Zap size={13} color="var(--accent-amber)" />
                {personal.location}
              </span>
            </div>

            {/* Main Headline */}
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  fontFamily: "var(--font-mono)",
                  color: "var(--accent-cyan)",
                  fontSize: "15px",
                  fontWeight: 600,
                  letterSpacing: "0.5px",
                  marginBottom: "8px",
                }}
              >
                <Sparkles size={16} />
                Hi, my name is
              </div>
              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(40px, 6vw, 68px)",
                  fontWeight: 800,
                  color: "var(--text-primary)",
                  lineHeight: 1.05,
                  letterSpacing: "-1.5px",
                  marginBottom: "12px",
                }}
              >
                {personal.name}.
              </h1>
              <h2
                className="gradient-text"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(24px, 4vw, 42px)",
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: "-0.5px",
                }}
              >
                {personal.tagline}
              </h2>
            </div>

            {/* Bio Summary */}
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.65,
                color: "var(--text-secondary)",
                maxWidth: "580px",
              }}
            >
              {personal.headline} Experienced in crafting interactive UI components with{" "}
              <strong style={{ color: "var(--accent-cyan)" }}>React.js</strong>, architecting 
              REST APIs with <strong style={{ color: "var(--accent-blue)" }}>Node.js & Express</strong>, 
              and optimizing database workflows with <strong style={{ color: "var(--accent-indigo)" }}>MSSQL & MongoDB</strong>.
            </p>

            {/* CTA Action Buttons */}
            <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap", paddingTop: "6px" }}>
              <a href="#projects" className="btn-primary">
                Explore Projects
                <ArrowRight size={17} />
              </a>

              <button onClick={onOpenResume} className="btn-secondary">
                <Download size={16} />
                Download CV
              </button>

              <a href="#contact" className="btn-secondary">
                <Mail size={16} />
                Contact Me
              </a>
            </div>

            {/* Social Connectivity */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", paddingTop: "4px" }}>
              <span style={{ fontSize: "13px", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                Connect:
              </span>
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="btn-icon"
                title="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-icon"
                title="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="btn-icon"
                title="Send Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Right Column: Profile Image Showcase Card */}
          <div style={{ position: "relative" }}>
            {/* Ambient Radial Backlight Glow */}
            <div
              style={{
                position: "absolute",
                top: "10%",
                left: "10%",
                width: "80%",
                height: "80%",
                background: "var(--gradient-brand)",
                filter: "blur(90px)",
                opacity: 0.18,
                borderRadius: "50%",
                pointerEvents: "none",
              }}
            />

            {/* Profile Portrait Card */}
            <div
              className="glass-panel"
              style={{
                overflow: "hidden",
                border: "1px solid var(--border-glow)",
                position: "relative",
                zIndex: 2,
                padding: "16px",
              }}
            >
              <div
                style={{
                  position: "relative",
                  borderRadius: "14px",
                  overflow: "hidden",
                  background: "rgba(9, 13, 22, 0.85)",
                  aspectRatio: "4 / 4.3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <img
                  src={`${process.env.PUBLIC_URL || ""}${personal.avatar}`}
                  alt={personal.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    display: "block",
                  }}
                />

                {/* Subtle Bottom Overlay Bar */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: "14px 16px",
                    background: "linear-gradient(to top, rgba(9, 13, 22, 0.92) 0%, rgba(9, 13, 22, 0.5) 70%, transparent 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "10px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "15px",
                        fontWeight: 700,
                        color: "#f8fafc",
                      }}
                    >
                      {personal.name}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        color: "var(--accent-cyan)",
                      }}
                    >
                      Full Stack Developer
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      color: "var(--accent-emerald)",
                      background: "var(--accent-emerald-glow)",
                      padding: "4px 10px",
                      borderRadius: "9999px",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                    }}
                  >
                    Available
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid Under Hero */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            marginTop: "60px",
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass-panel glass-panel-hover"
              style={{
                padding: "22px 24px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                borderLeft: "3px solid var(--accent-cyan)",
                height: "100%",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "28px",
                    fontWeight: 800,
                    color: "var(--text-primary)",
                    letterSpacing: "-0.5px",
                  }}
                >
                  {stat.value}
                </span>
                <Code2 size={18} color="var(--accent-cyan)" opacity={0.6} />
              </div>
              <span
                style={{
                  fontSize: "13px",
                  color: "var(--text-secondary)",
                  fontFamily: "var(--font-mono)",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Responsive layout styles for hero */}
      <style>{`
        @media (min-width: 960px) {
          .hero-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
