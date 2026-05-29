"use client";

import { useResumeStore } from "@/store/resumeStore";
import { PersonalInfo, ExperienceItem, EducationItem, SkillCategory, ProjectItem, CertificationItem } from "@/types/resume";
import { useState } from "react";

// ============================================================
// Editor Panel — Left sidebar with all editable sections
// ============================================================

// Unique ID generator
const uid = () => Math.random().toString(36).substring(2, 10);

// ============================================================
// Section Header Component
// ============================================================
function SectionHeader({
  title,
  icon,
  isOpen,
  onToggle,
  onAdd,
}: {
  title: string;
  icon: string;
  isOpen: boolean;
  onToggle: () => void;
  onAdd?: () => void;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 20px",
        cursor: "pointer",
        borderBottom: "1px solid var(--border-subtle)",
        background: isOpen ? "var(--bg-tertiary)" : "transparent",
        transition: "all 0.2s ease",
        userSelect: "none",
      }}
      onClick={onToggle}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "1rem" }}>{icon}</span>
        <span
          style={{
            fontSize: "0.85rem",
            fontWeight: 600,
            letterSpacing: "0.02em",
          }}
        >
          {title}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {onAdd && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAdd();
            }}
            style={{
              width: "24px",
              height: "24px",
              borderRadius: "6px",
              background: "var(--accent-primary)",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
              lineHeight: 1,
              transition: "all 0.2s ease",
            }}
          >
            +
          </button>
        )}
        <span
          style={{
            fontSize: "0.75rem",
            color: "var(--text-muted)",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
          }}
        >
          ▼
        </span>
      </div>
    </div>
  );
}

// ============================================================
// Input Field Component
// ============================================================
function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  multiline?: boolean;
}) {
  return (
    <div style={{ marginBottom: "12px" }}>
      <label
        style={{
          display: "block",
          fontSize: "0.75rem",
          fontWeight: 500,
          color: "var(--text-muted)",
          marginBottom: "4px",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          className="input-field"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          style={{ resize: "vertical", minHeight: "60px" }}
        />
      ) : (
        <input
          type={type}
          className="input-field"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}

// ============================================================
// Personal Info Section
// ============================================================
function PersonalInfoEditor() {
  const { resumeData, updateField } = useResumeStore();
  const info = resumeData.personalInfo;

  const update = (key: keyof PersonalInfo, value: string) => {
    updateField("personalInfo", { ...info, [key]: value });
  };

  return (
    <div style={{ padding: "16px 20px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}>
        <Field label="Full Name" value={info.fullName} onChange={(v) => update("fullName", v)} placeholder="John Doe" />
        <Field label="Job Title" value={info.title} onChange={(v) => update("title", v)} placeholder="Software Engineer" />
        <Field label="Email" value={info.email} onChange={(v) => update("email", v)} placeholder="john@email.com" type="email" />
        <Field label="Phone" value={info.phone} onChange={(v) => update("phone", v)} placeholder="+1 (555) 000-0000" />
        <Field label="Location" value={info.location} onChange={(v) => update("location", v)} placeholder="San Francisco, CA" />
        <Field label="Website" value={info.website} onChange={(v) => update("website", v)} placeholder="yoursite.com" />
        <Field label="LinkedIn" value={info.linkedin} onChange={(v) => update("linkedin", v)} placeholder="linkedin.com/in/..." />
        <Field label="GitHub" value={info.github} onChange={(v) => update("github", v)} placeholder="github.com/..." />
      </div>
    </div>
  );
}

// ============================================================
// Summary Section
// ============================================================
function SummaryEditor() {
  const { resumeData, updateField } = useResumeStore();

  return (
    <div style={{ padding: "16px 20px" }}>
      <Field
        label="Professional Summary"
        value={resumeData.summary}
        onChange={(v) => updateField("summary", v)}
        placeholder="Results-driven professional with..."
        multiline
      />
      <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: "-4px" }}>
        Tip: Keep it to 2-4 sentences. Include years of experience, key skills, and top achievement.
      </p>
    </div>
  );
}

// ============================================================
// Experience Section
// ============================================================
function ExperienceEditor() {
  const { resumeData, updateField } = useResumeStore();
  const items = resumeData.experience;
  const [editingId, setEditingId] = useState<string | null>(items[0]?.id || null);

  const addItem = () => {
    const newItem: ExperienceItem = {
      id: uid(),
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      bullets: [""],
    };
    updateField("experience", [...items, newItem]);
    setEditingId(newItem.id);
  };

  const updateItem = (id: string, updates: Partial<ExperienceItem>) => {
    updateField(
      "experience",
      items.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const removeItem = (id: string) => {
    updateField(
      "experience",
      items.filter((item) => item.id !== id)
    );
    if (editingId === id) setEditingId(null);
  };

  const addBullet = (id: string) => {
    const item = items.find((i) => i.id === id);
    if (item) {
      updateItem(id, { bullets: [...item.bullets, ""] });
    }
  };

  const updateBullet = (id: string, index: number, value: string) => {
    const item = items.find((i) => i.id === id);
    if (item) {
      const newBullets = [...item.bullets];
      newBullets[index] = value;
      updateItem(id, { bullets: newBullets });
    }
  };

  const removeBullet = (id: string, index: number) => {
    const item = items.find((i) => i.id === id);
    if (item && item.bullets.length > 1) {
      updateItem(id, {
        bullets: item.bullets.filter((_, i) => i !== index),
      });
    }
  };

  return (
    <div style={{ padding: "8px 0" }}>
      {items.map((item) => (
        <div
          key={item.id}
          style={{
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          {/* Collapsed header */}
          <div
            onClick={() => setEditingId(editingId === item.id ? null : item.id)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 20px",
              cursor: "pointer",
              transition: "background 0.15s ease",
              background: editingId === item.id ? "var(--bg-tertiary)" : "transparent",
            }}
          >
            <div>
              <div style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                {item.position || "New Position"}
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                {item.company || "Company"} {item.startDate && `• ${item.startDate}`}
                {item.current ? " - Present" : item.endDate ? ` - ${item.endDate}` : ""}
              </div>
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeItem(item.id);
                }}
                style={{
                  fontSize: "0.7rem",
                  color: "var(--error)",
                  padding: "4px 8px",
                  borderRadius: "4px",
                  transition: "background 0.15s",
                }}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Expanded editor */}
          {editingId === item.id && (
            <div style={{ padding: "8px 20px 16px" }} className="animate-fade-in">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}>
                <Field
                  label="Position"
                  value={item.position}
                  onChange={(v) => updateItem(item.id, { position: v })}
                  placeholder="Software Engineer"
                />
                <Field
                  label="Company"
                  value={item.company}
                  onChange={(v) => updateItem(item.id, { company: v })}
                  placeholder="Google"
                />
                <Field
                  label="Location"
                  value={item.location}
                  onChange={(v) => updateItem(item.id, { location: v })}
                  placeholder="San Francisco, CA"
                />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 8px" }}>
                  <Field
                    label="Start Date"
                    value={item.startDate}
                    onChange={(v) => updateItem(item.id, { startDate: v })}
                    placeholder="2022-01"
                  />
                  <Field
                    label="End Date"
                    value={item.current ? "Present" : item.endDate}
                    onChange={(v) => updateItem(item.id, { endDate: v, current: v === "Present" })}
                    placeholder="Present"
                  />
                </div>
              </div>

              {/* Bullets */}
              <div style={{ marginTop: "8px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.75rem",
                    fontWeight: 500,
                    color: "var(--text-muted)",
                    marginBottom: "6px",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  Bullet Points
                </label>
                {item.bullets.map((bullet, bi) => (
                  <div
                    key={bi}
                    style={{
                      display: "flex",
                      gap: "6px",
                      marginBottom: "6px",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        color: "var(--text-muted)",
                        marginTop: "10px",
                        fontSize: "0.7rem",
                        flexShrink: 0,
                      }}
                    >
                      •
                    </span>
                    <textarea
                      className="input-field"
                      value={bullet}
                      onChange={(e) => updateBullet(item.id, bi, e.target.value)}
                      placeholder="Led a team of 5 engineers..."
                      rows={2}
                      style={{ resize: "vertical", minHeight: "40px", flex: 1, fontSize: "0.8rem" }}
                    />
                    <button
                      onClick={() => removeBullet(item.id, bi)}
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "0.7rem",
                        padding: "4px",
                        marginTop: "8px",
                        flexShrink: 0,
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => addBullet(item.id)}
                  className="btn-ghost"
                  style={{ fontSize: "0.75rem", marginTop: "4px" }}
                >
                  + Add Bullet
                </button>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Add new experience button shown at bottom if items exist */}
      {items.length > 0 && (
        <button
          onClick={addItem}
          className="btn-ghost"
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "0.8rem",
            color: "var(--accent-primary)",
            justifyContent: "center",
          }}
        >
          + Add Experience
        </button>
      )}
    </div>
  );
}

// ============================================================
// Education Section
// ============================================================
function EducationEditor() {
  const { resumeData, updateField } = useResumeStore();
  const items = resumeData.education;
  const [editingId, setEditingId] = useState<string | null>(items[0]?.id || null);

  const addItem = () => {
    const newItem: EducationItem = {
      id: uid(),
      institution: "",
      degree: "",
      fieldOfStudy: "",
      location: "",
      startDate: "",
      endDate: "",
      gpa: "",
      description: "",
    };
    updateField("education", [...items, newItem]);
    setEditingId(newItem.id);
  };

  const updateItem = (id: string, updates: Partial<EducationItem>) => {
    updateField(
      "education",
      items.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const removeItem = (id: string) => {
    updateField("education", items.filter((item) => item.id !== id));
    if (editingId === id) setEditingId(null);
  };

  return (
    <div style={{ padding: "8px 0" }}>
      {items.map((item) => (
        <div key={item.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
          <div
            onClick={() => setEditingId(editingId === item.id ? null : item.id)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 20px",
              cursor: "pointer",
              background: editingId === item.id ? "var(--bg-tertiary)" : "transparent",
            }}
          >
            <div>
              <div style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                {item.degree || "New Degree"} {item.fieldOfStudy && `in ${item.fieldOfStudy}`}
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                {item.institution || "Institution"}
              </div>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); removeItem(item.id); }}
              style={{ fontSize: "0.7rem", color: "var(--error)", padding: "4px 8px" }}
            >
              ✕
            </button>
          </div>

          {editingId === item.id && (
            <div style={{ padding: "8px 20px 16px" }} className="animate-fade-in">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}>
                <Field label="Institution" value={item.institution} onChange={(v) => updateItem(item.id, { institution: v })} placeholder="MIT" />
                <Field label="Degree" value={item.degree} onChange={(v) => updateItem(item.id, { degree: v })} placeholder="Bachelor of Science" />
                <Field label="Field of Study" value={item.fieldOfStudy} onChange={(v) => updateItem(item.id, { fieldOfStudy: v })} placeholder="Computer Science" />
                <Field label="GPA" value={item.gpa} onChange={(v) => updateItem(item.id, { gpa: v })} placeholder="3.8" />
                <Field label="Start Date" value={item.startDate} onChange={(v) => updateItem(item.id, { startDate: v })} placeholder="2018-08" />
                <Field label="End Date" value={item.endDate} onChange={(v) => updateItem(item.id, { endDate: v })} placeholder="2022-05" />
              </div>
              <Field label="Description / Honors" value={item.description} onChange={(v) => updateItem(item.id, { description: v })} placeholder="Dean's List, relevant coursework..." multiline />
            </div>
          )}
        </div>
      ))}
      {items.length > 0 && (
        <button onClick={addItem} className="btn-ghost" style={{ width: "100%", padding: "12px", fontSize: "0.8rem", color: "var(--accent-primary)", justifyContent: "center" }}>
          + Add Education
        </button>
      )}
    </div>
  );
}

// ============================================================
// Skills Section
// ============================================================
function SkillsEditor() {
  const { resumeData, updateField } = useResumeStore();
  const items = resumeData.skills;

  const addCategory = () => {
    const newCat: SkillCategory = { id: uid(), category: "", keywords: [] };
    updateField("skills", [...items, newCat]);
  };

  const updateCategory = (id: string, updates: Partial<SkillCategory>) => {
    updateField("skills", items.map((i) => (i.id === id ? { ...i, ...updates } : i)));
  };

  const removeCategory = (id: string) => {
    updateField("skills", items.filter((i) => i.id !== id));
  };

  return (
    <div style={{ padding: "16px 20px" }}>
      {items.map((cat) => (
        <div key={cat.id} style={{ marginBottom: "16px" }}>
          <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>
              <Field
                label="Category"
                value={cat.category}
                onChange={(v) => updateCategory(cat.id, { category: v })}
                placeholder="Languages"
              />
              <Field
                label="Skills (comma-separated)"
                value={cat.keywords.join(", ")}
                onChange={(v) =>
                  updateCategory(cat.id, {
                    keywords: v.split(",").map((s) => s.trim()).filter(Boolean),
                  })
                }
                placeholder="TypeScript, Python, Go"
              />
            </div>
            <button
              onClick={() => removeCategory(cat.id)}
              style={{ color: "var(--error)", fontSize: "0.7rem", padding: "4px 8px", marginTop: "20px" }}
            >
              ✕
            </button>
          </div>
        </div>
      ))}
      <button
        onClick={addCategory}
        className="btn-ghost"
        style={{ fontSize: "0.8rem", color: "var(--accent-primary)" }}
      >
        + Add Skill Category
      </button>
    </div>
  );
}

// ============================================================
// Projects Section
// ============================================================
function ProjectsEditor() {
  const { resumeData, updateField } = useResumeStore();
  const items = resumeData.projects;
  const [editingId, setEditingId] = useState<string | null>(items[0]?.id || null);

  const addItem = () => {
    const newItem: ProjectItem = {
      id: uid(), name: "", role: "", startDate: "", endDate: "", url: "", bullets: [""],
    };
    updateField("projects", [...items, newItem]);
    setEditingId(newItem.id);
  };

  const updateItem = (id: string, updates: Partial<ProjectItem>) => {
    updateField("projects", items.map((i) => (i.id === id ? { ...i, ...updates } : i)));
  };

  const removeItem = (id: string) => {
    updateField("projects", items.filter((i) => i.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const updateBullet = (id: string, index: number, value: string) => {
    const item = items.find((i) => i.id === id);
    if (item) {
      const newBullets = [...item.bullets];
      newBullets[index] = value;
      updateItem(id, { bullets: newBullets });
    }
  };

  return (
    <div style={{ padding: "8px 0" }}>
      {items.map((item) => (
        <div key={item.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
          <div
            onClick={() => setEditingId(editingId === item.id ? null : item.id)}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "12px 20px", cursor: "pointer",
              background: editingId === item.id ? "var(--bg-tertiary)" : "transparent",
            }}
          >
            <div>
              <div style={{ fontSize: "0.85rem", fontWeight: 600 }}>{item.name || "New Project"}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{item.role}</div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); removeItem(item.id); }} style={{ fontSize: "0.7rem", color: "var(--error)", padding: "4px 8px" }}>✕</button>
          </div>

          {editingId === item.id && (
            <div style={{ padding: "8px 20px 16px" }} className="animate-fade-in">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}>
                <Field label="Project Name" value={item.name} onChange={(v) => updateItem(item.id, { name: v })} placeholder="My Project" />
                <Field label="Role" value={item.role} onChange={(v) => updateItem(item.id, { role: v })} placeholder="Creator & Lead" />
                <Field label="URL" value={item.url} onChange={(v) => updateItem(item.id, { url: v })} placeholder="github.com/..." />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 8px" }}>
                  <Field label="Start" value={item.startDate} onChange={(v) => updateItem(item.id, { startDate: v })} placeholder="2023-01" />
                  <Field label="End" value={item.endDate} onChange={(v) => updateItem(item.id, { endDate: v })} placeholder="Present" />
                </div>
              </div>
              <div style={{ marginTop: "8px" }}>
                <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 500, color: "var(--text-muted)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Bullet Points
                </label>
                {item.bullets.map((bullet, bi) => (
                  <div key={bi} style={{ display: "flex", gap: "6px", marginBottom: "6px" }}>
                    <span style={{ color: "var(--text-muted)", marginTop: "10px", fontSize: "0.7rem" }}>•</span>
                    <textarea className="input-field" value={bullet} onChange={(e) => updateBullet(item.id, bi, e.target.value)} placeholder="Built..." rows={2} style={{ resize: "vertical", minHeight: "40px", flex: 1, fontSize: "0.8rem" }} />
                  </div>
                ))}
                <button onClick={() => { const it = items.find((i) => i.id === item.id); if (it) updateItem(item.id, { bullets: [...it.bullets, ""] }); }} className="btn-ghost" style={{ fontSize: "0.75rem" }}>
                  + Add Bullet
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
      <button onClick={addItem} className="btn-ghost" style={{ width: "100%", padding: "12px", fontSize: "0.8rem", color: "var(--accent-primary)", justifyContent: "center" }}>
        + Add Project
      </button>
    </div>
  );
}

// ============================================================
// Certifications Section
// ============================================================
function CertificationsEditor() {
  const { resumeData, updateField } = useResumeStore();
  const items = resumeData.certifications;

  const addItem = () => {
    const newItem: CertificationItem = { id: uid(), name: "", issuer: "", date: "", url: "" };
    updateField("certifications", [...items, newItem]);
  };

  const updateItem = (id: string, updates: Partial<CertificationItem>) => {
    updateField("certifications", items.map((i) => (i.id === id ? { ...i, ...updates } : i)));
  };

  const removeItem = (id: string) => {
    updateField("certifications", items.filter((i) => i.id !== id));
  };

  return (
    <div style={{ padding: "16px 20px" }}>
      {items.map((item) => (
        <div key={item.id} style={{ marginBottom: "16px", display: "flex", gap: "8px" }}>
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}>
            <Field label="Certification" value={item.name} onChange={(v) => updateItem(item.id, { name: v })} placeholder="AWS Solutions Architect" />
            <Field label="Issuer" value={item.issuer} onChange={(v) => updateItem(item.id, { issuer: v })} placeholder="Amazon" />
            <Field label="Date" value={item.date} onChange={(v) => updateItem(item.id, { date: v })} placeholder="2023-03" />
            <Field label="URL" value={item.url} onChange={(v) => updateItem(item.id, { url: v })} placeholder="https://..." />
          </div>
          <button onClick={() => removeItem(item.id)} style={{ color: "var(--error)", fontSize: "0.7rem", padding: "4px 8px", marginTop: "20px" }}>✕</button>
        </div>
      ))}
      <button onClick={addItem} className="btn-ghost" style={{ fontSize: "0.8rem", color: "var(--accent-primary)" }}>+ Add Certification</button>
    </div>
  );
}

// ============================================================
// Interests Section
// ============================================================
function InterestsEditor() {
  const { resumeData, updateField } = useResumeStore();

  return (
    <div style={{ padding: "16px 20px" }}>
      <Field
        label="Interests (comma-separated)"
        value={resumeData.interests.join(", ")}
        onChange={(v) => updateField("interests", v.split(",").map((s) => s.trim()).filter(Boolean))}
        placeholder="Open Source, System Design, Rock Climbing"
      />
    </div>
  );
}

// ============================================================
// Main Editor Panel
// ============================================================
export default function EditorPanel() {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    personalInfo: true,
    summary: false,
    experience: true,
    education: false,
    skills: false,
    projects: false,
    certifications: false,
    interests: false,
  });

  const { resumeData, updateField } = useResumeStore();

  const toggle = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const sections = [
    {
      key: "personalInfo",
      title: "Personal Information",
      icon: "👤",
      component: <PersonalInfoEditor />,
    },
    {
      key: "summary",
      title: "Professional Summary",
      icon: "📝",
      component: <SummaryEditor />,
    },
    {
      key: "experience",
      title: `Experience (${resumeData.experience.length})`,
      icon: "💼",
      component: <ExperienceEditor />,
      onAdd: () => {
        const newItem: ExperienceItem = {
          id: uid(), company: "", position: "", location: "",
          startDate: "", endDate: "", current: false, bullets: [""],
        };
        updateField("experience", [...resumeData.experience, newItem]);
        setOpenSections((prev) => ({ ...prev, experience: true }));
      },
    },
    {
      key: "education",
      title: `Education (${resumeData.education.length})`,
      icon: "🎓",
      component: <EducationEditor />,
      onAdd: () => {
        const newItem: EducationItem = {
          id: uid(), institution: "", degree: "", fieldOfStudy: "",
          location: "", startDate: "", endDate: "", gpa: "", description: "",
        };
        updateField("education", [...resumeData.education, newItem]);
        setOpenSections((prev) => ({ ...prev, education: true }));
      },
    },
    {
      key: "skills",
      title: `Skills (${resumeData.skills.length})`,
      icon: "⚡",
      component: <SkillsEditor />,
    },
    {
      key: "projects",
      title: `Projects (${resumeData.projects.length})`,
      icon: "🚀",
      component: <ProjectsEditor />,
    },
    {
      key: "certifications",
      title: `Certifications (${resumeData.certifications.length})`,
      icon: "📜",
      component: <CertificationsEditor />,
    },
    {
      key: "interests",
      title: "Interests",
      icon: "❤️",
      component: <InterestsEditor />,
    },
  ];

  return (
    <div style={{ overflowY: "auto", flex: 1 }}>
      {/* Load Sample button */}
      <div
        style={{
          padding: "12px 20px",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)" }}>
          Resume Sections
        </span>
        <button
          onClick={() => useResumeStore.getState().loadSampleResume()}
          className="btn-ghost"
          style={{ fontSize: "0.7rem", color: "var(--accent-primary)" }}
        >
          Load Sample
        </button>
      </div>

      {sections.map((section) => (
        <div key={section.key}>
          <SectionHeader
            title={section.title}
            icon={section.icon}
            isOpen={openSections[section.key] || false}
            onToggle={() => toggle(section.key)}
            onAdd={section.onAdd}
          />
          {openSections[section.key] && section.component}
        </div>
      ))}
    </div>
  );
}
