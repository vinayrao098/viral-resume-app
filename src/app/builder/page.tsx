"use client";

import { useState, useEffect, useCallback } from "react";
import { useResumeStore } from "@/store/resumeStore";
import EditorPanel from "@/components/editor/EditorPanel";
import ResumePreview from "@/components/preview/ResumePreview";
import ATSPanel from "@/components/ats/ATSPanel";
import TemplateSelector from "@/components/templates/TemplateSelector";
import Link from "next/link";

// ============================================================
// Builder Page — Split Screen Editor + Preview
// ============================================================

type RightPanel = "preview" | "ats" | "templates";

export default function BuilderPage() {
  const [mounted, setMounted] = useState(false);
  const [rightPanel, setRightPanel] = useState<RightPanel>("preview");

  const {
    isDarkMode,
    toggleDarkMode,
    canUndo,
    canRedo,
    undo,
    redo,
    previewZoom,
    setPreviewZoom,
  } = useResumeStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      }
      if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === "y" || (e.key === "z" && e.shiftKey))
      ) {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [undo, redo]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  if (!mounted) return null;

  return (
    <div className={isDarkMode ? "" : "light-mode"}>
      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "var(--bg-primary)",
          overflow: "hidden",
        }}
      >
        {/* ============================================================
            Top Toolbar
            ============================================================ */}
        <header
          className="no-print glass"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 16px",
            borderBottom: "1px solid var(--border-subtle)",
            flexShrink: 0,
            zIndex: 50,
          }}
        >
          {/* Left: Logo + back */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Link
              href="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                textDecoration: "none",
              }}
            >
              <div
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "8px",
                  background: "var(--accent-gradient)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  fontWeight: 800,
                  color: "white",
                }}
              >
                V
              </div>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                }}
              >
                Viral
                <span style={{ color: "var(--accent-primary)" }}>Resume</span>
              </span>
            </Link>

            <div
              style={{
                width: "1px",
                height: "20px",
                background: "var(--border-default)",
                margin: "0 4px",
              }}
            />

            {/* Undo/Redo */}
            <button
              onClick={undo}
              disabled={!canUndo}
              className="btn-ghost"
              style={{ opacity: canUndo ? 1 : 0.3, padding: "6px 10px" }}
              title="Undo (Ctrl+Z)"
            >
              ↩
            </button>
            <button
              onClick={redo}
              disabled={!canRedo}
              className="btn-ghost"
              style={{ opacity: canRedo ? 1 : 0.3, padding: "6px 10px" }}
              title="Redo (Ctrl+Y)"
            >
              ↪
            </button>
          </div>

          {/* Center: Panel switcher */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "2px",
              background: "var(--bg-tertiary)",
              borderRadius: "var(--radius-md)",
              padding: "3px",
            }}
          >
            {(
              [
                { key: "preview", label: "📄 Preview" },
                { key: "ats", label: "🎯 ATS Score" },
                { key: "templates", label: "🎨 Templates" },
              ] as { key: RightPanel; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setRightPanel(tab.key)}
                style={{
                  padding: "6px 16px",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  background:
                    rightPanel === tab.key
                      ? "var(--accent-primary)"
                      : "transparent",
                  color:
                    rightPanel === tab.key
                      ? "white"
                      : "var(--text-secondary)",
                  transition: "all 0.2s ease",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Right: Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {/* Zoom control (only when preview is active) */}
            {rightPanel === "preview" && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.8rem",
                  color: "var(--text-muted)",
                }}
              >
                <button
                  className="btn-ghost"
                  style={{ padding: "4px 8px" }}
                  onClick={() => setPreviewZoom(Math.max(50, previewZoom - 10))}
                >
                  −
                </button>
                <span style={{ minWidth: "36px", textAlign: "center" }}>
                  {previewZoom}%
                </span>
                <button
                  className="btn-ghost"
                  style={{ padding: "4px 8px" }}
                  onClick={() =>
                    setPreviewZoom(Math.min(150, previewZoom + 10))
                  }
                >
                  +
                </button>
              </div>
            )}

            <button className="btn-ghost" onClick={toggleDarkMode}>
              {isDarkMode ? "☀️" : "🌙"}
            </button>

            <button className="btn-primary" onClick={handlePrint} style={{ padding: "8px 16px", fontSize: "0.8rem" }}>
              ⬇ Export PDF
            </button>
          </div>
        </header>

        {/* ============================================================
            Split Pane — Editor + Preview/ATS/Templates
            ============================================================ */}
        <div
          style={{
            display: "flex",
            flex: 1,
            overflow: "hidden",
          }}
        >
          {/* Left: Editor */}
          <div
            className="no-print"
            style={{
              width: "480px",
              minWidth: "400px",
              borderRight: "1px solid var(--border-subtle)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              background: "var(--bg-secondary)",
            }}
          >
            <EditorPanel />
          </div>

          {/* Right: Dynamic Panel */}
          <div
            style={{
              flex: 1,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {rightPanel === "preview" && <ResumePreview />}
            {rightPanel === "ats" && <ATSPanel />}
            {rightPanel === "templates" && <TemplateSelector />}
          </div>
        </div>
      </div>
    </div>
  );
}
