import { Eye, BarChart3, Search, Lock } from 'lucide-react';

export default function ProfileAnalytics() {
  const stats = [
    { label: 'Profile views', value: '42', icon: Eye, description: 'Discover who viewed your profile.' },
    { label: 'Post impressions', value: '1,250', icon: BarChart3, description: 'Check out who is engaging with your posts.' },
    { label: 'Search appearances', value: '18', icon: Search, description: 'See how often you appear in search results.' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center gap-1 mb-1">
        <h2 className="text-xl font-bold text-gray-900">Analytics</h2>
      </div>
      <div className="flex items-center gap-1 text-xs text-gray-500 mb-6">
        <Lock size={12} />
        <span>Private to you</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="group cursor-pointer">
            <div className="flex items-start gap-2">
              <stat.icon size={20} className="text-gray-600" />
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-base font-bold text-gray-900 group-hover:text-blue-600 group-hover:underline">{stat.value}</span>
                  <span className="text-base font-bold text-gray-900">{stat.label}</span>
                </div>
                <p className="text-sm text-gray-500 mt-1 leading-snug">{stat.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
