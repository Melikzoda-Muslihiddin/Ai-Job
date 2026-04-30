import { useAtomValue } from 'jotai';
import { userAtom } from '../../atoms/authAtom.ts';
import { Image, PlaySquare, CalendarDays, Newspaper, ThumbsUp, MessageSquare, Repeat2, Send, MoreHorizontal } from 'lucide-react';

function Post({ author, time, content, image }: any) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-2 overflow-hidden">
      <div className="p-3 flex items-start justify-between">
        <div className="flex gap-2">
          <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
             <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(author)}&background=random`} alt={author} />
          </div>
          <div>
            <h4 className="text-sm font-semibold hover:text-blue-600 hover:underline cursor-pointer">{author}</h4>
            <p className="text-xs text-gray-500">Professional Network Member</p>
            <p className="text-[10px] text-gray-400">{time}</p>
          </div>
        </div>
        <button className="text-gray-500 hover:bg-gray-100 p-1 rounded-full">
          <MoreHorizontal size={20} />
        </button>
      </div>
      
      <div className="px-3 pb-3 text-sm text-gray-800">
        {content}
      </div>
      
      {image && (
        <div className="bg-gray-100 aspect-video flex items-center justify-center border-y border-gray-100 overflow-hidden">
          <img src={image} alt="Post content" className="w-full h-full object-cover" />
        </div>
      )}
      
      <div className="px-3 py-1 flex items-center justify-between border-t border-gray-50 mt-2">
        <button className="flex-1 flex items-center justify-center gap-2 py-3 hover:bg-gray-100 rounded-lg text-gray-500 font-medium text-sm transition-colors">
          <ThumbsUp size={18} /> Like
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 hover:bg-gray-100 rounded-lg text-gray-500 font-medium text-sm transition-colors">
          <MessageSquare size={18} /> Comment
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 hover:bg-gray-100 rounded-lg text-gray-500 font-medium text-sm transition-colors">
          <Repeat2 size={18} /> Repost
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 hover:bg-gray-100 rounded-lg text-gray-500 font-medium text-sm transition-colors">
          <Send size={18} /> Send
        </button>
      </div>
    </div>
  );
}

export default function MainFeed() {
  const user = useAtomValue(userAtom);

  return (
    <div className="space-y-2">
      {/* Create Post Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="flex gap-2 items-center mb-4">
          <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
            <img 
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || '')}&background=random`} 
              alt="Avatar" 
            />
          </div>
          <button className="flex-1 text-left px-4 py-3 rounded-full border border-gray-300 text-gray-500 font-medium text-sm hover:bg-gray-100 transition-colors">
            Start a post
          </button>
        </div>
        <div className="flex items-center justify-between">
          <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500 text-sm font-medium">
            <Image size={20} className="text-blue-500" /> Photo
          </button>
          <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500 text-sm font-medium">
            <PlaySquare size={20} className="text-green-500" /> Video
          </button>
          <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500 text-sm font-medium">
            <CalendarDays size={20} className="text-orange-500" /> Event
          </button>
          <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500 text-sm font-medium">
            <Newspaper size={20} className="text-pink-500" /> Write article
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 py-2">
        <hr className="flex-1 border-gray-300" />
        <span className="text-[11px] text-gray-500">
          Sort by: <span className="font-bold text-black cursor-pointer hover:underline">Top</span>
        </span>
      </div>

      {/* Posts List */}
      <Post 
        author="Microsoft" 
        time="2h ago" 
        content="Discover the new frontier success framework in AI. Our engineering teams are pushing the boundaries of what's possible."
        image="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
      />
      
      <Post 
        author="Tesla" 
        time="4h ago" 
        content="Excited to announce our new sustainable manufacturing hub. Join us in accelerating the world's transition to sustainable energy!"
        image="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=800"
      />

      <Post 
        author="Google Cloud" 
        time="8h ago" 
        content="How are you scaling your infrastructure in 2026? Check out our latest whitepaper on cloud-native strategies for startups."
      />
    </div>
  );
}
