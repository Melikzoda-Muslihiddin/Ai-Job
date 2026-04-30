import { Info, Plus } from 'lucide-react';

export default function RightSidebar() {
  const followSuggestions = [
    { name: 'Coding Notes', category: 'Education', avatar: 'CN' },
    { name: 'JavaScript Mastery', category: 'Online Learning', avatar: 'JM' },
    { name: 'Tech Insider', category: 'Media', avatar: 'TI' },
  ];

  return (
    <div className="space-y-2">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-sm">Add to your feed</h3>
          <Info size={14} className="text-gray-500 cursor-pointer" />
        </div>
        
        <div className="space-y-4">
          {followSuggestions.map((item) => (
            <div key={item.name} className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 overflow-hidden flex-shrink-0">
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=random`} alt={item.name} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold">{item.name}</h4>
                <p className="text-xs text-gray-500 mb-1">{item.category}</p>
                <button className="flex items-center gap-1 px-4 py-1 rounded-full border border-gray-500 text-gray-600 font-semibold text-sm hover:bg-gray-100 hover:border-gray-800 transition-all">
                  <Plus size={16} /> Follow
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <button className="w-full text-left mt-4 text-sm font-semibold text-gray-500 hover:bg-gray-100 p-1 rounded transition-colors">
          View all recommendations →
        </button>
      </div>

      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 p-4 text-[11px] text-gray-500">
        <a href="#" className="hover:text-blue-600 hover:underline">About</a>
        <a href="#" className="hover:text-blue-600 hover:underline">Accessibility</a>
        <a href="#" className="hover:text-blue-600 hover:underline">Help Center</a>
        <a href="#" className="hover:text-blue-600 hover:underline">Privacy & Terms</a>
        <a href="#" className="hover:text-blue-600 hover:underline">Ad Choices</a>
        <a href="#" className="hover:text-blue-600 hover:underline">Advertising</a>
        <a href="#" className="hover:text-blue-600 hover:underline">Business Services</a>
        <div className="w-full text-center mt-4 text-black font-semibold italic">
          AI-JOB Corporation © 2026
        </div>
      </div>
    </div>
  );
}
