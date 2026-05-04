import { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import { userAtom } from '../../atoms/authAtom.ts';
import { api } from '../../lib/axios.ts';
import { Image, PlaySquare, CalendarDays, Newspaper, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import CreatePostModal from './CreatePostModal.tsx';

import PostCard, { type PostData } from './PostCard.tsx';

export default function MainFeed() {
  const user = useAtomValue(userAtom);
  const [posts, setPosts] = useState<PostData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.get('/Post');
        console.log("🔥 RAW POSTS FROM BACKEND:", response.data);

        const data = response.data.data || response.data;
        setPosts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [refreshTrigger]);

  // formatDate moved to PostCard

  return (
    <div className="space-y-2">
      {/* Create Post Card */}
      <div className="bg-white dark:bg-[#1d2226] rounded-lg border border-gray-200 dark:border-white/10 shadow-sm p-4 transition-colors">
        <div className="flex gap-2 items-center mb-4">
          <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
            <img 
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || '')}&background=random`} 
              alt="Avatar" 
            />
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex-1 text-left px-4 py-3 rounded-full border border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 font-medium text-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Start a post
          </button>
        </div>
        <div className="flex items-center justify-between">
          <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400 text-sm font-medium">
            <Image size={20} className="text-blue-500" /> Photo
          </button>
          <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400 text-sm font-medium">
            <PlaySquare size={20} className="text-green-500" /> Video
          </button>
          <button onClick={() => toast.info('Feature coming soon!')} className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400 text-sm font-medium">
            <CalendarDays size={20} className="text-orange-500" /> Event
          </button>
          <button onClick={() => toast.info('Feature coming soon!')} className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400 text-sm font-medium">
            <Newspaper size={20} className="text-pink-500" /> Write article
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 py-2">
        <hr className="flex-1 border-gray-300 dark:border-gray-700" />
        <span className="text-[11px] text-gray-500 dark:text-gray-400">
          Sort by: <span className="font-bold text-black dark:text-white cursor-pointer hover:underline">Recent</span>
        </span>
      </div>

      {/* Posts List */}
      {isLoading ? (
        <div className="bg-white dark:bg-[#1d2226] rounded-lg border border-gray-200 dark:border-white/10 p-8 flex flex-col items-center justify-center gap-3 transition-colors">
          <Loader2 className="animate-spin text-blue-600" size={32} />
          <p className="text-gray-500 dark:text-gray-400 font-medium">Loading your feed...</p>
        </div>
      ) : posts.length > 0 ? (
        posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))
      ) : (
        <div className="bg-white dark:bg-[#1d2226] rounded-lg border border-gray-200 dark:border-white/10 p-12 text-center transition-colors">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Newspaper size={32} className="text-gray-400 dark:text-gray-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">No posts yet</h3>
          <p className="text-gray-500 dark:text-gray-400 max-w-xs mx-auto">Be the first one to share an update with your professional network!</p>
        </div>
      )}

      {isModalOpen && (
        <CreatePostModal 
          onClose={() => setIsModalOpen(false)} 
          onSuccess={(newPost) => {
            setPosts((prev) => [newPost, ...prev]);
            setRefreshTrigger(prev => prev + 1);
          }} 
        />
      )}
    </div>
  );
}
