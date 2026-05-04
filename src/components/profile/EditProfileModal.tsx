import { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { api } from '../../lib/axios.ts';
import { toast } from 'sonner';

interface EditProfileModalProps {
  profileData: any;
  onClose: () => void;
  onSaveSuccess: () => void;
}

export default function EditProfileModal({ profileData, onClose, onSaveSuccess }: EditProfileModalProps) {
  const [formData, setFormData] = useState({
    name: profileData.fullName || '',
    headline: profileData.headline || '',
    location: profileData.location || '',
    about: profileData.about || '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // Map frontend form state to backend expected keys
      const payload = {
        fullName: formData.name, // BE uses fullName
        // We send these as well, but BE might ignore them if not in schema yet
        phoneNumber: (formData as any).phoneNumber || undefined, 
        headline: formData.headline,
        location: formData.location,
        about: formData.about
      };
      
      console.log("🚀 SENDING PATCH TO BACKEND:", payload);

      // STRICT RULE: Use PATCH and singular /User
      const response = await api.patch(`/User/${profileData.id}`, payload); 
      
      console.log("✅ BACKEND RESPONSE:", response.data);

      toast.success("Profile updated successfully!");
      onSaveSuccess(); 
      onClose(); 
    } catch (error: any) {
      console.error("❌ PROFILE UPDATE FAILED:", error);
      console.error("❌ BACKEND ERROR DETAILS:", error.response?.data);
      toast.error("Failed to update profile.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#1d2226] rounded-xl w-full max-w-[600px] shadow-2xl flex flex-col max-h-[90vh] transition-colors">
        
        {/* Header */}
        <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Edit intro</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 flex-1">
          <form id="edit-profile-form" onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">Full Name *</label>
              <input 
                type="text" 
                name="fullName"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white dark:bg-[#1d2226] border border-gray-400 dark:border-gray-600 rounded p-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">Headline</label>
              <input 
                type="text" 
                name="headline"
                value={formData.headline}
                onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                className="w-full bg-white dark:bg-[#1d2226] border border-gray-400 dark:border-gray-600 rounded p-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">Location</label>
              <input 
                type="text" 
                name="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full bg-white dark:bg-[#1d2226] border border-gray-400 dark:border-gray-600 rounded p-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">About</label>
              <textarea 
                name="about"
                rows={4}
                value={formData.about}
                onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                className="w-full bg-white dark:bg-[#1d2226] border border-gray-400 dark:border-gray-600 rounded p-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 resize-none"
              />
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 dark:border-gray-700 flex justify-end gap-3">
          <button 
            type="button"
            onClick={onClose}
            className="px-5 py-1.5 rounded-full border border-gray-500 text-gray-600 dark:text-gray-300 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit"
            form="edit-profile-form"
            disabled={isSubmitting}
            className="px-5 py-1.5 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-70"
          >
            {isSubmitting && <Loader2 size={16} className="animate-spin" />}
            Save
          </button>
        </div>

      </div>
    </div>
  );
}
