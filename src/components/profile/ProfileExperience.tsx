import { Plus, Pencil } from 'lucide-react';

interface ExperienceProps {
  title: string;
  company: string;
  type: string;
  duration: string;
  location: string;
  logo: string;
}

function ExperienceItem({ title, company, type, duration, location, logo }: ExperienceProps) {
  return (
    <div className="flex gap-3 border-b border-gray-100 last:border-0 pb-6 mb-6 last:pb-0 last:mb-0">
      <div className="w-12 h-12 bg-gray-100 rounded flex-shrink-0 overflow-hidden">
        <img src={logo} alt={company} className="w-full h-full object-contain" />
      </div>
      <div className="flex-1">
        <h4 className="text-base font-bold text-gray-900">{title}</h4>
        <p className="text-sm text-gray-800">{company} • {type}</p>
        <p className="text-xs text-gray-500 mt-0.5">{duration}</p>
        <p className="text-xs text-gray-500">{location}</p>
      </div>
      <button className="text-gray-500 hover:bg-gray-100 p-2 rounded-full h-fit">
        <Pencil size={20} />
      </button>
    </div>
  );
}

export default function ProfileExperience() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Experience</h2>
        <div className="flex items-center gap-2">
          <button className="text-gray-500 hover:bg-gray-100 p-2 rounded-full">
            <Plus size={24} />
          </button>
          <button className="text-gray-500 hover:bg-gray-100 p-2 rounded-full">
            <Pencil size={20} />
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <ExperienceItem 
          title="Senior Frontend Developer"
          company="Microsoft"
          type="Full-time"
          duration="Jun 2022 - Present • 3 yrs 11 mos"
          location="Redmond, Washington, United States"
          logo="https://ui-avatars.com/api/?name=Microsoft&background=0078d4&color=fff"
        />
        <ExperienceItem 
          title="React Developer"
          company="Google"
          type="Full-time"
          duration="Jan 2020 - May 2022 • 2 yrs 5 mos"
          location="Mountain View, California, United States"
          logo="https://ui-avatars.com/api/?name=Google&background=4285f4&color=fff"
        />
      </div>
    </div>
  );
}
