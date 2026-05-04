import { useState } from 'react';
import { useAtomValue } from 'jotai';
import { userAtom } from '../../atoms/authAtom.ts';
import { api } from '../../lib/axios.ts';
import { Image, PlaySquare, X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface CreatePostModalProps {
  onClose: () => void;
  onSuccess: (newPost: any) => void;
}

export default function CreatePostModal({ onClose, onSuccess }: CreatePostModalProps) {
  const user = useAtomValue(userAtom);
  const [content, setContent] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePostSubmit = async () => {
    if (!content.trim() && !selectedFile) return; // Allow image-only or text-only posts
    
    setIsSubmitting(true);
    try {
      let finalImageUrl = "";

      // STEP 1: Upload image if exists
      if (selectedFile) {
        const formData = new FormData();
        formData.append("file", selectedFile); 
        
        const uploadRes = await api.post('/Upload/photo', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        
        // Extract the URL string from the backend response
        finalImageUrl = uploadRes.data.url || uploadRes.data.imageUrl || uploadRes.data; 
      }

      // STEP 2: Create the post
      const response = await api.post('/Post', { 
        content: content, 
        imageUrl: finalImageUrl || undefined 
      });
      
      const newPost = response.data.data || response.data;
      
      if (!newPost.author && user) {
        newPost.author = {
          id: user.id,
          fullName: user.fullName,
        };
      }

      toast.success("Post created!");
      
      // Cleanup
      setContent('');
      setSelectedFile(null);
      setPreviewUrl(null);

      onSuccess(newPost);
      onClose();
    } catch (error: any) {
      console.error("❌ Post creation failed:", error);
      console.error("❌ BACKEND REASON:", error.response?.data);
      toast.error('Failed to create post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#1d2226] rounded-2xl w-full max-w-[550px] shadow-2xl flex flex-col max-h-[90vh] transition-colors">
        
        {/* Header */}
        <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Create a post</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:bg-gray-100 p-2 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 flex-1 overflow-y-auto">
          <div className="flex gap-3 items-center mb-4">
            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-700">
              <img 
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=random`} 
                alt="Avatar" 
              />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">{user?.fullName || 'User'}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Post to Anyone</p>
            </div>
          </div>
          
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What do you want to talk about?"
            className="w-full resize-none outline-none text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 text-lg min-h-[150px] bg-transparent"
            autoFocus
          />
          {previewUrl && (
            <div className="relative mt-2 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 flex justify-center">
              <img src={previewUrl} alt="Preview" className="max-w-full max-h-[300px] object-contain" />
              <button 
                onClick={() => {
                  setSelectedFile(null);
                  setPreviewUrl(null);
                }}
                className="absolute top-2 right-2 bg-gray-900/60 hover:bg-gray-900/80 text-white p-1.5 rounded-full transition-colors backdrop-blur-sm"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              id="image-upload" 
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setSelectedFile(file);
                  setPreviewUrl(URL.createObjectURL(file));
                }
              }} 
            />
            <label htmlFor="image-upload" className="cursor-pointer p-2.5 rounded-full transition-colors text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center">
              <Image size={24} className="text-blue-500" />
            </label>
            <button className="text-gray-500 hover:bg-gray-100 p-2.5 rounded-full transition-colors">
              <PlaySquare size={24} className="text-green-500" />
            </button>
          </div>
          
          <button 
            onClick={handlePostSubmit}
            disabled={(!content.trim() && !selectedFile) || isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting && <Loader2 size={18} className="animate-spin" />}
            Post
          </button>
        </div>
        
      </div>
    </div>
  );
}
