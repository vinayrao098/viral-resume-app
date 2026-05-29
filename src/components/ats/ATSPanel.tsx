"use client";

import { useState, useCallback } from "react";
import type { ReactNode } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { ATSReport } from "@/types/resume";
import { analyzeResume } from "@/utils/atsEngine";

// ============================================================
// Score Ring Component
// ============================================================
function ScoreRing({ score, size = 100, strokeWidth = 8, color }: {
  score: number; size?: number; strokeWidth?: number; color: string;
}) {
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--bg-tertiary)" strokeWidth={strokeWidth} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color}
        strokeWidth={strokeWidth} strokeDasharray={circumference}
        strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.8s ease" }}
      />
    </svg>
  );
}

function scoreColor(score: number): string {
  if (score >= 80) return "#22c55e";
  if (score >= 60) return "#f59e0b";
  return "#ef4444";
}

// ============================================================
// Sub-section component
// ============================================================
function ATSSection({ title, score, children }: { title: string; score: number; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  const color = scoreColor(score);

  return (
    <div style={{ marginBottom: "12px", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", overflow: "hidden" }}>
      <div
        onClick={() => setOpen(o => !o)}
        style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "12px 16px", cursor: "pointer", background: "var(--bg-card)",
          transition: "background 0.15s",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "50%", position: "relative",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <ScoreRing score={score} size={32} strokeWidth={4} color={color} />
            <span style={{ position: "absolute", fontSize: "7px", fontWeight: 700, color }}>{score}</span>
          </div>
          <span style={{ fontWeight: 600, fontSize: "0.85rem" }}>{title}</span>
        </div>
        <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▼</span>
      </div>
      {open && (
        <div style={{ padding: "12px 16px", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-subtle)" }}>
          {children}
        </div>
      )}
    </div>
  );
}

// ============================================================
// Keyword badge
// ============================================================
function Badge({ label, type }: { label: string; type: "matched" | "missing" | "weak" | "strong" }) {
  const colors: Record<string, [string, string]> = {
    matched: ["rgba(34,197,94,0.1)", "#22c55e"],
    missing: ["rgba(239,68,68,0.1)", "#ef4444"],
    strong: ["rgba(34,197,94,0.1)", "#22c55e"],
    weak: ["rgba(245,158,11,0.1)", "#f59e0b"],
  };
  const [bg, col] = colors[type];

  return (
    <span style={{
      display: "inline-flex", alignItems: "center", padding: "2px 8px", margin: "2px",
      borderRadius: "100px", fontSize: "0.7rem", fontWeight: 500,
      background: bg, color: col, border: `1px solid ${col}33`,
    }}>
      {label}
    </span>
  );
}

// ============================================================
// Main ATSPanel
// ============================================================
export default function ATSPanel() {
  const { resumeData, atsReport, setAtsReport, jobDescription, setJobDescription } = useResumeStore();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = useCallback(() => {
    setIsAnalyzing(true);
    // Small timeout to allow UI to show loading state
    setTimeout(() => {
      const report = analyzeResume(resumeData, jobDescription);
      setAtsReport(report);
      setIsAnalyzing(false);
    }, 600);
  }, [resumeData, jobDescription, setAtsReport]);

  const report: ATSReport | null = atsReport;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--bg-primary)" }}>
      {/* Header */}
      <div style={{
        padding: "16px 20px", borderBottom: "1px solid var(--border-subtle)",
        background: "var(--bg-secondary)", flexShrink: 0,
      }}>
        <h2 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: "4px" }}>🎯 ATS Score Analyzer</h2>
        <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
          Paste a job description to get a match score and optimization tips
        </p>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
        {/* Job Description input */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Job Description
          </label>
          <textarea
            className="input-field"
            value={jobDescription}
            onChange={e => setJobDescription(e.target.value)}
            placeholder="Paste the job description here to analyze keyword match, required skills, and ATS compatibility..."
            rows={6}
            style={{ resize: "vertical", minHeight: "120px", fontSize: "0.8rem" }}
          />
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="btn-primary"
            style={{ marginTop: "10px", width: "100%", justifyContent: "center", opacity: isAnalyzing ? 0.7 : 1 }}
          >
            {isAnalyzing ? (
              <>⏳ Analyzing…</>
            ) : (
              <>🎯 Analyze My Resume</>
            )}
          </button>
        </div>

        {/* Tip when no JD provided */}
        {!report && !isAnalyzing && (
          <div style={{
            padding: "20px",
            borderRadius: "var(--radius-md)",
            background: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
            textAlign: "center",
          }}>
            <div style={{ fontSize: "2rem", marginBottom: "8px" }}>📊</div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Paste a job description above and click <strong>Analyze</strong> to get your ATS score, keyword gaps, and bullet point feedback.
            </p>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "8px" }}>
              Works 100% client-side — no data is ever sent to a server.
            </p>
          </div>
        )}

        {/* Analysis results */}
        {report && (
          <div className="animate-fade-in">
            {/* Overall Score */}
            <div style={{
              display: "flex", alignItems: "center", gap: "24px",
              padding: "20px", marginBottom: "16px",
              background: "var(--bg-card)", borderRadius: "var(--radius-lg)",
              border: "1px solid var(--border-accent)",
              boxShadow: "var(--shadow-glow)",
            }}>
              <div style={{ position: "relative", flexShrink: 0 }}>
                <ScoreRing score={report.overallScore} size={80} strokeWidth={7} color={scoreColor(report.overallScore)} />
                <div style={{
                  position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ fontSize: "1.2rem", fontWeight: 800, color: scoreColor(report.overallScore) }}>
                    {report.overallScore}
                  </span>
                  <span style={{ fontSize: "0.55rem", color: "var(--text-muted)", fontWeight: 600 }}>/ 100</span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "4px" }}>
                  {report.overallScore >= 80 ? "🚀 Strong Match!" : report.overallScore >= 60 ? "⚠️ Needs Work" : "🔴 Low Match"}
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                  {report.overallScore >= 80
                    ? "Your resume is well-optimized. Apply with confidence."
                    : report.overallScore >= 60
                    ? "Good start, but there are keyword and content gaps to fill."
                    : "Significant improvements needed to pass ATS filters."}
                </p>
              </div>
            </div>

            {/* Score breakdown cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "16px" }}>
              {[
                { label: "Keywords", score: report.keywordMatch.score },
                { label: "Formatting", score: report.formatting.score },
                { label: "Bullet Strength", score: report.bulletStrength.score },
                { label: "Completeness", score: report.sectionCompleteness.score },
              ].map((item) => (
                <div key={item.label} style={{
                  padding: "12px 14px", background: "var(--bg-card)", borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-subtle)", textAlign: "center",
                }}>
                  <div style={{ fontSize: "1.2rem", fontWeight: 800, color: scoreColor(item.score), marginBottom: "2px" }}>
                    {item.score}
                  </div>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{item.label}</div>
                </div>
              ))}
            </div>

            {/* Keyword Matching */}
            <ATSSection title="Keyword Match" score={report.keywordMatch.score}>
              {report.keywordMatch.matched.length > 0 && (
                <div style={{ marginBottom: "10px" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 600, color: "#22c55e", marginBottom: "4px" }}>✅ Found ({report.keywordMatch.matched.length})</div>
                  <div>{report.keywordMatch.matched.map(kw => <Badge key={kw} label={kw} type="matched" />)}</div>
                </div>
              )}
              {report.keywordMatch.missing.length > 0 && (
                <div>
                  <div style={{ fontSize: "0.72rem", fontWeight: 600, color: "#ef4444", marginBottom: "4px" }}>❌ Missing ({report.keywordMatch.missing.length})</div>
                  <div>{report.keywordMatch.missing.map(kw => <Badge key={kw} label={kw} type="missing" />)}</div>
                  <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "8px" }}>
                    💡 Add these naturally to your summary, bullet points, or skills section.
                  </p>
                </div>
              )}
              {report.keywordMatch.matched.length === 0 && report.keywordMatch.missing.length === 0 && (
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>No job description provided — add one above for keyword analysis.</p>
              )}
            </ATSSection>

            {/* Formatting */}
            <ATSSection title="Formatting & Structure" score={report.formatting.score}>
              {report.formatting.passed.map(p => (
                <div key={p} style={{ fontSize: "0.78rem", color: "#22c55e", marginBottom: "3px" }}>✅ {p}</div>
              ))}
              {report.formatting.issues.map(i => (
                <div key={i} style={{ fontSize: "0.78rem", color: "#ef4444", marginBottom: "3px" }}>❌ {i}</div>
              ))}
            </ATSSection>

            {/* Bullet Strength */}
            <ATSSection title="Bullet Point Strength" score={report.bulletStrength.score}>
              {report.bulletStrength.strong.length > 0 && (
                <div style={{ marginBottom: "10px" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 600, color: "#22c55e", marginBottom: "4px" }}>✅ Strong bullets</div>
                  {report.bulletStrength.strong.map((b, i) => (
                    <div key={i} style={{ fontSize: "0.75rem", color: "var(--text-secondary)", padding: "4px 8px", background: "rgba(34,197,94,0.05)", borderRadius: "4px", marginBottom: "3px" }}>
                      {b}
                    </div>
                  ))}
                </div>
              )}
              {report.bulletStrength.weak.length > 0 && (
                <div style={{ marginBottom: "10px" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 600, color: "#f59e0b", marginBottom: "4px" }}>⚠️ Weak bullets to improve</div>
                  {report.bulletStrength.weak.map((b, i) => (
                    <div key={i} style={{ fontSize: "0.75rem", color: "var(--text-secondary)", padding: "4px 8px", background: "rgba(245,158,11,0.05)", borderRadius: "4px", marginBottom: "3px" }}>
                      {b}
                    </div>
                  ))}
                </div>
              )}
              {report.bulletStrength.suggestions.length > 0 && (
                <div>
                  <div style={{ fontSize: "0.72rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: "4px" }}>💡 Suggestions</div>
                  {report.bulletStrength.suggestions.map((s, i) => (
                    <div key={i} style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginBottom: "3px" }}>• {s}</div>
                  ))}
                </div>
              )}
              {report.bulletStrength.weak.length === 0 && report.bulletStrength.strong.length === 0 && (
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>No experience bullets found yet. Add your work experience to get bullet analysis.</p>
              )}
            </ATSSection>

            {/* Section Completeness */}
            <ATSSection title="Section Completeness" score={report.sectionCompleteness.score}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px" }}>
                {report.sectionCompleteness.present.map(s => (
                  <div key={s} style={{ fontSize: "0.75rem", color: "#22c55e" }}>✅ {s}</div>
                ))}
                {report.sectionCompleteness.missing.map(s => (
                  <div key={s} style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>○ {s}</div>
                ))}
              </div>
            </ATSSection>

            {/* Readability */}
            <ATSSection title="Readability" score={report.readability.score}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                <span style={{
                  padding: "3px 10px", borderRadius: "100px", fontSize: "0.72rem", fontWeight: 600,
                  background: `${scoreColor(report.readability.score)}20`,
                  color: scoreColor(report.readability.score),
                }}>
                  {report.readability.level}
                </span>
              </div>
              <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                {report.readability.suggestion}
              </p>
            </ATSSection>
          </div>
        )}
      </div>
    </div>
  );
}
