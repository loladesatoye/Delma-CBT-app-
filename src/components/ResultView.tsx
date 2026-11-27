import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle, MinusCircle, Home } from 'lucide-react';
import { SUBJECT_EXAMS } from '../data/questions';
import type { ExamSubmission } from '../types/exam';

interface ResultViewProps {
  submission: ExamSubmission;
  onReturnHome: () => void;
  onRetakeSubject: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'incorrect';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const ResultView: React.FC<ResultViewProps> = ({
  submission,
  onReturnHome,
  onRetakeSubject,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const examConfig = SUBJECT_EXAMS[submission.candidate.subject];
  const questions = examConfig.questions;

  const answeredCount = Object.keys(submission.answers).length;
  const unansweredCount = submission.totalQuestions - answeredCount;
  const incorrectCount = submission.totalQuestions - submission.correctCount;

  const minsTaken = Math.floor(submission.timeTakenSeconds / 60);
  const secsTaken = submission.timeTakenSeconds % 60;
  const formattedTimeTaken = `${minsTaken}:${String(secsTaken).padStart(2, '0')}`;

  const filteredItems = questions
    .map((q, index) => {
      const userChoice = submission.answers[index];
      const isCorrect = userChoice === q.answer;
      const isUnanswered = userChoice === undefined;
      return { q, index, userChoice, isCorrect, isUnanswered };
    })
    .filter((item) => {
      if (filter === 'correct') return item.isCorrect;
      if (filter === 'incorrect') return !item.isCorrect;
      return true;
    });

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Examination Result Summary Card */}
      <section
        id="result-summary"
        aria-labelledby="result-heading"
        className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-medium text-[#123c69]">Examination Result</p>
            <h1
              id="result-heading"
              className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl"
            >
              {submission.candidate.fullName}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
              <span className="font-mono text-xs font-medium text-slate-500">
                {submission.candidate.admissionNumber}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-medium text-slate-900">
                {submission.candidate.subject} ({examConfig.code})
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-mono text-xs tabular-nums text-slate-500">
                Submitted at {submission.submittedAt}
                {submission.timedOut ? ' (Time Expired)' : ''}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="text-left md:text-right">
              <p className="text-xs font-medium text-slate-500">Final Score</p>
              <p className="font-mono text-3xl font-bold tabular-nums text-slate-900 sm:text-4xl">
                {submission.correctCount} / {submission.totalQuestions}
              </p>
              <p className="mt-0.5 font-mono text-sm font-medium tabular-nums text-slate-600">
                Percentage: {submission.percentage}%
              </p>
            </div>

            <div
              className={`flex items-center gap-2 rounded-lg border px-4 py-3 ${
                submission.passed
                  ? 'border-emerald-200 bg-emerald-50 text-[#16a34a]'
                  : 'border-red-200 bg-red-50 text-[#dc2626]'
              }`}
            >
              {submission.passed ? (
                <CheckCircle2 className="h-5 w-5 shrink-0" />
              ) : (
                <XCircle className="h-5 w-5 shrink-0" />
              )}
              <span className="font-display text-base font-bold tracking-wide">
                {submission.passed ? 'PASSED' : 'FAILED'}
              </span>
            </div>
          </div>
        </div>

        {/* 4-Column Metric Breakdown */}
        <dl className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="py-4 pr-4">
            <dt className="text-xs font-medium text-slate-500">Correct Answers</dt>
            <dd className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#16a34a]">
              {submission.correctCount}
            </dd>
          </div>
          <div className="py-4 sm:px-4">
            <dt className="text-xs font-medium text-slate-500">Incorrect / Missed</dt>
            <dd className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#dc2626]">
              {incorrectCount}
            </dd>
          </div>
          <div className="py-4 pr-4 sm:px-4">
            <dt className="text-xs font-medium text-slate-500">Unanswered</dt>
            <dd className="mt-1 font-mono text-xl font-semibold tabular-nums text-slate-900">
              {unansweredCount}
            </dd>
          </div>
          <div className="py-4 sm:pl-4">
            <dt className="text-xs font-medium text-slate-500">Time Taken</dt>
            <dd className="mt-1 font-mono text-xl font-semibold tabular-nums text-slate-900">
              {formattedTimeTaken}
            </dd>
          </div>
        </dl>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Pass threshold is {examConfig.passPercentage}% ({Math.ceil((examConfig.passPercentage / 100) * submission.totalQuestions)} / {submission.totalQuestions} questions).
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRetakeSubject}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#123c69]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Retake {submission.candidate.subject}</span>
            </button>
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#123c69] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2563a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c69]"
            >
              <Home className="h-4 w-4" />
              <span>Return to Home</span>
            </button>
          </div>
        </div>
      </section>

      {/* Full Script & Answer Review */}
      <section
        id="script-review"
        aria-labelledby="review-heading"
        className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
          <div>
            <h2 id="review-heading" className="font-display text-xl font-semibold text-slate-900">
              Answer Script Review
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Compare your submitted responses against the verified marking scheme.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter reviewed questions"
            className="inline-flex items-center gap-1 self-start rounded-lg bg-slate-100 p-1"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({submission.totalQuestions})
            </button>
            <button
              type="button"
              onClick={() => setFilter('correct')}
              className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === 'correct'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Correct ({submission.correctCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('incorrect')}
              className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === 'incorrect'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Incorrect ({incorrectCount})
            </button>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">
            No questions match this filter.
          </p>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredItems.map(({ q, index, userChoice, isCorrect, isUnanswered }) => (
              <article key={q.id} className="py-6 first:pt-5 last:pb-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold tabular-nums text-slate-800">
                      Question {index + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.topic}</span>
                  </div>

                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16a34a]">
                      <CheckCircle2 className="h-4 w-4" />
                      Correct
                    </span>
                  ) : isUnanswered ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                      <MinusCircle className="h-4 w-4" />
                      Unanswered
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#dc2626]">
                      <XCircle className="h-4 w-4" />
                      Incorrect
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-base font-semibold text-slate-900">
                  {q.question}
                </h3>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="text-sm">
                    <span className="text-slate-500">Your Answer: </span>
                    <span
                      className={`font-medium ${
                        isCorrect
                          ? 'text-[#16a34a]'
                          : isUnanswered
                          ? 'text-slate-500'
                          : 'text-[#dc2626]'
                      }`}
                    >
                      {isUnanswered
                        ? 'No option selected'
                        : `${OPTION_LETTERS[userChoice]}. ${q.options[userChoice]}`}
                    </span>
                  </div>

                  <div className="text-sm">
                    <span className="text-slate-500">Correct Answer: </span>
                    <span className="font-medium text-[#16a34a]">
                      {OPTION_LETTERS[q.answer]}. {q.options[q.answer]}
                    </span>
                  </div>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {q.explanation}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
