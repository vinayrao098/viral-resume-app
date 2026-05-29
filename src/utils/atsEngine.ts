import { ResumeData, ATSReport } from '@/types/resume';

// ============================================================
// ATS Scoring Engine
// Rule-based analysis + keyword matching against job description
// ============================================================

// Common weak action verbs to flag
const WEAK_VERBS = [
  'helped', 'assisted', 'worked on', 'was responsible for',
  'handled', 'did', 'made', 'used', 'participated in',
];

// Strong power verbs preferred by ATS systems
const POWER_VERBS = [
  'achieved', 'accelerated', 'architected', 'automated', 'built',
  'championed', 'consolidated', 'delivered', 'designed', 'developed',
  'drove', 'eliminated', 'engineered', 'established', 'executed',
  'generated', 'implemented', 'improved', 'increased', 'introduced',
  'launched', 'led', 'managed', 'mentored', 'migrated',
  'negotiated', 'optimized', 'orchestrated', 'pioneered', 'reduced',
  'redesigned', 'revamped', 'scaled', 'spearheaded', 'streamlined',
  'strengthened', 'surpassed', 'transformed', 'tripled', 'upgraded',
];

// Extract keywords from job description
function extractKeywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s\+\#\.\/\-]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 2);

  // Also extract multi-word phrases (bigrams)
  const phrases: string[] = [];
  for (let i = 0; i < words.length - 1; i++) {
    phrases.push(`${words[i]} ${words[i + 1]}`);
  }

  // Common tech/skill patterns
  const techPatterns = /\b(react|angular|vue|next\.?js|node\.?js|python|java|typescript|javascript|aws|gcp|azure|docker|kubernetes|sql|nosql|mongodb|postgresql|redis|graphql|rest|api|ci\/cd|agile|scrum|machine learning|deep learning|data science|html|css|git|linux|terraform|figma|jira)\b/gi;
  const techMatches = text.match(techPatterns) || [];

  const unique = new Set([
    ...words.filter((w) => w.length > 3),
    ...techMatches.map((t) => t.toLowerCase()),
  ]);

  return Array.from(unique);
}

// Get all text from resume
function getResumeText(resume: ResumeData): string {
  const parts: string[] = [
    resume.personalInfo.title,
    resume.summary,
    ...resume.experience.flatMap((e) => [e.position, e.company, ...e.bullets]),
    ...resume.education.map((e) => `${e.degree} ${e.fieldOfStudy} ${e.institution}`),
    ...resume.skills.flatMap((s) => [s.category, ...s.keywords]),
    ...resume.projects.flatMap((p) => [p.name, p.role, ...p.bullets]),
    ...resume.certifications.map((c) => `${c.name} ${c.issuer}`),
    ...resume.interests,
  ];
  return parts.join(' ').toLowerCase();
}

// Analyze keyword match
function analyzeKeywords(
  resume: ResumeData,
  jobDescription: string
): ATSReport['keywordMatch'] {
  const jdKeywords = extractKeywords(jobDescription);
  const resumeText = getResumeText(resume);

  const matched: string[] = [];
  const missing: string[] = [];

  jdKeywords.forEach((keyword) => {
    if (resumeText.includes(keyword)) {
      matched.push(keyword);
    } else {
      missing.push(keyword);
    }
  });

  // Deduplicate
  const uniqueMatched = [...new Set(matched)].slice(0, 30);
  const uniqueMissing = [...new Set(missing)]
    .filter((m) => m.length > 3)
    .slice(0, 20);

  const total = uniqueMatched.length + uniqueMissing.length;
  const score = total > 0 ? Math.round((uniqueMatched.length / total) * 100) : 50;

  return { score, matched: uniqueMatched, missing: uniqueMissing };
}

// Analyze bullet strength
function analyzeBullets(resume: ResumeData): ATSReport['bulletStrength'] {
  const allBullets = [
    ...resume.experience.flatMap((e) => e.bullets),
    ...resume.projects.flatMap((p) => p.bullets),
  ];

  const weak: string[] = [];
  const strong: string[] = [];
  const suggestions: string[] = [];

  allBullets.forEach((bullet) => {
    const lower = bullet.toLowerCase();
    const hasWeak = WEAK_VERBS.some((v) => lower.startsWith(v));
    const hasStrong = POWER_VERBS.some((v) => lower.startsWith(v));
    const hasMetrics = /\d+%|\$\d|\d+\+|\d+x|\d+ (users|customers|clients|engineers|developers|team)/i.test(bullet);

    if (hasWeak) {
      weak.push(bullet.substring(0, 80) + (bullet.length > 80 ? '...' : ''));
    } else if (hasStrong && hasMetrics) {
      strong.push(bullet.substring(0, 80) + (bullet.length > 80 ? '...' : ''));
    }

    if (!hasMetrics) {
      suggestions.push('Add quantifiable metrics: "' + bullet.substring(0, 50) + '..."');
    }
  });

  const totalBullets = allBullets.length || 1;
  const strongRatio = strong.length / totalBullets;
  const weakPenalty = weak.length / totalBullets;
  const score = Math.min(100, Math.max(0, Math.round((strongRatio * 80 + (1 - weakPenalty) * 20) * 100 / 100)));

  return {
    score: Math.max(score, allBullets.length > 0 ? 30 : 0),
    weak: weak.slice(0, 5),
    strong: strong.slice(0, 5),
    suggestions: suggestions.slice(0, 5),
  };
}

// Analyze formatting
function analyzeFormatting(resume: ResumeData): ATSReport['formatting'] {
  const issues: string[] = [];
  const passed: string[] = [];

  // Check contact info
  if (resume.personalInfo.email) passed.push('Email address present');
  else issues.push('Missing email address');

  if (resume.personalInfo.phone) passed.push('Phone number present');
  else issues.push('Missing phone number');

  if (resume.personalInfo.location) passed.push('Location specified');
  else issues.push('Missing location');

  if (resume.personalInfo.fullName) passed.push('Full name present');
  else issues.push('Missing full name');

  if (resume.personalInfo.linkedin) passed.push('LinkedIn profile included');
  else issues.push('Consider adding LinkedIn profile');

  // Check summary
  if (resume.summary && resume.summary.length > 50) passed.push('Professional summary included');
  else if (resume.summary && resume.summary.length <= 50) issues.push('Professional summary is too short');
  else issues.push('Missing professional summary');

  // Check experience
  if (resume.experience.length >= 2) passed.push('Multiple experience entries');
  else if (resume.experience.length === 1) passed.push('Experience section present');
  else issues.push('No work experience listed');

  // Check skills
  if (resume.skills.length > 0 && resume.skills.some((s) => s.keywords.length > 0)) {
    passed.push('Skills section with keywords');
  } else {
    issues.push('Missing or empty skills section');
  }

  // Check education
  if (resume.education.length > 0) passed.push('Education section present');
  else issues.push('Missing education section');

  const total = issues.length + passed.length || 1;
  const score = Math.round((passed.length / total) * 100);

  return { score, issues, passed };
}

// Analyze readability
function analyzeReadability(resume: ResumeData): ATSReport['readability'] {
  const text = getResumeText(resume);
  const words = text.split(/\s+/).length;
  const sentences = text.split(/[.!?]+/).length;
  const avgWordsPerSentence = words / (sentences || 1);

  let score: number;
  let level: string;
  let suggestion: string;

  if (avgWordsPerSentence <= 15) {
    score = 95;
    level = 'Excellent';
    suggestion = 'Your resume text is concise and easy to scan.';
  } else if (avgWordsPerSentence <= 20) {
    score = 80;
    level = 'Good';
    suggestion = 'Text readability is good. Consider shortening a few longer sentences.';
  } else if (avgWordsPerSentence <= 25) {
    score = 60;
    level = 'Fair';
    suggestion = 'Some sentences are too long. Break them into shorter, more impactful statements.';
  } else {
    score = 40;
    level = 'Needs Improvement';
    suggestion = 'Many sentences are too complex. Simplify for better ATS and recruiter readability.';
  }

  return { score, level, suggestion };
}

// Section completeness
function analyzeSections(resume: ResumeData): ATSReport['sectionCompleteness'] {
  const checks: { name: string; present: boolean }[] = [
    { name: 'Contact Information', present: !!(resume.personalInfo.email && resume.personalInfo.phone) },
    { name: 'Professional Summary', present: resume.summary.length > 20 },
    { name: 'Work Experience', present: resume.experience.length > 0 },
    { name: 'Education', present: resume.education.length > 0 },
    { name: 'Skills', present: resume.skills.some((s) => s.keywords.length > 0) },
    { name: 'Projects', present: resume.projects.length > 0 },
    { name: 'Certifications', present: resume.certifications.length > 0 },
  ];

  const present = checks.filter((c) => c.present).map((c) => c.name);
  const missing = checks.filter((c) => !c.present).map((c) => c.name);
  const score = Math.round((present.length / checks.length) * 100);

  return { score, missing, present };
}

// ============================================================
// Main scoring function
// ============================================================
export function analyzeResume(
  resume: ResumeData,
  jobDescription: string
): ATSReport {
  const keywordMatch = analyzeKeywords(resume, jobDescription);
  const formatting = analyzeFormatting(resume);
  const bulletStrength = analyzeBullets(resume);
  const readability = analyzeReadability(resume);
  const sectionCompleteness = analyzeSections(resume);

  // Weighted overall score
  const overallScore = Math.round(
    keywordMatch.score * 0.30 +
    formatting.score * 0.20 +
    bulletStrength.score * 0.20 +
    readability.score * 0.15 +
    sectionCompleteness.score * 0.15
  );

  return {
    overallScore,
    keywordMatch,
    formatting,
    bulletStrength,
    readability,
    sectionCompleteness,
  };
}
