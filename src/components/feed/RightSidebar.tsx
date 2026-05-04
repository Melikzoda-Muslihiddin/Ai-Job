import { useEffect, useState } from 'react';
import { Info, Plus, Loader2 } from 'lucide-react';
import { api } from '../../lib/axios.ts';
import { toast } from 'sonner';
import { useAtomValue } from 'jotai';
import { userAtom } from '../../atoms/authAtom.ts';

export default function RightSidebar() {
  const currentUser = useAtomValue(userAtom);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const res = await api.get('/User/directory');
        const allUsers: any[] = res.data?.data || res.data || [];

        // Exclude self, take the first 4
        const filtered = allUsers
          .filter((u: any) => u.id !== currentUser?.id)
          .slice(0, 4);

        setSuggestions(filtered);
      } catch (error) {
        console.error('❌ Failed to fetch suggestions:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSuggestions();
  }, [currentUser?.id]);

  const handleFollow = async (userId: number | string) => {
    try {
      await api.post(`/Connection/send/${userId}`);
      toast.success('Connection request sent!');
      // Optimistically remove the card
      setSuggestions(prev => prev.filter(u => u.id !== userId));
    } catch (error: any) {
      const status = error.response?.status;
      // 400 = request already exists — silently remove the card too
      if (status === 400) {
        setSuggestions(prev => prev.filter(u => u.id !== userId));
        toast.info('Request already sent.');
      } else {
        toast.error('Failed to send request.');
      }
    }
  };

  return (
    <div className="space-y-2">
      <div className="bg-white dark:bg-[#1d2226] rounded-lg border border-gray-200 dark:border-white/10 shadow-sm p-3 transition-colors">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-sm dark:text-gray-100">Add to your feed</h3>
          <Info size={14} className="text-gray-500 dark:text-gray-400 cursor-pointer" />
        </div>

        {isLoading ? (
          <div className="flex justify-center py-4">
            <Loader2 size={20} className="animate-spin text-blue-600" />
          </div>
        ) : suggestions.length === 0 ? (
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center py-3">
            No suggestions at the moment.
          </p>
        ) : (
          <div className="space-y-4">
            {suggestions.map((user) => (
              <div key={user.id} className="flex gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-700">
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullName || 'User')}&background=random`}
                    alt={user.fullName}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold dark:text-gray-100 truncate">
                    {user.fullName || 'User'}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 truncate">
                    {/* Show role, headline, or email — whatever the DTO provides */}
                    {user.headline || user.role || user.email || 'Professional'}
                  </p>
                  <button
                    onClick={() => handleFollow(user.id)}
                    className="flex items-center gap-1 px-4 py-1 rounded-full border border-gray-500 dark:border-gray-400 text-gray-600 dark:text-gray-300 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                  >
                    <Plus size={16} /> Follow
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <button className="w-full text-left mt-4 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 p-1 rounded transition-colors">
          View all recommendations →
        </button>
      </div>

      {/* Footer links */}
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 p-4 text-[11px] text-gray-500 dark:text-gray-400">
        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">About</a>
        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">Accessibility</a>
        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">Help Center</a>
        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">Privacy & Terms</a>
        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">Ad Choices</a>
        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">Advertising</a>
        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">Business Services</a>
        <div className="w-full text-center mt-4 text-black dark:text-gray-300 font-semibold italic">
          AI-JOB Corporation © 2026
        </div>
      </div>
    </div>
  );
}
