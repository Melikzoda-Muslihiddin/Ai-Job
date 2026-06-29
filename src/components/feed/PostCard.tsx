import { useState } from 'react';
import { useAtomValue } from 'jotai';
import { userAtom } from '../../atoms/authAtom.ts';
import { MoreHorizontal, ThumbsUp, MessageSquare, Repeat2, Send } from 'lucide-react';
import { api } from '../../lib/axios.ts';
import { toast } from 'sonner';

export interface Author {
  id?: string | number;
  fullName?: string;
  photoUrl?: string;
  avatarUrl?: string;
  headline?: string;
  title?: string;
}

export interface PostData {
  id: string;
  content: string;
  // Nested author object
  author?: Author;
  // --- Flat DTO alternatives ---
  authorId?: string | number;
  authorName?: string;       // e.g. "Jane Doe"
  userName?: string;
  userFullName?: string;
  organizationName?: string; // posts from org accounts
  authorPhotoUrl?: string;
  authorAvatarUrl?: string;
  userPhotoUrl?: string;
  authorHeadline?: string;
  authorTitle?: string;
  // Post image
  imageUrl?: string;
  photoUrl?: string;         // alternative field name
  imageUri?: string;
  // Timestamps
  createdAt: string;
  // Engagement
  likeCount?: number;
  commentCount?: number;
  repostCount?: number;
  likedByMe?: boolean;
}

export default function PostCard({ post, onRepostSuccess }: { post: PostData, onRepostSuccess?: (newPost: any) => void }) {
  const currentUser = useAtomValue(userAtom);
  const userId = currentUser?.id;

  const [liked, setLiked] = useState(post.likedByMe || false);
  const [likesCount, setLikesCount] = useState(post.likeCount || 0);
  const [commentsCount, setCommentsCount] = useState(post.commentCount || 0);
  const [repostCount, setRepostCount] = useState(post.repostCount || 0);
  const [showComments, setShowComments] = useState(false);
  const [commentsData, setCommentsData] = useState<any[]>([]);
  const [newCommentText, setNewCommentText] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [isReposting, setIsReposting] = useState(false);

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(
        Math.round((date.getTime() - Date.now()) / (1000 * 60 * 60 * 24)),
        'day'
      );
    } catch {
      return 'just now';
    }
  };

  const handleLike = async () => {
    if (!userId) return;
    const previousLiked = liked;
    const previousCount = likesCount;

    setLiked(!liked);
    setLikesCount(liked ? likesCount - 1 : likesCount + 1);

    try {
      await api.post(`/Post/${post.id}/like`);
    } catch (error) {
      console.error(error);
      setLiked(previousLiked);
      setLikesCount(previousCount);
      toast.error("Couldn't update like");
    }
  };

  const handleToggleComments = async () => {
    const willShow = !showComments;
    setShowComments(willShow);

    if (willShow && commentsData.length === 0) {
      try {
        const res = await api.get(`/Post/${post.id}/comments`);
        console.log("💬 RAW COMMENTS FROM BACKEND:", res.data);
        
        // Safely extract the array
        const extractedComments = Array.isArray(res.data) ? res.data : (res.data?.data || res.data?.items || []);
        setCommentsData(Array.isArray(extractedComments) ? extractedComments : []);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load comments");
      }
    }
  };

  const handleAddComment = async () => {
    if (!newCommentText.trim() || !userId) return;
    
    setIsSubmittingComment(true);
    const textToSend = newCommentText;
    setNewCommentText('');

    try {
      const payload = {
        userId: Number(userId),
        content: textToSend
      };
      
      const response = await api.post(`/Post/${post.id}/comments`, payload);
      const addedComment = response.data?.data || response.data;
      
      setCommentsData(prev => [...prev, addedComment]);
      setCommentsCount(prev => prev + 1);
    } catch (error: any) {
      console.error(error);
      setNewCommentText(textToSend);
      toast.error("Failed to post comment");
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleRepost = async () => {
    if (isReposting || !userId) return;
    setIsReposting(true);

    try {
      const response = await api.post(`/Post/${post.id}/repost`);
      setRepostCount(prev => prev + 1);
      toast.success("Post reposted!");
      if (typeof onRepostSuccess === 'function') {
        onRepostSuccess(response.data?.data || response.data);
      }
    } catch (error) {
      console.error('Repost failed:', error);
      toast.error("Failed to repost");
    } finally {
      setIsReposting(false);
    }
  };

  // ── Resolve author name from any DTO shape ──────────────────────────────
  const authorName =
    post.author?.fullName ||
    post.authorName ||
    post.userName ||
    post.userFullName ||
    post.organizationName ||
    'Unknown User';

  const authorHeadline =
    post.author?.headline ||
    post.author?.title ||
    post.authorHeadline ||
    post.authorTitle ||
    null;

  const BACKEND_BASE = 'https://backendaijob.onrender.com';
  const rawImageUrl = post.imageUrl || post.photoUrl || post.imageUri || '';
  const resolvedImageUrl = rawImageUrl
    ? rawImageUrl.startsWith('http')
      ? rawImageUrl
      : `${BACKEND_BASE}${rawImageUrl}`
    : null;

  return (
    <div className="bg-white dark:bg-[#1d2226] rounded-lg border border-gray-200 dark:border-white/10 shadow-sm mb-2 overflow-hidden transition-colors">
      <div className="p-3 flex items-start justify-between">
        <div className="flex gap-2">
          <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
             <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=random`} alt={authorName} />
          </div>
          <div>
            <h4 className="text-sm font-semibold dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 hover:underline cursor-pointer">{authorName}</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {authorHeadline || 'Professional Network Member'}
            </p>
            <p className="text-[10px] text-gray-400 dark:text-gray-500">{formatDate(post.createdAt)}</p>
          </div>
        </div>
        <button className="text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 p-1 rounded-full transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>
      
      <div className="px-3 pb-3 text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
        {post.content}
      </div>
      
      {resolvedImageUrl ? (
        <img
          src={resolvedImageUrl}
          alt="Post content"
          className="w-full h-auto mt-4 rounded-md object-cover"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
        />
      ) : null}
      
      {/* Dynamic Engagement count display */}
      {(likesCount > 0 || commentsCount > 0 || repostCount > 0) && (
        <div className="px-4 py-2 text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between border-b border-gray-50 dark:border-gray-800/50">
           <div className="flex items-center gap-3">
             {likesCount > 0 && (
               <div className="flex items-center gap-1.5">
                 <div className="bg-blue-600 rounded-full p-0.5">
                   <ThumbsUp size={10} className="text-white fill-white" />
                 </div>
                 {likesCount}
               </div>
             )}
             {repostCount > 0 && (
               <div className="flex items-center gap-1">
                 <Repeat2 size={12} className="text-green-600" />
                 {repostCount}
               </div>
             )}
           </div>
           {commentsCount > 0 && (
             <div className="hover:text-blue-600 hover:underline cursor-pointer" onClick={handleToggleComments}>
               {commentsCount} {commentsCount === 1 ? 'comment' : 'comments'}
             </div>
           )}
        </div>
      )}

      <div className="px-3 py-1 flex items-center justify-between border-t border-gray-50 dark:border-gray-700 mt-2">
        <button 
          onClick={handleLike}
          className={`flex-1 flex items-center justify-center gap-2 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg font-medium text-sm transition-colors ${
            liked ? "text-blue-600 dark:text-blue-400 font-semibold" : "text-gray-500 dark:text-gray-400"
          }`}
        >
          <ThumbsUp size={18} className={liked ? "fill-blue-600 dark:fill-blue-400" : ""} /> 
          Like
        </button>
        <button 
          onClick={handleToggleComments}
          className={`flex-1 flex items-center justify-center gap-2 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg font-medium text-sm transition-colors ${
            showComments ? "text-blue-600 dark:text-blue-400" : "text-gray-500 dark:text-gray-400"
          }`}
        >
          <MessageSquare size={18} /> Comment
        </button>
        <button 
          onClick={handleRepost}
          disabled={isReposting}
          className={`flex-1 flex items-center justify-center gap-2 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-500 dark:text-gray-400 font-medium text-sm transition-colors disabled:opacity-50 ${isReposting ? 'animate-pulse' : ''}`}
        >
          <Repeat2 size={18} className={repostCount > 0 ? "text-green-600" : ""} /> 
          Repost
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-500 dark:text-gray-400 font-medium text-sm transition-colors">
          <Send size={18} /> Send
        </button>
      </div>

      {showComments && (
        <div className="mx-3 mt-2 mb-4 pt-4 border-t border-gray-100 dark:border-gray-800">
          <div className="flex gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex-shrink-0 flex items-center justify-center text-white font-bold text-xs">
              ME 
            </div>
            <div className="flex-1 flex gap-2">
              <input 
                type="text" 
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                placeholder="Add a comment..." 
                className="flex-1 bg-gray-100 dark:bg-gray-800 border-none rounded-full px-4 py-2 text-sm focus:ring-1 focus:ring-blue-500 text-gray-900 dark:text-gray-100 outline-none"
              />
              <button 
                onClick={handleAddComment}
                disabled={!newCommentText.trim() || isSubmittingComment}
                className="text-blue-600 font-semibold text-sm disabled:opacity-50"
              >
                Post
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {commentsData && commentsData.length > 0 ? (
              commentsData.map((comment, index) => (
                <div key={comment.id || index} className="flex gap-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 overflow-hidden">
                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(comment.authorName || comment.userFullName || comment.userName || 'User')}&background=random`} alt="Avatar" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-lg flex-1">
                    <span className="font-semibold block dark:text-gray-200">{comment.authorName || comment.userFullName || comment.userName || "User"}</span>
                    <span className="text-gray-700 dark:text-gray-300">{comment.content || comment.text}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-500 dark:text-gray-400 py-2 text-center">No comments yet. Be the first to comment!</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
