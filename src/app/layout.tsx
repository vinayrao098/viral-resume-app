import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ViralResume — AI-Powered ATS Resume Builder",
  description:
    "Build stunning, ATS-optimized resumes with AI-powered enhancements. Get real-time scoring, keyword matching, and personalized bullet suggestions that land interviews.",
  keywords: [
    "resume builder",
    "ATS resume",
    "AI resume",
    "resume optimizer",
    "job application",
    "career tools",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
