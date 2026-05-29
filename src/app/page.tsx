"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// ============================================================
// Premium Landing Page
// ============================================================

const FEATURES = [
  {
    icon: "🎯",
    title: "ATS Score Analysis",
    description:
      "Real-time scoring engine analyzes your resume against job descriptions. Get instant feedback on keyword matching, formatting, and readability.",
  },
  {
    icon: "✨",
    title: "AI Bullet Enhancer",
    description:
      "Transform weak bullet points into powerful achievement statements using the proven X-Y-Z formula with quantifiable metrics.",
  },
  {
    icon: "📄",
    title: "5 Premium Templates",
    description:
      "Professional, ATS-optimized templates designed for every career level — from technical roles to executive positions.",
  },
  {
    icon: "🔄",
    title: "Real-Time Preview",
    description:
      "Split-screen editor with instant live preview. See changes as you type, exactly how recruiters will see your resume.",
  },
  {
    icon: "📊",
    title: "Keyword Matching",
    description:
      "Paste any job description and see exactly which keywords are present or missing from your resume.",
  },
  {
    icon: "⬇️",
    title: "PDF Export",
    description:
      "Export pixel-perfect PDFs with selectable text, active hyperlinks, and ATS-parseable formatting.",
  },
];

const STATS = [
  { value: "97%", label: "ATS Parse Rate" },
  { value: "5", label: "Premium Templates" },
  { value: "∞", label: "Free Forever" },
  { value: "<1s", label: "Live Preview" },
];

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % FEATURES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg-primary)",
        overflow: "hidden",
      }}
    >
      {/* Ambient background effects */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-20%",
            left: "20%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: "float 8s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-10%",
            right: "10%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: "float 10s ease-in-out infinite 2s",
          }}
        />
      </div>

      {/* ============================================================
          Navigation Bar
          ============================================================ */}
      <nav
        className="glass"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "16px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: "var(--accent-gradient)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
              fontWeight: 800,
              color: "white",
            }}
          >
            V
          </div>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "1.2rem",
            }}
          >
            Viral<span style={{ color: "var(--accent-primary)" }}>Resume</span>
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Link href="/builder" className="btn-primary">
            Start Building →
          </Link>
        </div>
      </nav>

      {/* ============================================================
          Hero Section
          ============================================================ */}
      <section
        className="animate-fade-in"
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "160px 32px 80px",
          textAlign: "center",
        }}
      >
        {/* Badge */}
        <div
          className="glass"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 20px",
            borderRadius: "100px",
            fontSize: "0.85rem",
            color: "var(--text-secondary)",
            marginBottom: "32px",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "var(--success)",
              boxShadow: "0 0 8px var(--success)",
            }}
          />
          AI-Powered • ATS-Optimized • Free Forever
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            marginBottom: "24px",
          }}
        >
          Build Resumes That
          <br />
          <span className="gradient-text">Beat the ATS</span>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "1.2rem",
            color: "var(--text-secondary)",
            maxWidth: "640px",
            margin: "0 auto 48px",
            lineHeight: 1.7,
          }}
        >
          Stop getting filtered out. Our AI analyzes your resume in real-time,
          matches keywords to job descriptions, and crafts powerful bullet points
          that land interviews.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/builder"
            className="btn-primary"
            style={{
              padding: "16px 36px",
              fontSize: "1.05rem",
              borderRadius: "var(--radius-lg)",
              boxShadow: "0 4px 24px rgba(99, 102, 241, 0.3)",
            }}
          >
            Build Your Resume — Free
          </Link>
          <a
            href="#features"
            className="btn-secondary"
            style={{
              padding: "16px 36px",
              fontSize: "1.05rem",
              borderRadius: "var(--radius-lg)",
            }}
          >
            See Features
          </a>
        </div>

        {/* Stats Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "2px",
            maxWidth: "700px",
            margin: "80px auto 0",
            background: "var(--border-subtle)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
          }}
        >
          {STATS.map((stat, i) => (
            <div
              key={i}
              className="animate-slide-up"
              style={{
                background: "var(--bg-card)",
                padding: "28px 16px",
                animationDelay: `${i * 0.1}s`,
                animationFillMode: "both",
              }}
            >
              <div
                className="gradient-text"
                style={{
                  fontSize: "2rem",
                  fontWeight: 800,
                  fontFamily: "var(--font-display)",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "var(--text-muted)",
                  marginTop: "4px",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          Features Section
          ============================================================ */}
      <section
        id="features"
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "80px 32px 120px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              fontWeight: 700,
              marginBottom: "16px",
            }}
          >
            Everything You Need to{" "}
            <span className="gradient-text">Land Interviews</span>
          </h2>
          <p
            style={{
              fontSize: "1.1rem",
              color: "var(--text-secondary)",
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            A complete toolkit designed to make your resume stand out to both ATS
            systems and human recruiters.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "20px",
          }}
        >
          {FEATURES.map((feature, i) => (
            <div
              key={i}
              className="card animate-slide-up"
              style={{
                padding: "32px",
                animationDelay: `${i * 0.08}s`,
                animationFillMode: "both",
                cursor: "pointer",
                borderColor:
                  activeFeature === i
                    ? "var(--border-accent)"
                    : "var(--border-subtle)",
                boxShadow:
                  activeFeature === i ? "var(--shadow-glow)" : "none",
              }}
              onMouseEnter={() => setActiveFeature(i)}
            >
              <div
                style={{
                  fontSize: "2rem",
                  marginBottom: "16px",
                  width: "56px",
                  height: "56px",
                  borderRadius: "var(--radius-md)",
                  background: "var(--bg-tertiary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {feature.icon}
              </div>
              <h3
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 600,
                  marginBottom: "10px",
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          CTA Section
          ============================================================ */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "800px",
          margin: "0 auto",
          padding: "0 32px 120px",
          textAlign: "center",
        }}
      >
        <div
          className="card"
          style={{
            padding: "60px 40px",
            background:
              "linear-gradient(135deg, var(--bg-card) 0%, var(--bg-tertiary) 100%)",
            borderColor: "var(--border-accent)",
          }}
        >
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: 700,
              marginBottom: "16px",
            }}
          >
            Ready to Build Your{" "}
            <span className="gradient-text">Perfect Resume</span>?
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "1.05rem",
              marginBottom: "32px",
              maxWidth: "480px",
              margin: "0 auto 32px",
            }}
          >
            No sign-up required. Start building with our sample resume or import
            your own. Completely free.
          </p>
          <Link
            href="/builder"
            className="btn-primary"
            style={{
              padding: "16px 40px",
              fontSize: "1.1rem",
              borderRadius: "var(--radius-lg)",
              boxShadow: "0 4px 24px rgba(99, 102, 241, 0.3)",
            }}
          >
            Launch Resume Builder →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--border-subtle)",
          padding: "32px",
          textAlign: "center",
          color: "var(--text-muted)",
          fontSize: "0.85rem",
        }}
      >
        Built with ❤️ — ViralResume is free and open source
      </footer>
    </div>
  );
}
