import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  RotateCcw,
} from 'lucide-react';
import { SUBJECT_EXAMS } from '../data/questions';
import type { CandidateInfo, ExamSubmission } from '../types/exam';

interface ExamViewProps {
  candidate: CandidateInfo;
  submitModalOpen: boolean;
  onOpenSubmitModal: () => void;
  onCloseSubmitModal: () => void;
  onCompleteExam: (submission: ExamSubmission) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const ExamView: React.FC<ExamViewProps> = ({
  candidate,
  submitModalOpen,
  onOpenSubmitModal,
  onCloseSubmitModal,
  onCompleteExam,
}) => {
  const examConfig = SUBJECT_EXAMS[candidate.subject];
  const questions = examConfig.questions;
  const totalQuestions = questions.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(examConfig.durationSeconds);

  const submittedRef = useRef(false);
  const answersRef = useRef(answers);
  const flaggedRef = useRef(flagged);
  const timeLeftRef = useRef(timeLeft);

  answersRef.current = answers;
  flaggedRef.current = flagged;
  timeLeftRef.current = timeLeft;

  const finalizeExam = useCallback(
    (timedOut: boolean) => {
      if (submittedRef.current) return;
      submittedRef.current = true;

      const finalAnswers = answersRef.current;
      const finalFlagged = flaggedRef.current;
      const remaining = Math.max(0, timeLeftRef.current);

      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (finalAnswers[idx] === q.answer) {
          correctCount += 1;
        }
      });

      const percentage = Math.round((correctCount / totalQuestions) * 100);
      const passed = percentage >= examConfig.passPercentage;

      onCompleteExam({
        candidate,
        answers: finalAnswers,
        flagged: finalFlagged,
        correctCount,
        totalQuestions,
        percentage,
        passed,
        timeTakenSeconds: examConfig.durationSeconds - remaining,
        timedOut,
        submittedAt: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      });
    },
    [candidate, examConfig.durationSeconds, examConfig.passPercentage, onCompleteExam, questions, totalQuestions]
  );

  // Countdown timer
  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          timeLeftRef.current = 0;
          finalizeExam(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [finalizeExam]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (submitModalOpen) {
        if (e.key === 'Escape') onCloseSubmitModal();
        return;
      }

      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCloseSubmitModal, submitModalOpen, totalQuestions]);

  const currentQuestion = questions[currentIndex];
  const selectedOption = answers[currentIndex];
  const isFlagged = Boolean(flagged[currentIndex]);

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = totalQuestions - answeredCount;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes}:${String(seconds).padStart(2, '0')}`;
  const isLowTime = timeLeft <= 120;

  const handleSelectOption = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex,
    }));
  };

  const handleClearChoice = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentIndex];
      return next;
    });
  };

  const handleToggleFlag = () => {
    setFlagged((prev) => ({
      ...prev,
      [currentIndex]: !prev[currentIndex],
    }));
  };

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Examination Context Bar */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {examConfig.name}
          </h1>
          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
            <span className="font-mono text-xs font-medium text-slate-500">
              {examConfig.code}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>
              Student: <strong className="font-medium text-slate-900">{candidate.fullName}</strong>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="font-mono text-xs tabular-nums text-slate-600">
              Admission: {candidate.admissionNumber}
            </span>
          </div>
        </div>

        {/* Countdown Timer (Dual-coded for low time) */}
        <div
          aria-live="polite"
          className={`flex shrink-0 items-center gap-3 rounded-lg border px-4 py-2.5 ${
            isLowTime
              ? 'border-red-300 bg-red-50 text-[#dc2626]'
              : 'border-slate-200 bg-white text-slate-900'
          }`}
        >
          {isLowTime ? (
            <AlertTriangle className="h-5 w-5 shrink-0 text-[#dc2626]" />
          ) : (
            <Clock className="h-5 w-5 shrink-0 text-[#123c69]" />
          )}
          <div>
            <p className="text-xs font-medium text-slate-500">
              {isLowTime ? 'Time Running Low' : 'Time Left'}
            </p>
            <p
              className={`font-mono text-xl font-bold leading-tight tabular-nums ${
                isLowTime ? 'text-[#dc2626]' : 'text-slate-900'
              }`}
            >
              {formattedTime}
            </p>
          </div>
        </div>
      </div>

      {/* Two-Zone Exam Stage */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Zone: Question Display & Options */}
        <section
          aria-label="Examination Question"
          className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <span className="font-mono font-semibold tabular-nums text-[#123c69]">
                Question {currentIndex + 1} of {totalQuestions}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>{currentQuestion.topic}</span>
            </div>

            <button
              type="button"
              onClick={handleToggleFlag}
              className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#123c69] ${
                isFlagged
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              <span>{isFlagged ? 'Flagged for Review' : 'Flag Question'}</span>
            </button>
          </div>

          <h2 className="mt-6 font-display text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
            {currentQuestion.question}
          </h2>

          <fieldset className="mt-6 space-y-3">
            <legend className="sr-only">
              Select an answer for question {currentIndex + 1}
            </legend>
            {currentQuestion.options.map((optionText, optionIdx) => {
              const isSelected = selectedOption === optionIdx;
              return (
                <label
                  key={optionIdx}
                  className={`flex min-h-[54px] cursor-pointer items-center gap-3.5 rounded-lg border px-4 py-3.5 transition-colors duration-150 ${
                    isSelected
                      ? 'border-[#123c69] bg-[#123c69]/[0.05] text-slate-900'
                      : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-slate-100/80'
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${currentQuestion.id}`}
                    value={optionIdx}
                    checked={isSelected}
                    onChange={() => handleSelectOption(optionIdx)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'border-[#123c69] bg-[#123c69] text-white'
                        : 'border-slate-300 bg-white text-slate-600'
                    }`}
                  >
                    {OPTION_LETTERS[optionIdx]}
                  </span>
                  <span className="flex-1 text-sm font-medium sm:text-base">
                    {optionText}
                  </span>
                  {isSelected && (
                    <Check
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#123c69]"
                    />
                  )}
                </label>
              );
            })}
          </fieldset>

          {/* Question Footer Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-[#123c69]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              {selectedOption !== undefined && (
                <button
                  type="button"
                  onClick={handleClearChoice}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#123c69]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              {currentIndex < totalQuestions - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))
                  }
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#123c69] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2563a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c69]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenSubmitModal}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#16a34a] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#15803d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16a34a]"
                >
                  <Check className="h-4 w-4" />
                  <span>Submit Exam</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Right Zone: Question Navigation Matrix */}
        <aside
          aria-label="Question Navigation"
          className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4"
        >
          <div className="flex items-baseline justify-between border-b border-slate-200 pb-4">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Question Navigation
            </h2>
            <span className="font-mono text-xs font-medium tabular-nums text-slate-600">
              {answeredCount} / {totalQuestions} Answered
            </span>
          </div>

          <div className="mt-5 grid grid-cols-5 gap-2.5">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[idx] !== undefined;
              const isQuestionFlagged = Boolean(flagged[idx]);

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Question ${idx + 1}${
                    isAnswered ? ', answered' : ', unanswered'
                  }${isQuestionFlagged ? ', flagged' : ''}${
                    isCurrent ? ', current' : ''
                  }`}
                  className={`relative flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c69] ${
                    isCurrent
                      ? isAnswered
                        ? 'border-[#123c69] bg-[#16a34a] text-white ring-2 ring-[#123c69]/30'
                        : 'border-[#123c69] bg-[#123c69]/[0.08] text-[#123c69] ring-2 ring-[#123c69]/25'
                      : isAnswered
                      ? 'border-[#16a34a] bg-[#16a34a] text-white hover:bg-[#15803d]'
                      : isQuestionFlagged
                      ? 'border-amber-400 bg-amber-50 text-amber-900 hover:bg-amber-100'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <span>{idx + 1}</span>
                  {isQuestionFlagged && (
                    <Flag
                      aria-hidden="true"
                      className={`absolute top-1 right-1 h-2.5 w-2.5 ${
                        isAnswered ? 'text-amber-200' : 'text-amber-600'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Dual-coded Status Legend */}
          <div className="mt-6 grid grid-cols-2 gap-y-2.5 gap-x-3 border-t border-slate-200 pt-4 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#16a34a] text-white">
                <Check className="h-2.5 w-2.5" />
              </span>
              <span>Answered ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-4 w-4 shrink-0 rounded border border-slate-300 bg-slate-50" />
              <span>Unanswered ({unansweredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-4 w-4 shrink-0 rounded border-2 border-[#123c69] bg-[#123c69]/10" />
              <span>Current</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-amber-400 bg-amber-50 text-amber-700">
                <Flag className="h-2.5 w-2.5" />
              </span>
              <span>Flagged ({flaggedCount})</span>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={onOpenSubmitModal}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#123c69] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2563a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c69]"
            >
              Submit Exam
            </button>
          </div>
        </aside>
      </div>

      {/* In-App Confirmation Modal (replaces window.confirm) */}
      {submitModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-confirm-title"
          onClick={onCloseSubmitModal}
        >
          <div
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="submit-confirm-title"
              className="font-display text-xl font-semibold text-slate-900"
            >
              Confirm Examination Submission
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Are you sure you want to submit your {examConfig.name} examination? Once
              submitted, you cannot change your answers.
            </p>

            <dl className="mt-5 grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-3.5 text-center">
              <div>
                <dt className="text-xs text-slate-500">Answered</dt>
                <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#16a34a]">
                  {answeredCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Unanswered</dt>
                <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900">
                  {unansweredCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Flagged</dt>
                <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-amber-700">
                  {flaggedCount}
                </dd>
              </div>
            </dl>

            {unansweredCount > 0 && (
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>
                  You still have {unansweredCount}{' '}
                  {unansweredCount === 1 ? 'question' : 'questions'} unanswered.
                </span>
              </div>
            )}

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onCloseSubmitModal}
                className="min-h-[42px] cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#123c69]"
              >
                Continue Exam
              </button>
              <button
                type="button"
                onClick={() => finalizeExam(false)}
                className="min-h-[42px] cursor-pointer rounded-lg bg-[#123c69] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2563a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c69]"
              >
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
