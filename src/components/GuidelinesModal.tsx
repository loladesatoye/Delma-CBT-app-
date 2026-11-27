import React, { useEffect } from 'react';
import { X, Clock, CheckSquare, Flag, Award } from 'lucide-react';

interface GuidelinesModalProps {
  open: boolean;
  onClose: () => void;
}

export const GuidelinesModal: React.FC<GuidelinesModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guidelines-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 id="guidelines-title" className="font-display text-xl font-semibold text-slate-900">
              Examination Guidelines
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Standard procedures for the Computer-Based Examination System.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guidelines"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#123c69]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ul className="mt-5 divide-y divide-slate-100 text-sm text-slate-700">
          <li className="flex items-start gap-3 py-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#123c69]" />
            <div>
              <p className="font-medium text-slate-900">20-Minute Timed Session</p>
              <p className="mt-0.5 text-slate-600">
                The countdown starts immediately upon launching the paper. Unsubmitted answers are
                automatically graded when the clock reaches 00:00.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-3 py-3">
            <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#123c69]" />
            <div>
              <p className="font-medium text-slate-900">Question Navigation</p>
              <p className="mt-0.5 text-slate-600">
                Use Previous, Next, or the numbered navigation matrix to jump between questions in
                any order. Keyboard left/right arrows also step through questions.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-3 py-3">
            <Flag className="mt-0.5 h-4 w-4 shrink-0 text-[#d97706]" />
            <div>
              <p className="font-medium text-slate-900">Flag for Review</p>
              <p className="mt-0.5 text-slate-600">
                Mark uncertain questions with the Flag button so you can quickly locate and revisit
                them before final submission.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-3 py-3">
            <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" />
            <div>
              <p className="font-medium text-slate-900">Grading & Pass Threshold</p>
              <p className="mt-0.5 text-slate-600">
                Each question carries equal weight. A score of 50% or higher earns a PASSED remark,
                with full answer explanations provided immediately after submission.
              </p>
            </div>
          </li>
        </ul>

        <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg bg-[#123c69] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c69]"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
