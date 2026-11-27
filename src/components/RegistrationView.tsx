import React, { useState } from 'react';
import { AlertCircle, ArrowRight, Check } from 'lucide-react';
import { SUBJECT_LIST } from '../data/questions';
import type { CandidateInfo, SubjectName } from '../types/exam';

interface RegistrationViewProps {
  initialCandidate?: Partial<CandidateInfo>;
  onStartExam: (candidate: CandidateInfo) => void;
}

export const RegistrationView: React.FC<RegistrationViewProps> = ({
  initialCandidate,
  onStartExam,
}) => {
  const [fullName, setFullName] = useState(initialCandidate?.fullName ?? '');
  const [admissionNumber, setAdmissionNumber] = useState(
    initialCandidate?.admissionNumber ?? ''
  );
  const [subject, setSubject] = useState<SubjectName | ''>(
    initialCandidate?.subject ?? ''
  );
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedAdmission = admissionNumber.trim();

    if (!trimmedName || !trimmedAdmission || !subject) {
      setError('Please enter your full name, admission number, and select a subject.');
      return;
    }

    setError(null);
    onStartExam({
      fullName: trimmedName,
      admissionNumber: trimmedAdmission,
      subject,
    });
  };

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Main 2-column workspace */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Portal Overview & Subject Directory */}
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-[#123c69]">
            Computer Based Examination System
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Official School Examination Portal
          </h1>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-slate-600">
            Verify your candidate credentials, choose an examination subject from the current
            assessment schedule, and complete your timed paper with instant automated grading.
          </p>

          {/* Examination Parameters Strip (4-column KPI bar separated by hairlines) */}
          <section
            id="exam-standards"
            aria-label="Examination Standards"
            className="mt-8 grid grid-cols-2 divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-4 sm:divide-x sm:divide-y-0"
          >
            <div className="py-4 pr-4">
              <p className="text-xs font-medium text-slate-500">Time Allocation</p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-slate-900">
                20:00
              </p>
            </div>
            <div className="py-4 sm:px-4">
              <p className="text-xs font-medium text-slate-500">Questions / Paper</p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-slate-900">
                10
              </p>
            </div>
            <div className="py-4 pr-4 sm:px-4">
              <p className="text-xs font-medium text-slate-500">Pass Threshold</p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-slate-900">
                50%
              </p>
            </div>
            <div className="py-4 sm:pl-4">
              <p className="text-xs font-medium text-slate-500">Core Subjects</p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-slate-900">
                7
              </p>
            </div>
          </section>

          {/* Available Subjects Directory */}
          <section id="subjects-directory" className="mt-10">
            <div className="flex items-baseline justify-between border-b border-slate-200 pb-3">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Available Examination Papers
              </h2>
              <span className="text-xs text-slate-500">
                Select a paper to pre-fill registration
              </span>
            </div>

            <div className="divide-y divide-slate-200">
              {SUBJECT_LIST.map((item) => {
                const isSelected = subject === item.name;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setSubject(item.name);
                      if (error) setError(null);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 px-2 py-3.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#123c69] ${
                      isSelected
                        ? 'bg-[#123c69]/[0.05]'
                        : 'hover:bg-slate-100/70'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-medium tabular-nums text-slate-500">
                          {item.code}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="font-display text-sm font-semibold text-slate-900">
                          {item.name}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-xs text-slate-600">
                        {item.topics.join(' · ')}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 text-xs font-medium">
                      {isSelected ? (
                        <span className="inline-flex items-center gap-1 text-[#123c69]">
                          <Check className="h-4 w-4" />
                          Selected
                        </span>
                      ) : (
                        <span className="text-slate-500">10 Questions</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column: Student Registration Form */}
        <section
          id="registration-panel"
          aria-labelledby="registration-heading"
          className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5"
        >
          <div className="border-b border-slate-200 pb-5">
            <h2
              id="registration-heading"
              className="font-display text-xl font-semibold text-slate-900"
            >
              Student Registration
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Enter your details exactly as listed on your examination slip.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="studentName"
                className="block text-sm font-medium text-slate-800"
              >
                Student Full Name
              </label>
              <input
                id="studentName"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter Student Full Name"
                autoComplete="name"
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#123c69] focus:outline-none focus:ring-2 focus:ring-[#123c69]/20"
              />
            </div>

            <div>
              <label
                htmlFor="admission"
                className="block text-sm font-medium text-slate-800"
              >
                Admission Number
              </label>
              <input
                id="admission"
                type="text"
                value={admissionNumber}
                onChange={(e) => {
                  setAdmissionNumber(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter Admission Number"
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums text-slate-900 placeholder:font-sans placeholder:text-slate-400 transition-colors focus:border-[#123c69] focus:outline-none focus:ring-2 focus:ring-[#123c69]/20"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-slate-800"
              >
                Subject
              </label>
              <select
                id="subject"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value as SubjectName | '');
                  if (error) setError(null);
                }}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-[#123c69] focus:outline-none focus:ring-2 focus:ring-[#123c69]/20"
              >
                <option value="">Select Subject</option>
                {SUBJECT_LIST.map((item) => (
                  <option key={item.code} value={item.name}>
                    {item.name} ({item.code})
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#123c69] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2563a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c69]"
              >
                <span>Start Examination</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <p className="border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
              Timer begins immediately upon starting. You will have 20 minutes to answer 10
              multiple-choice questions for the selected paper.
            </p>
          </form>
        </section>
      </div>
    </main>
  );
};
