"use client";

import { useResumeStore } from "@/store/resumeStore";
import { TemplateId } from "@/types/resume";

// ============================================================
// Template configuration
// ============================================================
const TEMPLATES: {
  id: TemplateId;
  name: string;
  description: string;
  badge: string;
  preview: string; // emoji-art mini preview
  features: string[];
}[] = [
  {
    id: "ats-standard",
    name: "ATS Standard",
    badge: "Most Popular",
    description: "Clean single-column layout optimized to pass 99% of ATS scanners.",
    preview: "standard",
    features: ["Single column", "ATS-optimized", "Classic layout", "All sections"],
  },
  {
    id: "modern-minimalist",
    name: "Modern Minimalist",
    badge: "Trending",
    description: "Two-column with a dark sidebar. Stands out while remaining professional.",
    preview: "sidebar",
    features: ["Dark sidebar", "Two-column", "Visual hierarchy", "Tech-forward"],
  },
  {
    id: "executive",
    name: "Executive",
    badge: "Senior Roles",
    description: "Bold header with premium styling. Perfect for leadership positions.",
    preview: "executive",
    features: ["Bold header", "Premium look", "Two-column skills", "Gravitas"],
  },
  {
    id: "technical",
    name: "Technical",
    badge: "Developers",
    description: "Skills-first layout with code-like aesthetics for engineering roles.",
    preview: "technical",
    features: ["Skills-first", "Code aesthetic", "Clean lines", "GitHub-friendly"],
  },
  {
    id: "creative",
    name: "Creative",
    badge: "Design Roles",
    description: "Vibrant accent header with sidebar layout for creative professionals.",
    preview: "creative",
    features: ["Accent header", "Two-column", "Sidebar skills", "Eye-catching"],
  },
  {
    id: "infographic",
    name: "Infographic",
    badge: "Modern",
    description: "Highly visual layout featuring skill bars, timelines, and graphic elements.",
    preview: "infographic",
    features: ["Skill bars", "Visual elements", "Modern aesthetic", "Stand out"],
  },
];

// ============================================================
// Template mini-preview (inline SVG-style previews)
// ============================================================
function TemplateThumbnail({ type, accentColor }: { type: string; accentColor: string }) {
  const bg = "#fff";
  const line = "#ddd";
  const text = "#888";
  const accent = accentColor;

  if (type === "standard") {
    return (
      <svg viewBox="0 0 120 155" style={{ width: "100%", height: "100%", borderRadius: "2px" }}>
        <rect width="120" height="155" fill={bg} />
        {/* Header */}
        <rect x="20" y="10" width="80" height="7" rx="2" fill={accent} opacity="0.9" />
        <rect x="30" y="20" width="60" height="3" rx="1" fill={text} />
        <rect x="10" y="32" width="100" height="1" fill={accent} />
        {/* Content lines */}
        {[40, 48, 55, 63, 71, 79, 90, 98, 105, 113, 124, 132].map((y, i) => (
          <rect key={i} x="10" y={y} width={i % 3 === 0 ? 30 : i % 3 === 1 ? 90 : 75} height="3" rx="1" fill={i % 3 === 0 ? text : line} opacity={i % 3 === 0 ? 1 : 0.7} />
        ))}
      </svg>
    );
  }

  if (type === "sidebar") {
    return (
      <svg viewBox="0 0 120 155" style={{ width: "100%", height: "100%", borderRadius: "2px" }}>
        <rect width="120" height="155" fill={bg} />
        {/* Sidebar */}
        <rect width="36" height="155" fill="#1a1a2e" />
        <rect x="6" y="10" width="24" height="16" rx="8" fill={accent} opacity="0.8" />
        <rect x="6" y="30" width="24" height="3" rx="1" fill="#fff" opacity="0.8" />
        {[38, 44, 50, 60, 66, 72, 78, 90, 96, 102].map((y, i) => (
          <rect key={i} x="6" y={y} width={18 + (i % 2) * 6} height="2" rx="1" fill="#aaa" opacity="0.6" />
        ))}
        {/* Main content */}
        <rect x="44" y="10" width="66" height="5" rx="1" fill={accent} opacity="0.3" />
        {[20, 28, 35, 44, 52, 59, 67, 75, 86, 94, 101, 112, 120].map((y, i) => (
          <rect key={i} x="44" y={y} width={i % 4 === 0 ? 30 : 60 - (i % 2) * 10} height="3" rx="1" fill={i % 4 === 0 ? accent : line} opacity={i % 4 === 0 ? 0.7 : 0.6} />
        ))}
      </svg>
    );
  }

  if (type === "executive") {
    return (
      <svg viewBox="0 0 120 155" style={{ width: "100%", height: "100%", borderRadius: "2px" }}>
        <rect width="120" height="155" fill={bg} />
        {/* Dark header */}
        <rect width="120" height="35" fill="#111" />
        <rect x="15" y="8" width="90" height="8" rx="2" fill="#fff" opacity="0.9" />
        <rect x="25" y="20" width="70" height="4" rx="1" fill={accent} />
        <rect x="15" y="27" width="90" height="2" rx="1" fill="#fff" opacity="0.3" />
        {/* Accent bar */}
        <rect y="35" width="120" height="3" fill={accent} />
        {/* Content */}
        {[44, 52, 60, 69, 77, 85, 93, 104, 112, 120, 131, 139].map((y, i) => (
          <rect key={i} x="10" y={y} width={i % 3 === 0 ? 35 : i % 3 === 1 ? 90 : 70} height="3" rx="1" fill={i % 3 === 0 ? accent : line} opacity={i % 3 === 0 ? 0.8 : 0.6} />
        ))}
      </svg>
    );
  }

  if (type === "technical") {
    return (
      <svg viewBox="0 0 120 155" style={{ width: "100%", height: "100%", borderRadius: "2px" }}>
        <rect width="120" height="155" fill={bg} />
        {/* Left accent border */}
        <rect x="0" y="8" width="3" height="25" fill={accent} />
        <rect x="8" y="10" width="60" height="7" rx="1" fill="#111" opacity="0.8" />
        <rect x="8" y="20" width="40" height="3" rx="1" fill={accent} opacity="0.7" />
        <rect x="8" y="27" width="80" height="2" rx="1" fill={line} />
        {/* Sections with left border */}
        {[38, 55, 82, 110].map((y, si) => (
          <g key={si}>
            <rect x="8" y={y} width="50" height="3" rx="1" fill={accent} opacity="0.6" />
            <rect x="12" y={y + 6} width="2" height={12} fill={accent} opacity="0.3" />
            {[8, 13, 18].map((dy, i) => (
              <rect key={i} x="18" y={y + dy - 2} width={60 - i * 10} height="2" rx="1" fill={line} opacity="0.7" />
            ))}
          </g>
        ))}
      </svg>
    );
  }

  if (type === "creative") {
    return (
      <svg viewBox="0 0 120 155" style={{ width: "100%", height: "100%", borderRadius: "2px" }}>
        <rect width="120" height="155" fill={bg} />
        {/* Bold accent header */}
        <rect width="120" height="32" fill={accent} />
        <rect x="8" y="8" width="70" height="8" rx="2" fill="#fff" opacity="0.95" />
        <rect x="8" y="20" width="50" height="4" rx="1" fill="#fff" opacity="0.7" />
        {/* Two-column */}
        <rect x="82" y="40" width="1" height="110" fill={line} opacity="0.5" />
        {/* Main column */}
        {[40, 48, 56, 65, 73, 81, 89, 100, 108, 116, 127, 135].map((y, i) => (
          <rect key={i} x="8" y={y} width={i % 4 === 0 ? 30 : 65 - (i % 2) * 10} height="3" rx="1" fill={i % 4 === 0 ? accent : line} opacity={i % 4 === 0 ? 0.7 : 0.5} />
        ))}
        {/* Sidebar */}
        {[40, 48, 56, 65, 73, 81, 90, 98, 106].map((y, i) => (
          <rect key={i} x="88" y={y} width={22 - (i % 2) * 5} height="2" rx="1" fill={i % 3 === 0 ? accent : line} opacity="0.5" />
        ))}
      </svg>
    );
  }

  if (type === "infographic") {
    return (
      <svg viewBox="0 0 120 155" style={{ width: "100%", height: "100%", borderRadius: "2px" }}>
        <rect width="120" height="155" fill={bg} />
        {/* Header with circular avatar placement & title */}
        <circle cx="25" cy="25" r="12" fill={accent} opacity="0.2" />
        <circle cx="25" cy="25" r="10" fill={accent} opacity="0.8" />
        <rect x="45" y="15" width="60" height="7" rx="2" fill="#111" />
        <rect x="45" y="26" width="40" height="3" rx="1" fill={accent} />
        
        {/* Left column (Skills as bars) */}
        <rect x="8" y="45" width="30" height="3" rx="1" fill={accent} />
        {[55, 65, 75, 85].map((y, i) => (
          <g key={y}>
            <rect x="8" y={y} width="15" height="2" fill={line} />
            <rect x="8" y={y + 3} width="35" height="4" rx="2" fill={line} opacity="0.3" />
            <rect x="8" y={y + 3} width={20 + (i * 5)} height="4" rx="2" fill={accent} />
          </g>
        ))}

        {/* Right column (Experience as a timeline) */}
        <rect x="55" y="45" width="40" height="3" rx="1" fill={accent} />
        <rect x="58" y="55" width="2" height="60" fill={line} opacity="0.5" />
        {[55, 80, 105].map((y, i) => (
          <g key={y}>
            <circle cx="59" cy={y + 2} r="3" fill={accent} />
            <rect x="66" y={y} width="30" height="3" rx="1" fill="#333" />
            <rect x="66" y={y + 5} width="20" height="2" rx="1" fill={line} />
            <rect x="66" y={y + 9} width="45" height="2" rx="1" fill={line} opacity="0.6" />
            <rect x="66" y={y + 13} width="40" height="2" rx="1" fill={line} opacity="0.6" />
          </g>
        ))}
      </svg>
    );
  }

  return null;
}

// ============================================================
// Color Swatch
// ============================================================
const ACCENT_COLORS = [
  { label: "Indigo",  value: "#6366f1" },
  { label: "Blue",    value: "#2563eb" },
  { label: "Violet",  value: "#7c3aed" },
  { label: "Teal",    value: "#0d9488" },
  { label: "Emerald", value: "#059669" },
  { label: "Rose",    value: "#e11d48" },
  { label: "Orange",  value: "#ea580c" },
  { label: "Amber",   value: "#d97706" },
  { label: "Slate",   value: "#475569" },
  { label: "Black",   value: "#1a1a1a" },
];

// ============================================================
// Main TemplateSelector Component
// ============================================================
export default function TemplateSelector() {
  const { activeTemplate, setActiveTemplate, accentColor, setAccentColor } = useResumeStore();

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--bg-primary)" }}>
      {/* Header */}
      <div style={{
        padding: "16px 20px", borderBottom: "1px solid var(--border-subtle)",
        background: "var(--bg-secondary)", flexShrink: 0,
      }}>
        <h2 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: "4px" }}>🎨 Template Gallery</h2>
        <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
          Choose a template and accent color — changes apply instantly.
        </p>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
        {/* Accent color picker */}
        <div style={{ marginBottom: "20px" }}>
          <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Accent Color
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {ACCENT_COLORS.map((c) => (
              <button
                key={c.value}
                onClick={() => setAccentColor(c.value)}
                title={c.label}
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: c.value,
                  border: accentColor === c.value ? `3px solid white` : "3px solid transparent",
                  boxShadow: accentColor === c.value ? `0 0 0 2px ${c.value}` : "none",
                  transition: "all 0.15s ease",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              />
            ))}
            {/* Custom color */}
            <label title="Custom color" style={{ cursor: "pointer" }}>
              <div style={{
                width: "28px", height: "28px", borderRadius: "50%",
                border: "2px dashed var(--border-default)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "14px", color: "var(--text-muted)",
                transition: "all 0.15s",
              }}>
                +
              </div>
              <input
                type="color"
                value={accentColor}
                onChange={e => setAccentColor(e.target.value)}
                style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
              />
            </label>
          </div>
          <div style={{ marginTop: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "16px", height: "16px", borderRadius: "4px", background: accentColor, flexShrink: 0 }} />
            <code style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{accentColor}</code>
          </div>
        </div>

        {/* Templates grid */}
        <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
          Templates
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {TEMPLATES.map((tpl) => {
            const isActive = activeTemplate === tpl.id;
            return (
              <button
                key={tpl.id}
                onClick={() => setActiveTemplate(tpl.id)}
                style={{
                  display: "flex",
                  gap: "14px",
                  padding: "14px",
                  borderRadius: "var(--radius-md)",
                  border: `2px solid ${isActive ? accentColor : "var(--border-subtle)"}`,
                  background: isActive ? `${accentColor}10` : "var(--bg-card)",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.2s ease",
                  boxShadow: isActive ? `0 0 20px ${accentColor}20` : "none",
                }}
              >
                {/* Thumbnail */}
                <div style={{
                  width: "72px",
                  height: "92px",
                  flexShrink: 0,
                  borderRadius: "3px",
                  overflow: "hidden",
                  border: `1px solid ${isActive ? accentColor + "40" : "var(--border-subtle)"}`,
                  background: "white",
                }}>
                  <TemplateThumbnail type={tpl.preview} accentColor={accentColor} />
                </div>

                {/* Info */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                    <span style={{ fontWeight: 700, fontSize: "0.9rem", color: isActive ? accentColor : "var(--text-primary)" }}>
                      {tpl.name}
                    </span>
                    <span style={{
                      fontSize: "0.65rem", fontWeight: 600, padding: "1px 7px",
                      borderRadius: "100px",
                      background: isActive ? `${accentColor}20` : "var(--bg-tertiary)",
                      color: isActive ? accentColor : "var(--text-muted)",
                    }}>
                      {tpl.badge}
                    </span>
                    {isActive && (
                      <span style={{
                        marginLeft: "auto", fontSize: "0.65rem", fontWeight: 700,
                        color: accentColor, background: `${accentColor}15`,
                        padding: "2px 8px", borderRadius: "100px",
                      }}>
                        ✓ Active
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", lineHeight: 1.5, marginBottom: "8px" }}>
                    {tpl.description}
                  </p>
                  <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                    {tpl.features.map((f) => (
                      <span key={f} style={{
                        fontSize: "0.65rem", padding: "1px 7px",
                        borderRadius: "100px",
                        background: "var(--bg-tertiary)",
                        color: "var(--text-muted)",
                        border: "1px solid var(--border-subtle)",
                      }}>
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tips */}
        <div style={{
          marginTop: "20px", padding: "14px", borderRadius: "var(--radius-md)",
          background: "var(--bg-card)", border: "1px solid var(--border-subtle)",
        }}>
          <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "6px" }}>
            💡 Template Tips
          </div>
          <ul style={{ paddingLeft: "14px", listStyle: "disc" }}>
            {[
              "ATS Standard works best for corporate, finance, and traditional industries.",
              "Technical is ideal for software engineers and data scientists.",
              "Executive suits senior management, director, and VP-level roles.",
              "Creative works well for design, marketing, and media positions.",
              "Modern Minimalist is versatile — works across most industries.",
            ].map((tip, i) => (
              <li key={i} style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginBottom: "3px", lineHeight: 1.5 }}>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
