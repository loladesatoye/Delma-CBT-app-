import React from 'react';
import type { ExamPhase } from '../types/exam';

interface HeaderProps {
  phase: ExamPhase;
  onOpenGuide: () => void;
  onNavigateHome: () => void;
  onScrollToSection: (sectionId: string) => void;
  onRequestSubmit: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  phase,
  onOpenGuide,
  onNavigateHome,
  onScrollToSection,
  onRequestSubmit,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="cursor-pointer whitespace-nowrap shrink-0 text-left font-display text-lg font-bold tracking-tight text-[#123c69] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123c69]"
        >
          My School CBT Portal
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
        >
          {phase === 'login' ? (
            <>
              <button
                type="button"
                onClick={() => onScrollToSection('registration-panel')}
                className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#123c69] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123c69]"
              >
                Registration
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('subjects-directory')}
                className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#123c69] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123c69]"
              >
                Subjects
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('exam-standards')}
                className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#123c69] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123c69]"
              >
                Standards
              </button>
              <button
                type="button"
                onClick={onOpenGuide}
                className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#123c69] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123c69]"
              >
                Instructions
              </button>
            </>
          ) : phase === 'exam' ? (
            <>
              <button
                type="button"
                onClick={onOpenGuide}
                className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#123c69] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123c69]"
              >
                Exam Rules
              </button>
              <button
                type="button"
                onClick={onNavigateHome}
                className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#123c69] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123c69]"
              >
                Exit Session
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onScrollToSection('result-summary')}
                className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#123c69] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123c69]"
              >
                Result Summary
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('script-review')}
                className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#123c69] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123c69]"
              >
                Script Review
              </button>
              <button
                type="button"
                onClick={onOpenGuide}
                className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#123c69] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123c69]"
              >
                Grading Scale
              </button>
            </>
          )}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex shrink-0 items-center">
          {phase === 'exam' ? (
            <button
              type="button"
              onClick={onRequestSubmit}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#123c69] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c69]"
            >
              Submit Exam
            </button>
          ) : phase === 'result' ? (
            <button
              type="button"
              onClick={onNavigateHome}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#123c69] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c69]"
            >
              Return to Home
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenGuide}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#123c69] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c69]"
            >
              Exam Guide
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
