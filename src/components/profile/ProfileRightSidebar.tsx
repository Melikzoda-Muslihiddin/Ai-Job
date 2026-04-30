import { Pencil, UserPlus, Globe } from 'lucide-react';

export default function ProfileRightSidebar() {
  const suggestedPeople = [
    { name: 'David Smith', title: 'Director of Engineering @ Amazon', avatar: 'DS' },
    { name: 'Jennifer Lee', title: 'Tech Lead at Meta', avatar: 'JL' },
    { name: 'Mark Wilson', title: 'Product Manager', avatar: 'MW' },
  ];

  return (
    <div className="space-y-2">
      {/* Edit Links Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 divide-y divide-gray-100">
        <div className="flex justify-between items-center pb-3">
          <span className="text-sm font-semibold text-gray-800">Public profile & URL</span>
          <Pencil size={16} className="text-gray-500 cursor-pointer" />
        </div>
        <div className="flex justify-between items-center pt-3">
          <span className="text-sm font-semibold text-gray-800">Add profile in another language</span>
          <Plus size={20} className="text-gray-500 cursor-pointer" />
        </div>
      </div>

      {/* Ad Card */}
      <div className="bg-blue-900 rounded-xl p-6 text-white shadow-lg overflow-hidden relative group cursor-pointer mt-2">
        <div className="relative z-10">
          <h4 className="text-lg font-bold leading-tight mb-2 text-blue-50">Your job search powered by your network</h4>
          <button className="bg-white text-blue-900 px-4 py-1.5 rounded-full text-xs font-bold hover:bg-blue-50 transition-colors">
            Get Started
          </button>
        </div>
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-800 rounded-full blur-2xl group-hover:blur-3xl transition-all" />
      </div>

      {/* People You May Know */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 mt-2">
        <h3 className="font-semibold text-sm text-gray-800 mb-4">People you may know</h3>
        <div className="space-y-4">
          {suggestedPeople.map((person) => (
            <div key={person.name} className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 overflow-hidden flex-shrink-0">
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=random`} alt={person.name} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold hover:text-blue-600 hover:underline cursor-pointer">{person.name}</h4>
                <p className="text-xs text-gray-500 mb-2 leading-tight">{person.title}</p>
                <button className="flex items-center gap-1 px-4 py-1 rounded-full border border-gray-500 text-gray-600 font-semibold text-sm hover:bg-gray-100 hover:border-gray-800 transition-all">
                  <UserPlus size={16} /> Connect
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Fixed missing import in code above
import { Plus } from 'lucide-react';
