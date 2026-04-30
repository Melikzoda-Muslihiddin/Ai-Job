import { X, UserPlus, Mail } from 'lucide-react';

interface NetworkUserProps {
  name: string;
  title: string;
  mutualCount: number;
}

function NetworkUserCard({ name, title, mutualCount }: NetworkUserProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col items-center text-center relative group">
      <div className="h-16 w-full bg-gradient-to-br from-slate-200 to-slate-300" />
      <button className="absolute top-2 right-2 p-1.5 bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60">
        <X size={16} />
      </button>
      
      <div className="relative -mt-8 mb-3">
        <div className="w-20 h-20 rounded-full border-4 border-white bg-white overflow-hidden shadow-sm">
          <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&size=128`} alt={name} />
        </div>
      </div>
      
      <div className="px-4 pb-4 flex-1 flex flex-col items-center">
        <h4 className="font-semibold text-sm hover:underline cursor-pointer line-clamp-1">{name}</h4>
        <p className="text-xs text-gray-500 mt-1 line-clamp-2 h-8">{title}</p>
        <p className="text-[10px] text-gray-400 mt-3">{mutualCount} mutual connections</p>
        
        <div className="mt-auto pt-4 w-full">
          <button className="w-full flex items-center justify-center gap-2 py-1.5 border border-blue-600 text-blue-600 rounded-full font-bold text-sm hover:bg-blue-50 transition-colors">
            <UserPlus size={16} /> Connect
          </button>
        </div>
      </div>
    </div>
  );
}

export default function NetworkMain() {
  const people = [
    { name: 'Alex Johnson', title: 'Senior Software Architect at Netflix', mutualCount: 12 },
    { name: 'Maria Garcia', title: 'UI/UX Designer @ Spotify', mutualCount: 8 },
    { name: 'Ivan Petrov', title: 'Go Developer | Cloud Enthusiast', mutualCount: 5 },
    { name: 'Sarah Chen', title: 'Data Scientist at Google', mutualCount: 15 },
    { name: 'Dmitry Volkov', title: 'Product Manager at Yandex', mutualCount: 3 },
    { name: 'Emily Brown', title: 'Cybersecurity Analyst', mutualCount: 20 },
  ];

  return (
    <div className="space-y-4">
      {/* Invitations Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-base text-gray-800">Invitations (1)</h3>
          <button className="text-sm font-bold text-gray-500 hover:text-black">See all</button>
        </div>
        <div className="p-4 flex items-center justify-between">
          <div className="flex gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
               <img src="https://ui-avatars.com/api/?name=Microsoft&background=0078d4&color=fff" alt="Invite" />
            </div>
            <div>
              <h4 className="text-sm font-semibold">Microsoft</h4>
              <p className="text-xs text-gray-500">invited you to subscribe to their newsletter</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-1.5 text-sm font-bold text-gray-500 hover:bg-gray-100 rounded-full transition-colors">Ignore</button>
            <button className="px-4 py-1.5 text-sm font-bold text-blue-600 border border-blue-600 hover:bg-blue-50 rounded-full transition-colors">Accept</button>
          </div>
        </div>
      </div>

      {/* People You May Know */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-base text-gray-800">People you may know based on your recent activity</h3>
          <button className="text-sm font-bold text-gray-500 hover:text-black">See all</button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {people.map((person) => (
            <NetworkUserCard key={person.name} {...person} />
          ))}
        </div>
      </div>
    </div>
  );
}
