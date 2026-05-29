import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ResumeData,
  TemplateId,
  SectionConfig,
  ATSReport,
  createSampleResume,
} from '@/types/resume';

// ============================================================
// Undo/Redo history management
// ============================================================
const MAX_HISTORY = 50;

interface HistoryState {
  past: ResumeData[];
  future: ResumeData[];
}

// ============================================================
// Default section configuration
// ============================================================
const defaultSections: SectionConfig[] = [
  { id: 's-1', key: 'personalInfo', label: 'Personal Info', visible: true, order: 0 },
  { id: 's-2', key: 'summary', label: 'Professional Summary', visible: true, order: 1 },
  { id: 's-3', key: 'experience', label: 'Experience', visible: true, order: 2 },
  { id: 's-4', key: 'education', label: 'Education', visible: true, order: 3 },
  { id: 's-5', key: 'skills', label: 'Skills', visible: true, order: 4 },
  { id: 's-6', key: 'projects', label: 'Projects', visible: true, order: 5 },
  { id: 's-7', key: 'certifications', label: 'Certifications', visible: true, order: 6 },
  { id: 's-8', key: 'languages', label: 'Languages', visible: true, order: 7 },
  { id: 's-9', key: 'achievements', label: 'Achievements', visible: false, order: 8 },
  { id: 's-10', key: 'interests', label: 'Interests', visible: true, order: 9 },
];

// ============================================================
// Store interface
// ============================================================
interface ResumeStore {
  // Resume data
  resumeData: ResumeData;
  setResumeData: (data: ResumeData) => void;
  updateField: <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => void;

  // Template
  activeTemplate: TemplateId;
  setActiveTemplate: (id: TemplateId) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;

  // Sections
  sections: SectionConfig[];
  setSections: (sections: SectionConfig[]) => void;
  toggleSectionVisibility: (sectionId: string) => void;
  reorderSections: (startIndex: number, endIndex: number) => void;

  // Undo/Redo
  history: HistoryState;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;

  // ATS
  atsReport: ATSReport | null;
  setAtsReport: (report: ATSReport | null) => void;
  jobDescription: string;
  setJobDescription: (jd: string) => void;

  // UI state
  activeEditorSection: string;
  setActiveEditorSection: (section: string) => void;
  previewZoom: number;
  setPreviewZoom: (zoom: number) => void;
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  // Load sample
  loadSampleResume: () => void;
}

// ============================================================
// Push to undo history helper
// ============================================================
function pushToHistory(history: HistoryState, current: ResumeData): HistoryState {
  const newPast = [...history.past, current];
  if (newPast.length > MAX_HISTORY) newPast.shift();
  return { past: newPast, future: [] };
}

// ============================================================
// Store creation
// ============================================================
export const useResumeStore = create<ResumeStore>()(
  persist(
    (set, get) => ({
      // Resume data - start with sample
      resumeData: createSampleResume(),

      setResumeData: (data) => {
        const current = get().resumeData;
        set({
          resumeData: data,
          history: pushToHistory(get().history, current),
          canUndo: true,
          canRedo: false,
        });
      },

      updateField: (key, value) => {
        const current = get().resumeData;
        const newData = { ...current, [key]: value };
        set({
          resumeData: newData,
          history: pushToHistory(get().history, current),
          canUndo: true,
          canRedo: false,
        });
      },

      // Template
      activeTemplate: 'ats-standard',
      setActiveTemplate: (id) => set({ activeTemplate: id }),
      accentColor: '#2563eb',
      setAccentColor: (color) => set({ accentColor: color }),

      // Sections
      sections: defaultSections,
      setSections: (sections) => set({ sections }),
      toggleSectionVisibility: (sectionId) => {
        const sections = get().sections.map((s) =>
          s.id === sectionId ? { ...s, visible: !s.visible } : s
        );
        set({ sections });
      },
      reorderSections: (startIndex, endIndex) => {
        const sections = [...get().sections];
        const [removed] = sections.splice(startIndex, 1);
        sections.splice(endIndex, 0, removed);
        const reordered = sections.map((s, i) => ({ ...s, order: i }));
        set({ sections: reordered });
      },

      // Undo/Redo
      history: { past: [], future: [] },
      canUndo: false,
      canRedo: false,

      undo: () => {
        const { history, resumeData } = get();
        if (history.past.length === 0) return;
        const previous = history.past[history.past.length - 1];
        const newPast = history.past.slice(0, -1);
        set({
          resumeData: previous,
          history: {
            past: newPast,
            future: [resumeData, ...history.future],
          },
          canUndo: newPast.length > 0,
          canRedo: true,
        });
      },

      redo: () => {
        const { history, resumeData } = get();
        if (history.future.length === 0) return;
        const next = history.future[0];
        const newFuture = history.future.slice(1);
        set({
          resumeData: next,
          history: {
            past: [...history.past, resumeData],
            future: newFuture,
          },
          canUndo: true,
          canRedo: newFuture.length > 0,
        });
      },

      // ATS
      atsReport: null,
      setAtsReport: (report) => set({ atsReport: report }),
      jobDescription: '',
      setJobDescription: (jd) => set({ jobDescription: jd }),

      // UI state
      activeEditorSection: 'personalInfo',
      setActiveEditorSection: (section) => set({ activeEditorSection: section }),
      previewZoom: 100,
      setPreviewZoom: (zoom) => set({ previewZoom: zoom }),
      isSidebarCollapsed: false,
      toggleSidebar: () => set((s) => ({ isSidebarCollapsed: !s.isSidebarCollapsed })),
      isDarkMode: true,
      toggleDarkMode: () => set((s) => ({ isDarkMode: !s.isDarkMode })),

      // Load sample
      loadSampleResume: () => {
        const current = get().resumeData;
        set({
          resumeData: createSampleResume(),
          history: pushToHistory(get().history, current),
          canUndo: true,
          canRedo: false,
        });
      },
    }),
    {
      name: 'viral-resume-storage',
      partialize: (state) => ({
        resumeData: state.resumeData,
        activeTemplate: state.activeTemplate,
        accentColor: state.accentColor,
        sections: state.sections,
        isDarkMode: state.isDarkMode,
        jobDescription: state.jobDescription,
      }),
    }
  )
);
