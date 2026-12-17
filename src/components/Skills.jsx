import React, { useState } from "react";
import {
  Code2,
  Layout,
  Server,
  Database,
  GitBranch,
  Sparkles,
  Layers,
  Cpu,
  CheckCircle2,
  FileCode
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const Skills = () => {
  const [activeTab, setActiveTab] = useState("all");
  const { skills } = portfolioData;

  const categories = [
    { id: "all", label: "All Skills", icon: <Layers size={15} /> },
    { id: "frontend", label: "Frontend", icon: <Layout size={15} /> },
    { id: "backend", label: "Backend", icon: <Server size={15} /> },
    { id: "databases", label: "Databases", icon: <Database size={15} /> },
    { id: "devops", label: "DevOps & CI/CD", icon: <Cpu size={15} /> },
    { id: "languages", label: "Languages", icon: <Code2 size={15} /> },
    { id: "tools", label: "Tools", icon: <GitBranch size={15} /> },
  ];

  const languageRoles = {
    JavaScript: "Full Stack Web",
    Python: "Scripting & Logic",
    Java: "OOP & Backend",
    "C++": "DSA & Systems",
    C: "Core Programming",
  };

  const renderCategoryHeader = (icon, title, count, accentColor) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "12px",
        marginBottom: "18px",
        paddingBottom: "10px",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "10px",
            background: "var(--bg-surface-elevated)",
            border: "1px solid var(--border-subtle)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: accentColor,
          }}
        >
          {icon}
        </div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "20px",
            fontWeight: 700,
            color: "var(--text-primary)",
          }}
        >
          {title}
        </h3>
      </div>

      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          color: "var(--text-muted)",
          background: "var(--bg-surface)",
          padding: "4px 10px",
          borderRadius: "var(--radius-full)",
          border: "1px solid var(--border-subtle)",
        }}
      >
        {count} {count === 1 ? "Technology" : "Technologies"}
      </span>
    </div>
  );

  const renderSkillCard = (skill, index, accentColor, badgeText) => (
    <div
      key={index}
      className="glass-panel glass-panel-hover"
      style={{
        padding: "24px",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "12px",
        borderTop: `2px solid ${accentColor}`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: accentColor,
              boxShadow: `0 0 10px ${accentColor}`,
              flexShrink: 0,
            }}
          />
          <span style={{ fontSize: "16px", fontWeight: 700, color: "var(--text-primary)" }}>
            {skill.name}
          </span>
        </div>

        {badgeText ? (
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "var(--accent-emerald)",
              background: "var(--accent-emerald-glow)",
              padding: "3px 8px",
              borderRadius: "var(--radius-full)",
              border: "1px solid rgba(16, 185, 129, 0.25)",
              whiteSpace: "nowrap",
            }}
          >
            {badgeText}
          </span>
        ) : (
          <CheckCircle2 size={16} color={accentColor} style={{ flexShrink: 0, opacity: 0.85 }} />
        )}
      </div>

      <p style={{ fontSize: "13.5px", color: "var(--text-secondary)", lineHeight: 1.55 }}>
        {skill.desc}
      </p>
    </div>
  );

  return (
    <section
      id="skills"
      style={{
        padding: "100px 0",
        position: "relative",
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{ marginBottom: "36px" }}>
          <span className="section-badge">
            <Sparkles size={14} />
            02. TECHNICAL ARSENAL
          </span>
          <h2 className="section-title">
            Skills &amp; Modern Technologies
          </h2>
          <p className="section-subtitle">
            Verified full-stack engineering stack across frontend interfaces, backend APIs, relational &amp; NoSQL databases, and DevOps tooling.
          </p>
        </div>

        {/* Category Filters */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            flexWrap: "wrap",
            marginBottom: "40px",
          }}
        >
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "9px 18px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "13px",
                  fontWeight: 600,
                  fontFamily: "var(--font-sans)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  border: isActive
                    ? "1px solid var(--accent-cyan)"
                    : "1px solid var(--border-subtle)",
                  background: isActive
                    ? "var(--accent-cyan-glow)"
                    : "var(--bg-surface)",
                  color: isActive ? "var(--accent-cyan)" : "var(--text-secondary)",
                }}
              >
                {cat.icon}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skill Grids */}
        <div style={{ display: "flex", flexDirection: "column", gap: "42px" }}>
          {/* Frontend Section */}
          {(activeTab === "all" || activeTab === "frontend") && (
            <div>
              {renderCategoryHeader(<Layout size={18} />, "Frontend Architecture", skills.frontend.length, "var(--accent-cyan)")}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: "20px",
                }}
              >
                {skills.frontend.map((skill, index) =>
                  renderSkillCard(skill, index, "var(--accent-cyan)")
                )}
              </div>
            </div>
          )}

          {/* Backend Section */}
          {(activeTab === "all" || activeTab === "backend") && (
            <div>
              {renderCategoryHeader(<Server size={18} />, "Backend Engineering & APIs", skills.backend.length, "var(--accent-blue)")}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: "20px",
                }}
              >
                {skills.backend.map((skill, index) =>
                  renderSkillCard(skill, index, "var(--accent-blue)")
                )}
              </div>
            </div>
          )}

          {/* Databases Section */}
          {(activeTab === "all" || activeTab === "databases") && (
            <div>
              {renderCategoryHeader(<Database size={18} />, "Databases & Data Handling", skills.databases.length, "var(--accent-indigo)")}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: "20px",
                }}
              >
                {skills.databases.map((skill, index) =>
                  renderSkillCard(
                    skill,
                    index,
                    "var(--accent-indigo)",
                    skill.name === "MSSQL" ? "Project Exp" : null
                  )
                )}
              </div>
            </div>
          )}

          {/* DevOps & CI/CD */}
          {(activeTab === "all" || activeTab === "devops") && (
            <div>
              {renderCategoryHeader(<Cpu size={18} />, "DevOps & Continuous Integration", skills.devops.length, "var(--accent-emerald)")}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: "20px",
                }}
              >
                {skills.devops.map((skill, index) =>
                  renderSkillCard(skill, index, "var(--accent-emerald)")
                )}
              </div>
            </div>
          )}

          {/* Programming Languages */}
          {(activeTab === "all" || activeTab === "languages") && (
            <div>
              {renderCategoryHeader(<Code2 size={18} />, "Programming Languages", skills.languages.length, "var(--accent-purple)")}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                  gap: "18px",
                }}
              >
                {skills.languages.map((lang, index) => (
                  <div
                    key={index}
                    className="glass-panel glass-panel-hover"
                    style={{
                      padding: "22px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      height: "100%",
                      borderTop: "2px solid var(--accent-purple)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                      <div
                        style={{
                          width: "38px",
                          height: "38px",
                          borderRadius: "10px",
                          background: "var(--bg-surface-elevated)",
                          border: "1px solid var(--border-subtle)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <FileCode size={18} color="var(--accent-purple)" />
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "11px",
                          color: "var(--text-muted)",
                          background: "var(--bg-surface-elevated)",
                          padding: "4px 10px",
                          borderRadius: "var(--radius-full)",
                          border: "1px solid var(--border-subtle)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {languageRoles[lang.name] || "Language"}
                      </span>
                    </div>

                    <span style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>
                      {lang.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tools & Workflow */}
          {(activeTab === "all" || activeTab === "tools") && (
            <div>
              {renderCategoryHeader(<GitBranch size={18} />, "Tools & Development Ecosystem", skills.tools.length, "var(--accent-cyan)")}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: "20px",
                }}
              >
                {skills.tools.map((tool, index) =>
                  renderSkillCard(tool, index, "var(--accent-cyan)")
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
