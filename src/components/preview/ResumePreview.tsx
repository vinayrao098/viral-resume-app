"use client";

import type { ReactNode } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { ResumeData, TemplateId } from "@/types/resume";

// ============================================================
// Utility: format date "YYYY-MM" → "Jan 2022"
// ============================================================
function fmtDate(d: string): string {
  if (!d) return "";
  if (d === "Present") return "Present";
  const [y, m] = d.split("-");
  if (!y) return d;
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const monthIdx = parseInt(m || "1") - 1;
  return m ? `${months[monthIdx] ?? ""} ${y}` : y;
}

function dateRange(start: string, end: string, current: boolean): string {
  const s = fmtDate(start);
  const e = current ? "Present" : fmtDate(end);
  if (!s && !e) return "";
  if (!e) return s;
  return `${s} – ${e}`;
}

// ============================================================
// ATS Standard Template (classic, clean, single-column)
// ============================================================
function ATSStandardTemplate({ data, accentColor }: { data: ResumeData; accentColor: string }) {
  const info = data.personalInfo;
  const contactParts = [
    info.email, info.phone, info.location,
    info.website, info.linkedin, info.github
  ].filter(Boolean);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "10pt", lineHeight: 1.45, color: "#1a1a1a" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "14px", borderBottom: `2px solid ${accentColor}`, paddingBottom: "10px" }}>
        <h1 style={{ fontSize: "22pt", fontWeight: 800, letterSpacing: "-0.02em", color: "#111", fontFamily: "'Outfit', sans-serif", marginBottom: "4px" }}>
          {info.fullName || "Your Name"}
        </h1>
        {info.title && (
          <div style={{ fontSize: "11pt", color: accentColor, fontWeight: 600, marginBottom: "6px" }}>{info.title}</div>
        )}
        <div style={{ fontSize: "8.5pt", color: "#555", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 12px" }}>
          {contactParts.map((part, i) => (
            <span key={i}>{part}</span>
          ))}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <Section title="Professional Summary" color={accentColor}>
          <p style={{ fontSize: "9.5pt", color: "#333", lineHeight: 1.6 }}>{data.summary}</p>
        </Section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <Section title="Experience" color={accentColor}>
          {data.experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: "10.5pt", color: "#111" }}>{exp.position}</span>
                  {exp.company && <span style={{ color: accentColor, fontSize: "10pt" }}> · {exp.company}</span>}
                </div>
                <div style={{ fontSize: "8.5pt", color: "#666", whiteSpace: "nowrap" }}>
                  {dateRange(exp.startDate, exp.endDate, exp.current)}
                  {exp.location && ` | ${exp.location}`}
                </div>
              </div>
              {exp.bullets.filter(Boolean).length > 0 && (
                <ul style={{ marginTop: "4px", paddingLeft: "16px" }}>
                  {exp.bullets.filter(Boolean).map((b, i) => (
                    <li key={i} style={{ fontSize: "9.5pt", color: "#333", marginBottom: "2px", lineHeight: 1.5 }}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <Section title="Education" color={accentColor}>
          {data.education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: "10.5pt", color: "#111" }}>
                    {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ""}
                  </span>
                  {edu.institution && <span style={{ color: accentColor, fontSize: "10pt" }}> · {edu.institution}</span>}
                </div>
                <div style={{ fontSize: "8.5pt", color: "#666" }}>
                  {dateRange(edu.startDate, edu.endDate, false)}
                  {edu.gpa && ` | GPA: ${edu.gpa}`}
                </div>
              </div>
              {edu.description && <p style={{ fontSize: "9pt", color: "#555", marginTop: "2px" }}>{edu.description}</p>}
            </div>
          ))}
        </Section>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <Section title="Skills" color={accentColor}>
          {data.skills.map((cat) => (
            <div key={cat.id} style={{ display: "flex", gap: "8px", marginBottom: "4px", alignItems: "baseline" }}>
              <span style={{ fontWeight: 600, fontSize: "9.5pt", color: "#111", minWidth: "100px", flexShrink: 0 }}>{cat.category}:</span>
              <span style={{ fontSize: "9.5pt", color: "#444" }}>{cat.keywords.join(", ")}</span>
            </div>
          ))}
        </Section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <Section title="Projects" color={accentColor}>
          {data.projects.map((proj) => (
            <div key={proj.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: "10.5pt", color: "#111" }}>{proj.name}</span>
                  {proj.role && <span style={{ color: accentColor, fontSize: "9.5pt" }}> · {proj.role}</span>}
                </div>
                {proj.url && <span style={{ fontSize: "8.5pt", color: "#666" }}>{proj.url}</span>}
              </div>
              {proj.bullets.filter(Boolean).length > 0 && (
                <ul style={{ marginTop: "4px", paddingLeft: "16px" }}>
                  {proj.bullets.filter(Boolean).map((b, i) => (
                    <li key={i} style={{ fontSize: "9.5pt", color: "#333", marginBottom: "2px", lineHeight: 1.5 }}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* Certifications */}
      {data.certifications.length > 0 && (
        <Section title="Certifications" color={accentColor}>
          {data.certifications.map((cert) => (
            <div key={cert.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
              <span style={{ fontWeight: 600, fontSize: "9.5pt", color: "#111" }}>{cert.name}{cert.issuer ? ` — ${cert.issuer}` : ""}</span>
              <span style={{ fontSize: "8.5pt", color: "#666" }}>{fmtDate(cert.date)}</span>
            </div>
          ))}
        </Section>
      )}

      {/* Languages */}
      {data.languages.length > 0 && (
        <Section title="Languages" color={accentColor}>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            {data.languages.map((lang) => (
              <span key={lang.id} style={{ fontSize: "9.5pt", color: "#333" }}>
                <strong>{lang.name}</strong>{lang.proficiency ? ` (${lang.proficiency})` : ""}
              </span>
            ))}
          </div>
        </Section>
      )}

      {/* Interests */}
      {data.interests.length > 0 && (
        <Section title="Interests" color={accentColor}>
          <p style={{ fontSize: "9.5pt", color: "#444" }}>{data.interests.join(" · ")}</p>
        </Section>
      )}
    </div>
  );
}

// ============================================================
// Modern Minimalist Template (sidebar layout)
// ============================================================
function ModernMinimalistTemplate({ data, accentColor }: { data: ResumeData; accentColor: string }) {
  const info = data.personalInfo;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "10pt", lineHeight: 1.45, color: "#1a1a1a", display: "flex", gap: 0 }}>
      {/* Left Sidebar */}
      <div style={{ width: "200px", flexShrink: 0, background: "#1a1a2e", color: "#e0e0f0", padding: "24px 16px", minHeight: "11in" }}>
        <div style={{ marginBottom: "20px" }}>
          <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: accentColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24pt", fontWeight: 800, color: "white", marginBottom: "12px" }}>
            {(info.fullName || "?")[0]}
          </div>
          <h1 style={{ fontSize: "12pt", fontWeight: 800, color: "white", lineHeight: 1.2, fontFamily: "'Outfit', sans-serif" }}>{info.fullName || "Your Name"}</h1>
          {info.title && <div style={{ fontSize: "8pt", color: accentColor, fontWeight: 600, marginTop: "4px" }}>{info.title}</div>}
        </div>

        <SidebarSection title="Contact">
          {[
            { label: "📧", val: info.email },
            { label: "📞", val: info.phone },
            { label: "📍", val: info.location },
            { label: "🌐", val: info.website },
            { label: "💼", val: info.linkedin },
            { label: "🐙", val: info.github },
          ].filter(x => x.val).map((x, i) => (
            <div key={i} style={{ fontSize: "7.5pt", color: "#bbb", marginBottom: "4px", wordBreak: "break-word" }}>
              <span style={{ marginRight: "4px" }}>{x.label}</span>{x.val}
            </div>
          ))}
        </SidebarSection>

        {data.skills.length > 0 && (
          <SidebarSection title="Skills">
            {data.skills.map((cat) => (
              <div key={cat.id} style={{ marginBottom: "8px" }}>
                <div style={{ fontSize: "7.5pt", fontWeight: 700, color: accentColor, marginBottom: "3px", textTransform: "uppercase", letterSpacing: "0.05em" }}>{cat.category}</div>
                {cat.keywords.map((kw, i) => (
                  <div key={i} style={{ fontSize: "7.5pt", color: "#ccc", padding: "1px 0" }}>• {kw}</div>
                ))}
              </div>
            ))}
          </SidebarSection>
        )}

        {data.languages.length > 0 && (
          <SidebarSection title="Languages">
            {data.languages.map((lang) => (
              <div key={lang.id} style={{ fontSize: "7.5pt", color: "#ccc", marginBottom: "3px" }}>
                <span style={{ fontWeight: 600, color: "white" }}>{lang.name}</span>{lang.proficiency ? ` — ${lang.proficiency}` : ""}
              </div>
            ))}
          </SidebarSection>
        )}

        {data.interests.length > 0 && (
          <SidebarSection title="Interests">
            {data.interests.map((interest, i) => (
              <div key={i} style={{ fontSize: "7.5pt", color: "#ccc", marginBottom: "2px" }}>• {interest}</div>
            ))}
          </SidebarSection>
        )}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "24px 20px" }}>
        {data.summary && (
          <Section title="About Me" color={accentColor} compact>
            <p style={{ fontSize: "9.5pt", color: "#444", lineHeight: 1.6 }}>{data.summary}</p>
          </Section>
        )}

        {data.experience.length > 0 && (
          <Section title="Experience" color={accentColor} compact>
            {data.experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: "10pt", color: "#111" }}>{exp.position}</span>
                    {exp.company && <span style={{ color: accentColor }}> · {exp.company}</span>}
                  </div>
                  <span style={{ fontSize: "8pt", color: "#777" }}>{dateRange(exp.startDate, exp.endDate, exp.current)}</span>
                </div>
                {exp.location && <div style={{ fontSize: "8.5pt", color: "#888" }}>{exp.location}</div>}
                <ul style={{ marginTop: "4px", paddingLeft: "14px" }}>
                  {exp.bullets.filter(Boolean).map((b, i) => (
                    <li key={i} style={{ fontSize: "9pt", color: "#333", marginBottom: "2px" }}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>
        )}

        {data.education.length > 0 && (
          <Section title="Education" color={accentColor} compact>
            {data.education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 700, fontSize: "10pt", color: "#111" }}>
                    {edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ""}
                  </span>
                  <span style={{ fontSize: "8pt", color: "#777" }}>{dateRange(edu.startDate, edu.endDate, false)}</span>
                </div>
                <div style={{ fontSize: "9pt", color: accentColor }}>{edu.institution}</div>
                {edu.gpa && <div style={{ fontSize: "8.5pt", color: "#666" }}>GPA: {edu.gpa}</div>}
              </div>
            ))}
          </Section>
        )}

        {data.projects.length > 0 && (
          <Section title="Projects" color={accentColor} compact>
            {data.projects.map((proj) => (
              <div key={proj.id} style={{ marginBottom: "10px" }}>
                <div style={{ fontWeight: 700, fontSize: "10pt", color: "#111" }}>{proj.name}
                  {proj.url && <span style={{ fontWeight: 400, fontSize: "8pt", color: "#888", marginLeft: "8px" }}>{proj.url}</span>}
                </div>
                <ul style={{ marginTop: "3px", paddingLeft: "14px" }}>
                  {proj.bullets.filter(Boolean).map((b, i) => (
                    <li key={i} style={{ fontSize: "9pt", color: "#333", marginBottom: "2px" }}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>
        )}

        {data.certifications.length > 0 && (
          <Section title="Certifications" color={accentColor} compact>
            {data.certifications.map((cert) => (
              <div key={cert.id} style={{ fontSize: "9.5pt", color: "#333", marginBottom: "4px" }}>
                <strong>{cert.name}</strong>{cert.issuer ? ` — ${cert.issuer}` : ""}
                {cert.date && <span style={{ color: "#888", fontSize: "8pt" }}> ({fmtDate(cert.date)})</span>}
              </div>
            ))}
          </Section>
        )}
      </div>
    </div>
  );
}

// ============================================================
// Executive Template (bold, premium)
// ============================================================
function ExecutiveTemplate({ data, accentColor }: { data: ResumeData; accentColor: string }) {
  const info = data.personalInfo;
  const contactParts = [info.email, info.phone, info.location, info.website].filter(Boolean);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "10pt", lineHeight: 1.5, color: "#1a1a1a" }}>
      {/* Premium Header */}
      <div style={{ background: `linear-gradient(135deg, #111 0%, #1a1a2e 100%)`, color: "white", padding: "28px 0", marginBottom: "0" }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "26pt", fontWeight: 900, letterSpacing: "0.05em", textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginBottom: "6px" }}>
            {info.fullName || "Your Name"}
          </h1>
          {info.title && (
            <div style={{ fontSize: "11pt", color: accentColor, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "12px" }}>
              {info.title}
            </div>
          )}
          <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap", fontSize: "8.5pt", color: "#ccc" }}>
            {contactParts.map((p, i) => (
              <span key={i}>{p}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Accent bar */}
      <div style={{ height: "4px", background: accentColor }} />

      <div style={{ padding: "16px 0" }}>
        {data.summary && (
          <Section title="Executive Summary" color={accentColor} executive>
            <p style={{ fontSize: "10pt", color: "#333", lineHeight: 1.7, fontStyle: "italic" }}>{data.summary}</p>
          </Section>
        )}

        {data.experience.length > 0 && (
          <Section title="Professional Experience" color={accentColor} executive>
            {data.experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: `1px solid ${accentColor}22`, paddingBottom: "4px", marginBottom: "6px" }}>
                  <div>
                    <span style={{ fontWeight: 800, fontSize: "11pt", color: "#111", letterSpacing: "-0.01em" }}>{exp.position}</span>
                    {exp.company && <span style={{ fontWeight: 500, color: "#555", fontSize: "10pt" }}> | {exp.company}</span>}
                  </div>
                  <div style={{ fontSize: "8.5pt", color: "#888", textAlign: "right" }}>
                    <div>{dateRange(exp.startDate, exp.endDate, exp.current)}</div>
                    {exp.location && <div>{exp.location}</div>}
                  </div>
                </div>
                <ul style={{ paddingLeft: "16px" }}>
                  {exp.bullets.filter(Boolean).map((b, i) => (
                    <li key={i} style={{ fontSize: "9.5pt", color: "#333", marginBottom: "3px", lineHeight: 1.55 }}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>
        )}

        {data.education.length > 0 && (
          <Section title="Education" color={accentColor} executive>
            {data.education.map((edu) => (
              <div key={edu.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: "10.5pt", color: "#111" }}>{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ""}</span>
                  <div style={{ fontSize: "9.5pt", color: accentColor }}>{edu.institution}</div>
                  {edu.description && <div style={{ fontSize: "8.5pt", color: "#555", marginTop: "2px" }}>{edu.description}</div>}
                </div>
                <div style={{ fontSize: "8.5pt", color: "#888", textAlign: "right" }}>
                  {dateRange(edu.startDate, edu.endDate, false)}
                  {edu.gpa && <div>GPA: {edu.gpa}</div>}
                </div>
              </div>
            ))}
          </Section>
        )}

        {data.skills.length > 0 && (
          <Section title="Core Competencies" color={accentColor} executive>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 20px" }}>
              {data.skills.map((cat) => (
                <div key={cat.id}>
                  <span style={{ fontWeight: 700, fontSize: "9pt", color: "#111" }}>{cat.category}: </span>
                  <span style={{ fontSize: "9pt", color: "#444" }}>{cat.keywords.join(", ")}</span>
                </div>
              ))}
            </div>
          </Section>
        )}

        {data.certifications.length > 0 && (
          <Section title="Certifications" color={accentColor} executive>
            {data.certifications.map((cert) => (
              <div key={cert.id} style={{ fontSize: "9.5pt", color: "#333", marginBottom: "3px" }}>
                <strong>{cert.name}</strong>{cert.issuer ? ` — ${cert.issuer}` : ""}
                {cert.date && <span style={{ color: "#888" }}> · {fmtDate(cert.date)}</span>}
              </div>
            ))}
          </Section>
        )}
      </div>
    </div>
  );
}

// ============================================================
// Technical Template (developer-focused, code aesthetic)
// ============================================================
function TechnicalTemplate({ data, accentColor }: { data: ResumeData; accentColor: string }) {
  const info = data.personalInfo;

  return (
    <div style={{ fontFamily: "'Inter', monospace", fontSize: "9.5pt", lineHeight: 1.5, color: "#1a1a1a" }}>
      {/* Header */}
      <div style={{ borderLeft: `4px solid ${accentColor}`, paddingLeft: "16px", marginBottom: "16px" }}>
        <h1 style={{ fontSize: "20pt", fontWeight: 800, fontFamily: "'Outfit', sans-serif", color: "#111", marginBottom: "4px" }}>
          {info.fullName || "Your Name"}
        </h1>
        {info.title && (
          <div style={{ fontSize: "10pt", color: accentColor, fontWeight: 600, fontFamily: "'Inter', sans-serif", marginBottom: "8px" }}>
            {info.title}
          </div>
        )}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", fontSize: "8.5pt", color: "#555", fontFamily: "'Inter', sans-serif" }}>
          {[info.email, info.phone, info.location, info.github, info.website].filter(Boolean).map((p, i) => (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: "3px" }}>
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* Skills first for tech */}
      {data.skills.length > 0 && (
        <TechSection title="// Skills" color={accentColor}>
          <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
            {data.skills.map((cat) => (
              <div key={cat.id} style={{ display: "flex", gap: "6px" }}>
                <span style={{ color: accentColor, fontWeight: 700, minWidth: "90px", flexShrink: 0 }}>{cat.category}</span>
                <span style={{ color: "#444" }}>{cat.keywords.join(" · ")}</span>
              </div>
            ))}
          </div>
        </TechSection>
      )}

      {data.experience.length > 0 && (
        <TechSection title="// Experience" color={accentColor}>
          {data.experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, color: "#111", fontFamily: "'Inter', sans-serif" }}>
                  {exp.position}
                  {exp.company && <span style={{ color: accentColor }}> @ {exp.company}</span>}
                </span>
                <span style={{ fontSize: "8pt", color: "#777", fontFamily: "'Inter', sans-serif" }}>{dateRange(exp.startDate, exp.endDate, exp.current)}</span>
              </div>
              {exp.location && <div style={{ fontSize: "8pt", color: "#888", fontFamily: "'Inter', sans-serif" }}>{exp.location}</div>}
              <ul style={{ paddingLeft: "14px", marginTop: "3px" }}>
                {exp.bullets.filter(Boolean).map((b, i) => (
                  <li key={i} style={{ fontSize: "9pt", color: "#333", marginBottom: "2px", fontFamily: "'Inter', sans-serif" }}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </TechSection>
      )}

      {data.projects.length > 0 && (
        <TechSection title="// Projects" color={accentColor}>
          {data.projects.map((proj) => (
            <div key={proj.id} style={{ marginBottom: "10px" }}>
              <div style={{ fontWeight: 700, color: "#111", fontFamily: "'Inter', sans-serif" }}>
                {proj.name}
                {proj.url && <span style={{ color: accentColor, fontWeight: 400, fontSize: "8.5pt", marginLeft: "8px" }}>→ {proj.url}</span>}
              </div>
              <ul style={{ paddingLeft: "14px", marginTop: "3px" }}>
                {proj.bullets.filter(Boolean).map((b, i) => (
                  <li key={i} style={{ fontSize: "9pt", color: "#333", marginBottom: "2px", fontFamily: "'Inter', sans-serif" }}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </TechSection>
      )}

      {data.education.length > 0 && (
        <TechSection title="// Education" color={accentColor}>
          {data.education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: "8px", fontFamily: "'Inter', sans-serif" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, color: "#111" }}>{edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ""}</span>
                <span style={{ fontSize: "8pt", color: "#777" }}>{dateRange(edu.startDate, edu.endDate, false)}</span>
              </div>
              <div style={{ fontSize: "9pt", color: accentColor }}>{edu.institution}</div>
            </div>
          ))}
        </TechSection>
      )}

      {data.summary && (
        <TechSection title="// About" color={accentColor}>
          <p style={{ fontSize: "9.5pt", color: "#444", lineHeight: 1.6, fontFamily: "'Inter', sans-serif" }}>{data.summary}</p>
        </TechSection>
      )}
    </div>
  );
}

// ============================================================
// Creative Template (vibrant, bold header)
// ============================================================
function CreativeTemplate({ data, accentColor }: { data: ResumeData; accentColor: string }) {
  const info = data.personalInfo;
  const contactParts = [info.email, info.phone, info.location, info.website, info.linkedin].filter(Boolean);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "10pt", lineHeight: 1.45, color: "#1a1a1a" }}>
      {/* Bold header bar */}
      <div style={{ background: accentColor, color: "white", padding: "22px 0 16px", marginBottom: "8px" }}>
        <h1 style={{ fontSize: "24pt", fontWeight: 900, letterSpacing: "-0.02em", fontFamily: "'Outfit', sans-serif", marginBottom: "2px" }}>
          {info.fullName || "Your Name"}
        </h1>
        {info.title && (
          <div style={{ fontSize: "11pt", opacity: 0.9, fontWeight: 500, marginBottom: "10px" }}>{info.title}</div>
        )}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", fontSize: "8pt", opacity: 0.85 }}>
          {contactParts.map((p, i) => (
            <span key={i}>{p}</span>
          ))}
        </div>
      </div>

      {/* Two column layout */}
      <div style={{ display: "flex", gap: "20px" }}>
        {/* Main */}
        <div style={{ flex: "2" }}>
          {data.summary && (
            <CreativeSection title="Profile" color={accentColor}>
              <p style={{ fontSize: "9.5pt", color: "#444", lineHeight: 1.7 }}>{data.summary}</p>
            </CreativeSection>
          )}

          {data.experience.length > 0 && (
            <CreativeSection title="Experience" color={accentColor}>
              {data.experience.map((exp) => (
                <div key={exp.id} style={{ marginBottom: "12px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div>
                      <span style={{ fontWeight: 700, fontSize: "10.5pt", color: "#111" }}>{exp.position}</span>
                      {exp.company && <div style={{ fontSize: "9pt", color: accentColor, fontWeight: 600 }}>{exp.company}</div>}
                    </div>
                    <div style={{ fontSize: "8.5pt", color: "#888", textAlign: "right" }}>
                      <div>{dateRange(exp.startDate, exp.endDate, exp.current)}</div>
                      {exp.location && <div>{exp.location}</div>}
                    </div>
                  </div>
                  <ul style={{ marginTop: "4px", paddingLeft: "14px" }}>
                    {exp.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} style={{ fontSize: "9pt", color: "#333", marginBottom: "2px" }}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </CreativeSection>
          )}

          {data.projects.length > 0 && (
            <CreativeSection title="Projects" color={accentColor}>
              {data.projects.map((proj) => (
                <div key={proj.id} style={{ marginBottom: "10px" }}>
                  <span style={{ fontWeight: 700, fontSize: "10pt", color: "#111" }}>{proj.name}</span>
                  {proj.url && <span style={{ fontSize: "8.5pt", color: "#888", marginLeft: "8px" }}>{proj.url}</span>}
                  <ul style={{ marginTop: "3px", paddingLeft: "14px" }}>
                    {proj.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} style={{ fontSize: "9pt", color: "#333", marginBottom: "2px" }}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </CreativeSection>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ flex: "1", borderLeft: `2px solid ${accentColor}22`, paddingLeft: "16px" }}>
          {data.education.length > 0 && (
            <CreativeSection title="Education" color={accentColor}>
              {data.education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "10px" }}>
                  <div style={{ fontWeight: 700, fontSize: "9.5pt", color: "#111" }}>{edu.degree}</div>
                  {edu.fieldOfStudy && <div style={{ fontSize: "8.5pt", color: "#555" }}>{edu.fieldOfStudy}</div>}
                  <div style={{ fontSize: "9pt", color: accentColor }}>{edu.institution}</div>
                  <div style={{ fontSize: "8pt", color: "#888" }}>{dateRange(edu.startDate, edu.endDate, false)}</div>
                  {edu.gpa && <div style={{ fontSize: "8pt", color: "#666" }}>GPA: {edu.gpa}</div>}
                </div>
              ))}
            </CreativeSection>
          )}

          {data.skills.length > 0 && (
            <CreativeSection title="Skills" color={accentColor}>
              {data.skills.map((cat) => (
                <div key={cat.id} style={{ marginBottom: "8px" }}>
                  <div style={{ fontWeight: 700, fontSize: "8.5pt", color: accentColor, marginBottom: "3px" }}>{cat.category}</div>
                  <div style={{ fontSize: "8.5pt", color: "#444" }}>{cat.keywords.join(", ")}</div>
                </div>
              ))}
            </CreativeSection>
          )}

          {data.certifications.length > 0 && (
            <CreativeSection title="Certifications" color={accentColor}>
              {data.certifications.map((cert) => (
                <div key={cert.id} style={{ marginBottom: "6px", fontSize: "8.5pt" }}>
                  <div style={{ fontWeight: 600, color: "#111" }}>{cert.name}</div>
                  {cert.issuer && <div style={{ color: "#666" }}>{cert.issuer}</div>}
                  {cert.date && <div style={{ color: "#888" }}>{fmtDate(cert.date)}</div>}
                </div>
              ))}
            </CreativeSection>
          )}

          {data.languages.length > 0 && (
            <CreativeSection title="Languages" color={accentColor}>
              {data.languages.map((lang) => (
                <div key={lang.id} style={{ fontSize: "8.5pt", color: "#444", marginBottom: "3px" }}>
                  <strong>{lang.name}</strong>{lang.proficiency ? ` — ${lang.proficiency}` : ""}
                </div>
              ))}
            </CreativeSection>
          )}

          {data.interests.length > 0 && (
            <CreativeSection title="Interests" color={accentColor}>
              <p style={{ fontSize: "8.5pt", color: "#555" }}>{data.interests.join(" · ")}</p>
            </CreativeSection>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Infographic Template (modern, timeline, skill bars)
// ============================================================
function InfographicTemplate({ data, accentColor }: { data: ResumeData; accentColor: string }) {
  const info = data.personalInfo;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "9.5pt", lineHeight: 1.5, color: "#222", padding: "10px" }}>
      {/* Header section with graphic elements */}
      <div style={{ display: "flex", alignItems: "center", gap: "24px", marginBottom: "30px" }}>
        <div style={{
          width: "90px", height: "90px", borderRadius: "50%",
          background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColor}dd 100%)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "white", fontSize: "32pt", fontWeight: 800,
          boxShadow: `0 8px 24px ${accentColor}40`,
          flexShrink: 0
        }}>
          {(info.fullName || "?")[0]}
        </div>
        <div>
          <h1 style={{ fontSize: "28pt", fontWeight: 900, fontFamily: "'Outfit', sans-serif", color: "#111", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
            {info.fullName || "Your Name"}
          </h1>
          {info.title && (
            <div style={{ fontSize: "12pt", color: accentColor, fontWeight: 700, marginTop: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {info.title}
            </div>
          )}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", fontSize: "8.5pt", color: "#666", marginTop: "8px" }}>
            {[info.email, info.phone, info.location, info.website, info.linkedin].filter(Boolean).map((p, i) => (
              <span key={i} style={{ background: "#f0f0f5", padding: "3px 8px", borderRadius: "4px" }}>{p}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "32px" }}>
        {/* Left Column: Skills & Info */}
        <div style={{ width: "32%", flexShrink: 0 }}>
          {data.summary && (
            <div style={{ marginBottom: "24px" }}>
              <div style={{ fontWeight: 800, fontSize: "11pt", color: "#111", textTransform: "uppercase", marginBottom: "8px", borderBottom: `2px solid ${accentColor}40`, paddingBottom: "4px" }}>Profile</div>
              <p style={{ color: "#444", lineHeight: 1.6 }}>{data.summary}</p>
            </div>
          )}

          {data.skills.length > 0 && (
            <div style={{ marginBottom: "24px" }}>
              <div style={{ fontWeight: 800, fontSize: "11pt", color: "#111", textTransform: "uppercase", marginBottom: "12px", borderBottom: `2px solid ${accentColor}40`, paddingBottom: "4px" }}>Skills</div>
              {data.skills.map((cat, idx) => (
                <div key={cat.id} style={{ marginBottom: "12px" }}>
                  <div style={{ fontSize: "9pt", fontWeight: 700, color: "#333", marginBottom: "4px" }}>{cat.category}</div>
                  {/* Abstract skill bar */}
                  <div style={{ width: "100%", height: "6px", background: "#eee", borderRadius: "3px", marginBottom: "6px", overflow: "hidden" }}>
                    <div style={{ width: `${Math.min(100, 60 + (idx * 15))}%`, height: "100%", background: accentColor, borderRadius: "3px" }} />
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                    {cat.keywords.map(kw => (
                      <span key={kw} style={{ fontSize: "7.5pt", color: "#555", background: "white", border: "1px solid #ddd", padding: "2px 6px", borderRadius: "100px" }}>
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {data.languages.length > 0 && (
            <div style={{ marginBottom: "24px" }}>
              <div style={{ fontWeight: 800, fontSize: "11pt", color: "#111", textTransform: "uppercase", marginBottom: "12px", borderBottom: `2px solid ${accentColor}40`, paddingBottom: "4px" }}>Languages</div>
              {data.languages.map(lang => (
                <div key={lang.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span style={{ fontWeight: 600 }}>{lang.name}</span>
                  <span style={{ color: accentColor, fontSize: "8.5pt", fontWeight: 500 }}>{lang.proficiency}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Experience & Education Timeline */}
        <div style={{ flex: 1, position: "relative" }}>
          {/* Timeline central line */}
          <div style={{ position: "absolute", left: "11px", top: "30px", bottom: "0", width: "2px", background: `${accentColor}30`, zIndex: 0 }} />

          {data.experience.length > 0 && (
            <div style={{ marginBottom: "32px" }}>
              <div style={{ fontWeight: 800, fontSize: "14pt", color: accentColor, textTransform: "uppercase", marginBottom: "16px", display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "24px", height: "24px", background: accentColor, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: "12pt" }}>💼</div>
                Experience
              </div>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {data.experience.map(exp => (
                  <div key={exp.id} style={{ position: "relative", paddingLeft: "36px" }}>
                    {/* Timeline dot */}
                    <div style={{ position: "absolute", left: "6px", top: "6px", width: "12px", height: "12px", borderRadius: "50%", background: "white", border: `3px solid ${accentColor}`, zIndex: 1 }} />
                    
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "4px" }}>
                      <h3 style={{ fontSize: "11pt", fontWeight: 800, color: "#111" }}>{exp.position}</h3>
                      <span style={{ fontSize: "8.5pt", fontWeight: 600, color: accentColor, background: `${accentColor}15`, padding: "2px 8px", borderRadius: "100px" }}>
                        {dateRange(exp.startDate, exp.endDate, exp.current)}
                      </span>
                    </div>
                    <div style={{ fontSize: "9.5pt", fontWeight: 600, color: "#555", marginBottom: "6px" }}>
                      {exp.company} {exp.location && <span style={{ fontWeight: 400 }}>• {exp.location}</span>}
                    </div>
                    
                    <ul style={{ paddingLeft: "16px", color: "#444" }}>
                      {exp.bullets.filter(Boolean).map((b, i) => (
                        <li key={i} style={{ marginBottom: "4px" }}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.education.length > 0 && (
            <div>
              <div style={{ fontWeight: 800, fontSize: "14pt", color: accentColor, textTransform: "uppercase", marginBottom: "16px", display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "24px", height: "24px", background: accentColor, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: "12pt" }}>🎓</div>
                Education
              </div>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {data.education.map(edu => (
                  <div key={edu.id} style={{ position: "relative", paddingLeft: "36px" }}>
                    <div style={{ position: "absolute", left: "6px", top: "6px", width: "12px", height: "12px", borderRadius: "50%", background: "white", border: `3px solid ${accentColor}`, zIndex: 1 }} />
                    
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <h3 style={{ fontSize: "10.5pt", fontWeight: 800, color: "#111" }}>{edu.degree}</h3>
                      <span style={{ fontSize: "8.5pt", color: "#666" }}>{dateRange(edu.startDate, edu.endDate, false)}</span>
                    </div>
                    <div style={{ fontSize: "9.5pt", fontWeight: 600, color: accentColor }}>{edu.institution}</div>
                    {edu.fieldOfStudy && <div style={{ fontSize: "9pt", color: "#555" }}>{edu.fieldOfStudy}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
function Section({ title, color, children, compact, executive }: {
  title: string; color: string; children: ReactNode; compact?: boolean; executive?: boolean;
}) {
  return (
    <div style={{ marginBottom: compact ? "12px" : "14px" }}>
      <h2 style={{
        fontSize: executive ? "10pt" : "9.5pt",
        fontWeight: 800,
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        color: executive ? color : "#111",
        borderBottom: `1.5px solid ${executive ? color : "#ddd"}`,
        paddingBottom: "3px",
        marginBottom: "8px",
        fontFamily: "'Outfit', sans-serif",
      }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

function SidebarSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <div style={{ fontSize: "7pt", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "#888", marginBottom: "6px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "4px" }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function TechSection({ title, color, children }: { title: string; color: string; children: ReactNode }) {
  return (
    <div style={{ marginBottom: "14px" }}>
      <div style={{ fontSize: "9.5pt", fontWeight: 700, color, marginBottom: "6px", letterSpacing: "0.03em" }}>
        {title}
      </div>
      <div style={{ paddingLeft: "8px", borderLeft: `2px solid ${color}33` }}>
        {children}
      </div>
    </div>
  );
}

function CreativeSection({ title, color, children }: { title: string; color: string; children: ReactNode }) {
  return (
    <div style={{ marginBottom: "12px" }}>
      <h2 style={{
        fontSize: "9pt",
        fontWeight: 800,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        color,
        marginBottom: "6px",
        fontFamily: "'Outfit', sans-serif",
      }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

// ============================================================
// Template renderer dispatch
// ============================================================
function renderTemplate(templateId: TemplateId, data: ResumeData, accentColor: string) {
  switch (templateId) {
    case "ats-standard":
      return <ATSStandardTemplate data={data} accentColor={accentColor} />;
    case "modern-minimalist":
      return <ModernMinimalistTemplate data={data} accentColor={accentColor} />;
    case "executive":
      return <ExecutiveTemplate data={data} accentColor={accentColor} />;
    case "technical":
      return <TechnicalTemplate data={data} accentColor={accentColor} />;
    case "creative":
      return <CreativeTemplate data={data} accentColor={accentColor} />;
    case "infographic":
      return <InfographicTemplate data={data} accentColor={accentColor} />;
    default:
      return <ATSStandardTemplate data={data} accentColor={accentColor} />;
  }
}

// ============================================================
// Main ResumePreview Component
// ============================================================
export default function ResumePreview() {
  const { resumeData, activeTemplate, accentColor, previewZoom } = useResumeStore();

  return (
    <div
      style={{
        flex: 1,
        overflow: "auto",
        background: "var(--bg-tertiary)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "24px",
      }}
    >
      <div
        style={{
          transform: `scale(${previewZoom / 100})`,
          transformOrigin: "top center",
          transition: "transform 0.2s ease",
          marginBottom: previewZoom < 100 ? `calc(-${(100 - previewZoom) * 0.11 * 11}in)` : "0",
        }}
      >
        <div
          className="resume-paper"
          style={{
            width: "8.5in",
            minHeight: "11in",
            padding: "0.5in 0.6in",
            boxShadow: "0 8px 48px rgba(0,0,0,0.4)",
            borderRadius: "2px",
            background: "white",
          }}
        >
          {renderTemplate(activeTemplate, resumeData, accentColor)}
        </div>
      </div>
    </div>
  );
}
