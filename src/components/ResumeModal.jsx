import React from "react";
import { X, Printer } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const { personal, education, experience, projects, careerObjective } = portfolioData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="resume-print-root"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "var(--bg-primary)",
          borderRadius: "var(--radius-lg)",
          border: "1px solid var(--border-subtle)",
          width: "100%",
          maxWidth: "850px",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
        }}
        onClick={(e) => e.stopPropagation()}
        className="resume-modal-content"
      >
        {/* Modal Action Header (hidden in print) */}
        <div
          style={{
            position: "sticky",
            top: 0,
            background: "var(--bg-surface-elevated)",
            padding: "16px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid var(--border-subtle)",
            zIndex: 10,
          }}
          className="no-print"
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontWeight: 700, fontSize: "16px", color: "var(--text-primary)" }}>
              Rohit Kumar — Verified Resume
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "var(--accent-emerald)",
                background: "var(--accent-emerald-glow)",
                padding: "2px 8px",
                borderRadius: "4px",
              }}
            >
              1-Page A4 Printable
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button onClick={handlePrint} className="btn-primary" style={{ padding: "8px 16px", fontSize: "13px" }}>
              <Printer size={15} />
              Print / Save PDF
            </button>
            <button onClick={onClose} className="btn-icon" style={{ width: "36px", height: "36px" }} aria-label="Close">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Printable Resume Document Body */}
        <div style={{ padding: "32px 36px" }} id="printable-resume">
          {/* Header */}
          <div className="resume-header" style={{ textAlign: "center", borderBottom: "2px solid var(--accent-cyan)", paddingBottom: "14px", marginBottom: "16px" }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "28px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "4px" }}>
              ROHIT KUMAR
            </h1>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", flexWrap: "wrap", fontSize: "13px", color: "var(--text-secondary)" }}>
              <span>{personal.phone}</span>
              <span>•</span>
              <a href={`mailto:${personal.email}`} style={{ color: "var(--accent-cyan)", textDecoration: "none" }}>
                {personal.email}
              </a>
            </div>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", flexWrap: "wrap", fontSize: "12px", color: "var(--text-muted)", marginTop: "4px", fontFamily: "var(--font-mono)" }}>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" style={{ color: "var(--accent-blue)", textDecoration: "none" }}>
                LinkedIn: {personal.linkedin}
              </a>
              <span>||</span>
              <a href={personal.github} target="_blank" rel="noreferrer" style={{ color: "var(--accent-blue)", textDecoration: "none" }}>
                GitHub: {personal.github}
              </a>
            </div>
          </div>

          {/* Objective */}
          <div className="resume-section" style={{ marginBottom: "16px" }}>
            <h2 className="resume-section-title">OBJECTIVE</h2>
            <p style={{ fontSize: "13px", lineHeight: "1.55", color: "var(--text-secondary)" }}>
              {careerObjective}
            </p>
          </div>

          {/* Education */}
          <div className="resume-section" style={{ marginBottom: "16px" }}>
            <h2 className="resume-section-title">EDUCATION</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {education.map((edu, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "8px" }}>
                  <div>
                    <strong style={{ fontSize: "14px", color: "var(--text-primary)" }}>{edu.degree}</strong>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}> — {edu.institution}, {edu.location}</span>
                    {edu.score && <div style={{ fontSize: "12px", color: "var(--accent-emerald)", fontWeight: 600 }}>Percentage: {edu.score}</div>}
                    {edu.status && !edu.score && <div style={{ fontSize: "12px", color: "var(--accent-cyan)", fontStyle: "italic" }}>{edu.status}</div>}
                  </div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-muted)" }}>{edu.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills & Abilities */}
          <div className="resume-section" style={{ marginBottom: "16px" }}>
            <h2 className="resume-section-title">SKILLS &amp; ABILITIES</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "13px" }}>
              <div>
                <strong style={{ color: "var(--text-primary)" }}>Programming Languages: </strong>
                <span style={{ color: "var(--text-secondary)" }}>C, C++, Java, Python, JavaScript</span>
              </div>
              <div>
                <strong style={{ color: "var(--text-primary)" }}>Web Development: </strong>
                <span style={{ color: "var(--text-secondary)" }}>HTML, CSS, React.js, Node.js, Express.js</span>
              </div>
              <div>
                <strong style={{ color: "var(--text-primary)" }}>Databases: </strong>
                <span style={{ color: "var(--text-secondary)" }}>MySQL, MongoDB, MSSQL (Having project experience)</span>
              </div>
              <div>
                <strong style={{ color: "var(--text-primary)" }}>Tools &amp; Technologies: </strong>
                <span style={{ color: "var(--text-secondary)" }}>VS Code, IntelliJ, Git, GitHub, Figma, VirtualBox, Swagger</span>
              </div>
              <div>
                <strong style={{ color: "var(--text-primary)" }}>DevOps &amp; CI/CD: </strong>
                <span style={{ color: "var(--text-secondary)" }}>Docker, Jenkins</span>
              </div>
              <div>
                <strong style={{ color: "var(--text-primary)" }}>Soft Skills: </strong>
                <span style={{ color: "var(--text-secondary)" }}>Practical issue resolution, Strong team contributor, Absorbs information well, Eager to improve</span>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="resume-section" style={{ marginBottom: "16px" }}>
            <h2 className="resume-section-title">EXPERIENCE</h2>
            {experience.map((exp, i) => (
              <div key={i} style={{ marginBottom: "8px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", marginBottom: "4px" }}>
                  <strong style={{ fontSize: "14px", color: "var(--text-primary)" }}>
                    {exp.role} — {exp.company}
                  </strong>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-muted)" }}>
                    [ {exp.duration} ]
                  </span>
                </div>
                <ul style={{ paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "3px", color: "var(--text-secondary)", fontSize: "12.5px", lineHeight: "1.45" }}>
                  {exp.highlights.map((h, hIdx) => (
                    <li key={hIdx}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="resume-section" style={{ marginBottom: "16px" }}>
            <h2 className="resume-section-title">PROJECTS</h2>
            {projects.map((proj, i) => (
              <div key={i} style={{ marginBottom: "8px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", marginBottom: "4px" }}>
                  <strong style={{ fontSize: "14px", color: "var(--text-primary)" }}>
                    {proj.title}
                  </strong>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-muted)" }}>
                    [ {proj.date} ]
                  </span>
                </div>
                <ul style={{ paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "3px", color: "var(--text-secondary)", fontSize: "12.5px", lineHeight: "1.45" }}>
                  {proj.keyFeatures.map((kf, kfIdx) => (
                    <li key={kfIdx}>{kf}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Extra-Curricular */}
          <div className="resume-section">
            <h2 className="resume-section-title">EXTRA-CURRICULAR ACTIVITIES</h2>
            <ul style={{ paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "3px", color: "var(--text-secondary)", fontSize: "12.5px", lineHeight: "1.45" }}>
              <li>Participated in cricket and volleyball tournaments. [ January 2026 ]</li>
              <li>Contributed to team activities and event organization. [ September 2025 ]</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Screen + 1-Page A4 Print Styles */}
      <style>{`
        .resume-section-title {
          font-family: var(--font-mono);
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1px;
          color: var(--accent-cyan);
          text-transform: uppercase;
          margin-bottom: 8px;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 3px;
        }

        @page {
          size: A4 portrait;
          margin: 10mm 12mm;
        }

        @media print {
          html, body {
            height: auto !important;
            min-height: 0 !important;
            background: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          .portfolio-app > *:not(.resume-print-root) {
            display: none !important;
          }

          .resume-print-root {
            position: static !important;
            display: block !important;
            padding: 0 !important;
            margin: 0 !important;
            background: #ffffff !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
          }

          .resume-modal-content {
            max-height: none !important;
            max-width: 100% !important;
            width: 100% !important;
            overflow: visible !important;
            border: none !important;
            box-shadow: none !important;
            background: #ffffff !important;
            border-radius: 0 !important;
          }

          .no-print {
            display: none !important;
          }

          #printable-resume {
            padding: 0 !important;
            background: #ffffff !important;
            color: #111827 !important;
          }

          #printable-resume h1 {
            font-size: 22px !important;
            color: #0f172a !important;
            margin-bottom: 3px !important;
          }

          #printable-resume .resume-header {
            border-bottom: 1.5px solid #0f172a !important;
            padding-bottom: 10px !important;
            margin-bottom: 10px !important;
          }

          #printable-resume .resume-section {
            margin-bottom: 10px !important;
            break-inside: avoid;
          }

          #printable-resume .resume-section-title {
            font-size: 11.5px !important;
            color: #0f172a !important;
            border-bottom: 1px solid #cbd5e1 !important;
            margin-bottom: 5px !important;
            padding-bottom: 2px !important;
          }

          #printable-resume p,
          #printable-resume li,
          #printable-resume span,
          #printable-resume div {
            color: #1f2937 !important;
            font-size: 11px !important;
            line-height: 1.38 !important;
          }

          #printable-resume strong {
            color: #0f172a !important;
            font-size: 11.5px !important;
          }

          #printable-resume a {
            color: #0369a1 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ResumeModal;
