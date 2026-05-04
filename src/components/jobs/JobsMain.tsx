import { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import { userAtom } from '../../atoms/authAtom.ts';
import { api } from '../../lib/axios.ts';
import { Loader2, Briefcase } from 'lucide-react';
import JobCard, { type JobData } from './JobCard.tsx';

export default function JobsMain() {
  const currentUser = useAtomValue(userAtom);

  const [jobs, setJobs] = useState<JobData[]>([]);
  const [appliedJobIds, setAppliedJobIds] = useState<Set<number | string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        // Fetch jobs and user's existing applications simultaneously
        const [jobsRes, appsRes] = await Promise.all([
          api.get('/Job/paged'),
          // The spec uses /JobApplication/by-user/:userId to get the user's own applications
          api.get(`/JobApplication/by-user/${currentUser?.id}`),
        ]);

        // ── Safely extract the jobs array from any envelope shape ──────────
        // /Job/paged returns a pagination object. Common .NET shapes:
        //   { data: [] }  |  { items: [] }  |  { results: [] }  |  { value: [] }
        // We probe each key and fall back to the root if it is already an array.
        const raw = jobsRes.data;
        console.log('📦 /Job/paged raw response:', raw);

        const fetchedJobs: JobData[] = Array.isArray(raw)
          ? raw
          : Array.isArray(raw?.data)    ? raw.data
          : Array.isArray(raw?.items)   ? raw.items
          : Array.isArray(raw?.results) ? raw.results
          : Array.isArray(raw?.value)   ? raw.value
          : [];

        if (fetchedJobs.length === 0) {
          console.warn('⚠️ Could not extract a jobs array. Raw response was:', raw);
        }

        // ── Safely extract applied application IDs ───────────────────────────
        const appsRaw = appsRes.data;
        const apps: any[] = Array.isArray(appsRaw)
          ? appsRaw
          : Array.isArray(appsRaw?.data) ? appsRaw.data
          : [];

        const idsSet = new Set<number | string>();
        apps.forEach((app: any) => {
          if (app.jobId)   idsSet.add(app.jobId);
          if (app.job?.id) idsSet.add(app.job.id);
        });

        setJobs(fetchedJobs);
        setAppliedJobIds(idsSet);
      } catch (error) {
        console.error('❌ Failed to fetch jobs or applications:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (currentUser?.id) {
      fetchData();
    }
  }, [currentUser?.id]);

  // Called by JobCard after a successful apply to update local state instantly
  const handleApplySuccess = (jobId: number | string) => {
    setAppliedJobIds(prev => {
      const next = new Set(prev);
      next.add(jobId);
      return next;
    });
  };

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-[#1d2226] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-12 flex flex-col items-center justify-center gap-3 transition-colors">
        <Loader2 className="animate-spin text-blue-600" size={32} />
        <p className="text-gray-500 dark:text-gray-400 font-medium">Loading jobs...</p>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="bg-white dark:bg-[#1d2226] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-12 text-center transition-colors">
        <Briefcase size={40} className="mx-auto text-gray-300 dark:text-gray-600 mb-3" />
        <h3 className="font-semibold text-gray-700 dark:text-gray-300">No jobs found</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Check back later for new opportunities.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-[#1d2226] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors">
        <div className="p-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-base text-gray-800 dark:text-gray-100">Jobs for you</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">Based on your profile and search history</p>
        </div>
        <div className="p-4 space-y-2 bg-gray-50 dark:bg-transparent">
          {Array.isArray(jobs) ? jobs.map(job => (
            <JobCard
              key={job.id}
              job={job}
              isApplied={appliedJobIds.has(job.id)}
              onApplySuccess={handleApplySuccess}
            />
          )) : (
            <p className="text-sm text-gray-500 dark:text-gray-400 p-4">Could not load jobs. Please refresh.</p>
          )}
        </div>
      </div>
    </div>
  );
}
