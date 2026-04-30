import JobsSidebar from '../components/jobs/JobsSidebar.tsx';
import JobsMain from '../components/jobs/JobsMain.tsx';

export default function JobsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* LEFT SIDEBAR: 25% approx (1/4 cols) */}
        <div className="md:col-span-1">
          <JobsSidebar />
        </div>

        {/* MAIN CONTENT: 75% approx (3/4 cols) */}
        <div className="md:col-span-3">
          <JobsMain />
        </div>

      </div>
    </div>
  );
}
