import { useState } from 'react';
import { toast } from 'sonner';
import { api } from '../../lib/axios.ts';
import { useAtomValue } from 'jotai';
import { userAtom } from '../../atoms/authAtom.ts';
import { CheckCircle2, Loader2, Sparkles, X, Send } from 'lucide-react';

export interface JobData {
  id: number | string;
  title: string;
  description: string;
  location?: string;
  employmentType?: string;
  experienceLevel?: string;
  salary?: string;
  organizationId?: number;
}

interface JobCardProps {
  job: JobData;
  // True if the current user has already submitted an application for this job
  isApplied: boolean;
  // Callback so the parent (JobsMain) can update the appliedJobIds Set immediately
  onApplySuccess: (jobId: number | string) => void;
}

export default function JobCard({ job, isApplied, onApplySuccess }: JobCardProps) {
  const currentUser = useAtomValue(userAtom);
  const isOrganization = currentUser?.role === 'Organization';

  // ── Standard apply state ────────────────────────────────────────────────
  const [isApplying, setIsApplying] = useState(false);

  // ── AI Cover Letter state ───────────────────────────────────────────────
  const [isAiModalOpen, setIsAiModalOpen]     = useState(false);
  const [coverLetterText, setCoverLetterText] = useState('');
  const [isGeneratingAi, setIsGeneratingAi]   = useState(false);
  const [isSubmittingWithLetter, setIsSubmittingWithLetter] = useState(false);

  // ── Direct apply (no cover letter) ─────────────────────────────────────
  const handleApply = async () => {
    if (isApplied || isApplying) return;
    setIsApplying(true);

    try {
      console.log(`🚀 Applying for job ${job.id}`);
      await api.post('/JobApplication', { jobId: job.id });

      toast.success('Successfully applied for the job!');
      onApplySuccess(job.id);
    } catch (error: any) {
      const status = error.response?.status;
      const detail = error.response?.data;
      console.error(`❌ Apply failed (${status}):`, detail || error);

      if (status === 400) {
        toast.info('You have already applied for this job.');
        onApplySuccess(job.id);
      } else {
        toast.error('Failed to apply. Check console for details.');
      }
    } finally {
      setIsApplying(false);
    }
  };

  // ── Step 1: Generate AI cover letter ───────────────────────────────────
  // Calls POST /Ai/draft-cover-letter with { jobId, userId } per the API spec.
  const handleGenerateCoverLetter = async () => {
    setIsGeneratingAi(true);
    setCoverLetterText('');

    try {
      console.log(`✨ Generating AI cover letter for job ${job.id}`);

      const res = await api.post('/Ai/draft-cover-letter', {
        jobId:  job.id,
        userId: currentUser?.id,
      });

      // Extract text — cover letter may live in different fields depending on the backend
      const generated: string =
        res.data?.coverLetter   ||
        res.data?.text          ||
        res.data?.content       ||
        res.data?.result        ||
        (typeof res.data === 'string' ? res.data : '');

      console.log('✅ AI cover letter received:', generated.substring(0, 80) + '...');

      setCoverLetterText(generated);
      setIsAiModalOpen(true);
    } catch (error: any) {
      const status = error.response?.status;
      console.error(`❌ AI cover letter failed (${status}):`, error.response?.data || error);
      toast.error('Could not generate cover letter. Try again later.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // ── Step 2: Submit application WITH cover letter ────────────────────────
  const handleApplyWithCoverLetter = async () => {
    if (!coverLetterText.trim()) {
      toast.error('Cover letter is empty. Please add some content.');
      return;
    }

    setIsSubmittingWithLetter(true);

    try {
      console.log(`🚀 Submitting application with AI cover letter for job ${job.id}`);

      await api.post('/JobApplication', {
        jobId:       job.id,
        coverLetter: coverLetterText,
      });

      toast.success('Application submitted with your cover letter!');
      setIsAiModalOpen(false);
      onApplySuccess(job.id);
    } catch (error: any) {
      const status = error.response?.status;
      const detail = error.response?.data;
      console.error(`❌ Apply with letter failed (${status}):`, detail || error);

      if (status === 400) {
        toast.info('You have already applied for this job.');
        setIsAiModalOpen(false);
        onApplySuccess(job.id);
      } else {
        toast.error('Submission failed. Check console for details.');
      }
    } finally {
      setIsSubmittingWithLetter(false);
    }
  };

  return (
    <>
      {/* ── CARD ─────────────────────────────────────────────────────────── */}
      <div className="bg-white dark:bg-[#1d2226] rounded-lg shadow-sm p-5 border border-gray-200 dark:border-gray-700 transition-all hover:shadow-md mb-2">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-bold text-blue-600 dark:text-blue-400">{job.title}</h3>
            {job.location && (
              <p className="text-gray-600 dark:text-gray-300 text-sm mt-1 flex items-center gap-1">
                📍 {job.location}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          {job.employmentType && (
            <span className="bg-blue-50 text-blue-700 border border-blue-100 text-xs px-2.5 py-1 rounded-full dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">
              💼 {job.employmentType}
            </span>
          )}
          {job.experienceLevel && (
            <span className="bg-green-50 text-green-700 border border-green-100 text-xs px-2.5 py-1 rounded-full dark:bg-green-900/30 dark:text-green-300 dark:border-green-800">
              📈 {job.experienceLevel}
            </span>
          )}
          {job.salary && (
            <span className="bg-purple-50 text-purple-700 border border-purple-100 text-xs px-2.5 py-1 rounded-full dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800">
              💰 {job.salary}
            </span>
          )}
        </div>

        <p className="text-gray-700 dark:text-gray-300 mt-4 text-sm line-clamp-3">
          {job.description}
        </p>

        {/* ── ACTION BUTTONS ─────────────────────────────────────────────── */}
        <div className="mt-5 flex items-center justify-end gap-2">
          {isApplied ? (
            // Already applied — show single disabled badge, hide both action buttons
            <button
              disabled
              className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold bg-gray-100 text-gray-400 border border-gray-200 dark:bg-gray-800 dark:text-gray-500 dark:border-gray-700 cursor-not-allowed"
            >
              <CheckCircle2 size={16} className="text-green-500" />
              Applied
            </button>
          ) : (
            <>
              {/* ✨ AI Cover Letter — hidden for Organization role */}
              {!isOrganization && (
                <button
                  onClick={handleGenerateCoverLetter}
                  disabled={isGeneratingAi || isApplying}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border border-purple-500 text-purple-600 dark:text-purple-400 dark:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGeneratingAi ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <Sparkles size={15} />
                  )}
                  {isGeneratingAi ? 'Generating...' : 'AI Cover Letter'}
                </button>
              )}

              {/* Apply Now */}
              <button
                onClick={handleApply}
                disabled={isApplying || isGeneratingAi}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isApplying ? 'Applying...' : 'Apply Now'}
              </button>
            </>
          )}
        </div>
      </div>

      {/* ── AI COVER LETTER MODAL ─────────────────────────────────────────── */}
      {isAiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-[#1d2226] rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col border border-gray-200 dark:border-gray-700 max-h-[90vh]">

            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center">
                  <Sparkles size={16} className="text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 dark:text-gray-100 text-base">
                    AI Cover Letter
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    for <span className="font-semibold text-blue-600 dark:text-blue-400">{job.title}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsAiModalOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body — editable textarea */}
            <div className="p-5 flex-1 overflow-y-auto">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                ✏️ Review and edit your AI-drafted cover letter before submitting:
              </p>
              <textarea
                value={coverLetterText}
                onChange={(e) => setCoverLetterText(e.target.value)}
                rows={14}
                placeholder="Your AI-generated cover letter will appear here..."
                className="w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 text-sm p-4 outline-none focus:ring-2 focus:ring-purple-500 resize-none transition-all leading-relaxed"
              />
            </div>

            {/* Modal Footer — Cancel + Submit */}
            <div className="flex items-center justify-end gap-3 p-5 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button
                onClick={() => setIsAiModalOpen(false)}
                disabled={isSubmittingWithLetter}
                className="px-5 py-2 rounded-full text-sm font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleApplyWithCoverLetter}
                disabled={isSubmittingWithLetter || !coverLetterText.trim()}
                className="flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmittingWithLetter ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Send size={15} />
                )}
                {isSubmittingWithLetter ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
