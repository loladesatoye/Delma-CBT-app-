/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { GuidelinesModal } from './components/GuidelinesModal';
import { RegistrationView } from './components/RegistrationView';
import { ExamView } from './components/ExamView';
import { ResultView } from './components/ResultView';
import type { CandidateInfo, ExamPhase, ExamSubmission } from './types/exam';

export default function App() {
  const [phase, setPhase] = useState<ExamPhase>('login');
  const [candidate, setCandidate] = useState<CandidateInfo | null>(null);
  const [submission, setSubmission] = useState<ExamSubmission | null>(null);
  const [attemptKey, setAttemptKey] = useState(0);

  const [guideOpen, setGuideOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [exitModalOpen, setExitModalOpen] = useState(false);

  const handleStartExam = useCallback((info: CandidateInfo) => {
    setCandidate(info);
    setSubmission(null);
    setSubmitModalOpen(false);
    setExitModalOpen(false);
    setAttemptKey((k) => k + 1);
    setPhase('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCompleteExam = useCallback((result: ExamSubmission) => {
    setSubmission(result);
    setSubmitModalOpen(false);
    setExitModalOpen(false);
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReturnHome = useCallback(() => {
    setPhase('login');
    setSubmission(null);
    setSubmitModalOpen(false);
    setExitModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleHeaderNavigateHome = useCallback(() => {
    if (phase === 'exam') {
      setExitModalOpen(true);
      return;
    }
    handleReturnHome();
  }, [phase, handleReturnHome]);

  const handleRetakeSubject = useCallback(() => {
    if (!candidate) return;
    setSubmission(null);
    setSubmitModalOpen(false);
    setAttemptKey((k) => k + 1);
    setPhase('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [candidate]);

  const handleScrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc] text-slate-900">
      <Header
        phase={phase}
        onOpenGuide={() => setGuideOpen(true)}
        onNavigateHome={handleHeaderNavigateHome}
        onScrollToSection={handleScrollToSection}
        onRequestSubmit={() => setSubmitModalOpen(true)}
      />

      <div className="flex-1">
        {phase === 'login' && (
          <RegistrationView
            initialCandidate={candidate ?? undefined}
            onStartExam={handleStartExam}
          />
        )}

        {phase === 'exam' && candidate && (
          <ExamView
            key={`${candidate.subject}-${attemptKey}`}
            candidate={candidate}
            submitModalOpen={submitModalOpen}
            onOpenSubmitModal={() => setSubmitModalOpen(true)}
            onCloseSubmitModal={() => setSubmitModalOpen(false)}
            onCompleteExam={handleCompleteExam}
          />
        )}

        {phase === 'result' && submission && (
          <ResultView
            submission={submission}
            onReturnHome={handleReturnHome}
            onRetakeSubject={handleRetakeSubject}
          />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>My School CBT Portal · Computer Based Examination System</p>
          <p>All 7 core papers graded immediately upon submission</p>
        </div>
      </footer>

      <GuidelinesModal open={guideOpen} onClose={() => setGuideOpen(false)} />

      {/* Exit Session Confirmation Modal during active exam */}
      {exitModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-session-title"
          onClick={() => setExitModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="exit-session-title"
              className="font-display text-xl font-semibold text-slate-900"
            >
              Leave Examination Session?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Returning to the registration portal will discard your current unsubmitted
              answers and stop the examination timer.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setExitModalOpen(false)}
                className="min-h-[42px] cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#123c69]"
              >
                Stay in Exam
              </button>
              <button
                type="button"
                onClick={handleReturnHome}
                className="min-h-[42px] cursor-pointer rounded-lg bg-[#dc2626] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dc2626]"
              >
                Exit to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
