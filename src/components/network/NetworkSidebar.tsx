import { Users, Contact, UserCheck, ChevronRight } from 'lucide-react';

export default function NetworkSidebar() {
  const stats = [
    { label: 'Connections', count: 125, icon: Users },
    { label: 'Contacts', count: 42, icon: Contact },
    { label: 'Following', count: 15, icon: UserCheck },
  ];

  return (
    <div className="space-y-4">
      {/* Network Overview Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-semibold text-base text-gray-800">Manage my network</h3>
        </div>
        <div className="py-2">
          {stats.map((stat) => (
            <button 
              key={stat.label} 
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors text-gray-600 group"
            >
              <div className="flex items-center gap-3">
                <stat.icon size={20} className="text-gray-500 group-hover:text-black" />
                <span className="text-sm font-medium group-hover:text-black">{stat.label}</span>
              </div>
              <span className="text-sm font-bold text-black">{stat.count}</span>
            </button>
          ))}
          <button className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors text-gray-500">
            <span className="text-sm">Show less</span>
            <ChevronRight size={18} className="rotate-90" />
          </button>
        </div>
      </div>

      {/* Ad Card */}
      <div className="bg-blue-900 rounded-xl p-6 text-white shadow-lg overflow-hidden relative group cursor-pointer">
        <div className="relative z-10">
          <h4 className="text-lg font-bold leading-tight mb-2">Your job search powered by your network</h4>
          <p className="text-xs text-blue-100 mb-4 opacity-80">See who's hiring in your circles and get a referral.</p>
          <button className="bg-white text-blue-900 px-4 py-1.5 rounded-full text-xs font-bold hover:bg-blue-50 transition-colors">
            Get Started
          </button>
        </div>
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-800 rounded-full blur-2xl group-hover:blur-3xl transition-all" />
      </div>

      {/* Footer */}
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 p-4 text-[11px] text-gray-500">
        <a href="#" className="hover:underline">About</a>
        <a href="#" className="hover:underline">Accessibility</a>
        <a href="#" className="hover:underline">Help Center</a>
        <a href="#" className="hover:underline">Privacy & Terms</a>
        <div className="w-full text-center mt-2 font-semibold">AI-JOB © 2026</div>
      </div>
    </div>
  );
}
