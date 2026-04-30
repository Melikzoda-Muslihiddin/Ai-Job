import { X, Users, BadgeCheck } from 'lucide-react';

function JobCard({ title, company, location, salary }: any) {
  return (
    <div className="bg-white border-b border-gray-100 last:border-0 p-4 relative group hover:bg-gray-50 transition-colors cursor-pointer">
      <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
        <X size={18} />
      </button>
      
      <div className="flex gap-4">
        <div className="w-14 h-14 bg-gray-100 rounded flex items-center justify-center text-xs font-bold text-gray-400 overflow-hidden flex-shrink-0">
          <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(company)}&background=random&bold=true`} alt={company} />
        </div>
        <div className="flex-1">
          <h4 className="text-base font-semibold text-blue-600 hover:underline">{title}</h4>
          <p className="text-sm text-gray-800 mt-0.5">{company}</p>
          <p className="text-xs text-gray-500">{location}</p>
          <p className="text-xs text-green-600 font-medium mt-1">{salary}</p>
          
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1 text-[11px] text-gray-500">
              <Users size={14} />
              1 company alumni
            </div>
            <div className="flex items-center gap-1 text-[11px] text-blue-600 font-bold">
              <BadgeCheck size={14} />
              Easy Apply
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function JobsMain() {
  return (
    <div className="space-y-4">
      {/* Top Picks */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-semibold text-base text-gray-800">Top job picks for you</h3>
          <p className="text-xs text-gray-500">Based on your profile and search history</p>
        </div>
        <div>
          <JobCard 
            title="Backend Developer" 
            company="Microsoft" 
            location="Redmond, WA (Hybrid)" 
            salary="$140k/yr - $210k/yr" 
          />
          <JobCard 
            title="Senior React Engineer" 
            company="Meta" 
            location="Menlo Park, CA (Remote)" 
            salary="$160k/yr - $240k/yr" 
          />
          <JobCard 
            title="Full Stack Wizard" 
            company="Google" 
            location="Mountain View, CA" 
            salary="$150k/yr - $220k/yr" 
          />
        </div>
        <button className="w-full py-3 text-sm font-bold text-gray-500 hover:bg-gray-100 transition-colors border-t border-gray-100">
          Show all
        </button>
      </div>

      {/* More Jobs */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-semibold text-base text-gray-800">More jobs for you</h3>
        </div>
        <div>
          <JobCard 
            title="PHP-Developer" 
            company="Automattic" 
            location="Remote" 
            salary="$100k/yr - $150k/yr" 
          />
          <JobCard 
            title="DevOps Lead" 
            company="Amazon" 
            location="Seattle, WA" 
            salary="$130k/yr - $190k/yr" 
          />
        </div>
      </div>
    </div>
  );
}
