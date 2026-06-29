import { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router';
import { useAtomValue } from 'jotai';
import { userAtom } from '../atoms/authAtom.ts';
import { api } from '../lib/axios.ts';
import { toast } from 'sonner';
import { MapPin, Globe, Loader2, Pencil, Check, X, Camera } from 'lucide-react';
import ExperienceSection from '../components/profile/ProfileExperience.tsx';
import EducationSection from '../components/profile/EducationSection.tsx';
import ProfileSkills from '../components/profile/ProfileSkills.tsx';

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProfileData {
  id: string;
  fullName: string;
  headline?: string;
  location?: string;
  about?: string;
  website?: string;
  photoUrl?: string;
  bannerUrl?: string;
  connectionsCount?: number;
  role?: string;
  user?: {
    role: string;
  };
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const currentUser = useAtomValue(userAtom);

  // ── Own vs visitor logic ─────────────────────────────────────────────────
  const isOwnProfile = String(currentUser?.id) === String(id);

  // ── View state (fetched from API for any profile) ────────────────────────
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // ── Edit state (flat fields — no spread-based updates) ───────────────────
  // Initialized from fetched profile data once loaded.
  const [profileId, setProfileId] = useState<string | null>(null);
  const [headline, setHeadline]   = useState('');
  const [about, setAbout]         = useState('');
  const [location, setLocation]   = useState('');
  const [website, setWebsite]     = useState('');
  const [bannerUrl, setBannerUrl] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [isSaving, setIsSaving]   = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [uploadingType, setUploadingType] = useState<'avatar' | 'banner' | null>(null);

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const getFullImageUrl = (path: string | undefined | null) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    return `https://backendaijob.onrender.com${path.startsWith('/') ? '' : '/'}${path}`;
  };

  // ── Fetch profile on mount / route change ────────────────────────────────
  useEffect(() => {
    if (!id) return;

    const fetchProfile = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Fetch the public User record (works for both own and other profiles)
        const userRes = await api.get(`/User/${id}`);
        const userData: ProfileData = userRes.data?.data || userRes.data;
        setProfileData(userData);

        // If this is our own profile, also fetch the /Profile record for editing
        if (isOwnProfile) {
          try {
            const profileRes = await api.get(`/Profile/by-user/${id}`);
            console.log("📥 FETCHED PROFILE ON LOAD:", profileRes.data);
            
            const p = profileRes.data?.data || profileRes.data;
            if (p) {
              setProfileId(p.id || null);
              setHeadline(p.headline  || '');
              setAbout(p.bio || p.about || '');
              setLocation(p.location  || '');
              setWebsite(p.website    || '');
              setBannerUrl(p.bannerUrl || '');
              setAvatarUrl(p.avatarUrl || p.photoUrl || '');

              setProfileData(prev => prev ? {
                ...prev,
                headline: p.headline,
                about: p.bio || p.about,
                location: p.location,
                website: p.website,
                bannerUrl: p.bannerUrl,
                photoUrl: p.avatarUrl || p.photoUrl
              } : p);
            }
          } catch (profileErr: any) {
            if (profileErr.response?.status !== 404) {
              console.error("❌ ERROR FETCHING PROFILE:", profileErr);
            } else {
              console.log("ℹ️ No profile found for this user yet.");
            }
            setHeadline(userData.headline || '');
            setAbout(userData.about       || '');
            setLocation(userData.location || '');
            setWebsite(userData.website   || '');
            setBannerUrl(userData.bannerUrl || '');
          }
        }
      } catch (err: any) {
        console.error('❌ Failed to fetch user:', err);
        setError(err.message || 'Failed to load profile. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [id, refreshTrigger, isOwnProfile]);

  // ── Save handler (POST to create / PUT to update) ────────────────────────
  const handleSave = async () => {
    if (!currentUser?.id) return;
    setIsSaving(true);

    const payload = {
      userId:   Number(currentUser.id),
      headline: headline || "",
      bio:      about || "",
      location: location || "",
      website:  website || "",
      bannerUrl: bannerUrl || "",
      avatarUrl: avatarUrl || "",
    };

    try {
      console.log("📤 SENDING PROFILE UPSERT:", payload);
      const res = await api.post('/Profile', payload);
      console.log("✅ PROFILE SAVED SUCCESSFULLY:", res.data);

      const serverData = res.data?.data || res.data;
      if (serverData && serverData.id) {
        setProfileId(serverData.id);
      }

      toast.success('Profile saved successfully!');

      if (profileData) {
        setProfileData({
          ...profileData,
          headline,
          about,
          location,
          website,
          bannerUrl,
          photoUrl: avatarUrl,
        });
      }

      setIsEditing(false);
    } catch (err: any) {
      console.error("❌ PROFILE SAVE ERROR:", err.response?.data || err.message);
      toast.error('Failed to save profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setHeadline(profileData?.headline || '');
    setAbout(profileData?.about       || '');
    setLocation(profileData?.location || '');
    setWebsite(profileData?.website   || '');
    setIsEditing(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'banner') => {
    const file = e.target.files?.[0];
    if (!file || !id) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("File is too large! Please select an image under 5MB.");
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      setUploadingType(type);
      const uploadRes = await api.post('/Upload/photo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      const imageUrl = uploadRes.data.url || uploadRes.data;

      if (type === 'avatar') {
        await api.patch(`/User/${id}`, { avatarUrl: imageUrl });
        setAvatarUrl(imageUrl);
        setProfileData(prev => prev ? { ...prev, photoUrl: imageUrl } : null);
        toast.success('Avatar updated!');
      } else if (type === 'banner') {
        if (profileId) {
          const payload = {
            userId: Number(id),
            headline: headline || "",
            bio: about || "",
            location: location || "",
            website: website || "",
            bannerUrl: imageUrl,
            avatarUrl: avatarUrl || ""
          };
          await api.put(`/Profile/${profileId}`, payload);
        }
        setBannerUrl(imageUrl);
        setProfileData(prev => prev ? { ...prev, bannerUrl: imageUrl } : null);
        toast.success('Banner updated!');
      }
    } catch (error: any) {
      console.error("❌ BACKEND VALIDATION ERROR:", error.response?.data?.message || error.response?.data || error.message);
    } finally {
      setUploadingType(null);
    }
  };

  // ── Loading skeleton ─────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex flex-col gap-4">
          <div className="bg-white dark:bg-[#1d2226] border border-gray-200 dark:border-white/10 rounded-lg overflow-hidden shadow-sm animate-pulse h-64" />
          <div className="bg-white dark:bg-[#1d2226] border border-gray-200 dark:border-white/10 rounded-lg shadow-sm animate-pulse h-32" />
          {isOwnProfile && (
            <div className="bg-white dark:bg-[#1d2226] border border-gray-200 dark:border-white/10 rounded-lg shadow-sm animate-pulse h-48" />
          )}
        </div>
      </div>
    );
  }

  if (error || !profileData) {
    return (
      <div className="h-64 flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-xl font-bold text-red-600 mb-2">Error</h2>
        <p className="text-gray-600 dark:text-gray-300">{error || 'Profile not found'}</p>
      </div>
    );
  }

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* ── LEFT COLUMN (Main Content) ────────────────────────────────────── */}
        <div className="md:col-span-8 space-y-4">
          {/* HERO CARD */}
          <div className="bg-white dark:bg-[#1d2226] border border-gray-200 dark:border-white/10 rounded-lg overflow-hidden shadow-sm transition-colors relative pb-6">
            {/* Banner */}
            <div className="h-48 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 dark:from-gray-700 dark:to-gray-800 relative group">
              {profileData.bannerUrl && (
                <img src={getFullImageUrl(profileData.bannerUrl)} alt="Banner" className="w-full h-full object-cover" />
              )}
              {isOwnProfile && (
                <button 
                  onClick={() => bannerInputRef.current?.click()} 
                  disabled={uploadingType === 'banner'}
                  className="absolute top-4 right-4 flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-md shadow hover:bg-white text-sm font-medium text-gray-700 hover:text-blue-600 transition-all z-10"
                >
                  {uploadingType === 'banner' ? <Loader2 size={18} className="animate-spin" /> : <Camera size={18}/>}
                  <span>Edit Cover</span>
                </button>
              )}
            </div>

            {/* Avatar overlapping banner */}
            <div className="absolute top-24 left-6 z-10">
              <div className="relative group">
                <div className={`w-32 h-32 border-4 border-white dark:border-[#1d2226] bg-gray-100 dark:bg-gray-800 overflow-hidden shadow-md ${
                  profileData.user?.role === 'Organization' || profileData.role === 'Organization' ? 'rounded-xl' : 'rounded-full'
                }`}>
                  <img
                    src={profileData.photoUrl ? getFullImageUrl(profileData.photoUrl) : `https://ui-avatars.com/api/?name=${encodeURIComponent(profileData.fullName)}&background=random&size=256`}
                    alt={profileData.fullName}
                    className="w-full h-full object-cover"
                  />
                </div>
                {isOwnProfile && (
                  <button 
                    onClick={() => avatarInputRef.current?.click()} 
                    disabled={uploadingType === 'avatar'}
                    className="absolute bottom-1 right-1 flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-lg border border-gray-200 text-gray-500 hover:text-blue-600 hover:bg-gray-50 transition-all z-10"
                  >
                    {uploadingType === 'avatar' ? <Loader2 size={20} className="animate-spin" /> : <Camera size={20}/>}
                  </button>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end px-6 pt-4 pb-2">
              {isOwnProfile ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-gray-500 text-gray-600 dark:text-gray-300 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <Pencil size={14} /> Edit Profile
                </button>
              ) : (
                <div className="flex gap-2">
                  <button className="px-5 py-1.5 rounded-full bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-colors">
                    Connect
                  </button>
                  <button className="px-5 py-1.5 rounded-full border border-blue-600 text-blue-600 dark:text-blue-400 font-semibold text-sm hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors">
                    Message
                  </button>
                </div>
              )}
            </div>

            {/* Profile details */}
            <div className="px-6 mt-2">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{profileData.fullName}</h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                {profileData.headline || 'Professional Member at AI-JOB'}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mt-2">
                {profileData.location && (
                  <div className="flex items-center gap-1">
                    <MapPin size={13} />
                    <span>{profileData.location}</span>
                  </div>
                )}
                {profileData.website && (
                  <a
                    href={profileData.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <Globe size={13} />
                    <span>{profileData.website}</span>
                  </a>
                )}
                <div className="text-blue-600 dark:text-blue-400 font-semibold hover:underline cursor-pointer">
                  {profileData.connectionsCount || 0} connections
                </div>
              </div>
            </div>
          </div>

          {/* ABOUT CARD */}
          <div className="bg-white dark:bg-[#1d2226] border border-gray-200 dark:border-white/10 rounded-lg p-6 shadow-sm transition-colors">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">About</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
              {profileData.about || 'No summary provided yet.'}
            </p>
          </div>

          <ExperienceSection userId={id!} isOwnProfile={isOwnProfile} />
          <EducationSection userId={id!} isOwnProfile={isOwnProfile} />
        </div>

        {/* ── RIGHT COLUMN (Sidebar) ────────────────────────────────────────── */}
        <div className="md:col-span-4 space-y-4">
          <ProfileSkills userId={id!} isOwner={isOwnProfile} />
          
          <div className="bg-white dark:bg-[#1d2226] border border-gray-200 dark:border-white/10 rounded-lg p-4 shadow-sm transition-colors">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm mb-3">Profile Ad</h3>
            <div className="bg-gray-100 dark:bg-black/20 rounded-lg h-32 flex items-center justify-center text-xs text-gray-400 italic">
              Advertisement Placeholder
            </div>
          </div>
        </div>

        <input type="file" accept="image/*" className="hidden" ref={avatarInputRef} onChange={(e) => handleImageUpload(e, 'avatar')} />
        <input type="file" accept="image/*" className="hidden" ref={bannerInputRef} onChange={(e) => handleImageUpload(e, 'banner')} />

        {isOwnProfile && isEditing && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={handleCancelEdit}
          >
            <div
              className="bg-white dark:bg-[#1d2226] rounded-2xl shadow-2xl w-full max-w-lg flex flex-col border border-gray-200 dark:border-gray-700 max-h-[90vh]"
              onClick={e => e.stopPropagation()}
            >

            {/* Form header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700">
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Edit Profile</h2>
              <button
                onClick={handleCancelEdit}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
                aria-label="Cancel editing"
              >
                <X size={20} />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 p-6 space-y-5">
              {/* Headline */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  Headline
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="e.g. Senior Frontend Engineer at Acme"
                  maxLength={220}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#0f1923] text-gray-900 dark:text-gray-100 text-sm px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <p className="text-xs text-gray-400 mt-1 text-right">{headline.length}/220</p>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  Location
                </label>
                <div className="relative">
                  <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Dushanbe, Tajikistan"
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#0f1923] text-gray-900 dark:text-gray-100 text-sm pl-9 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>

              {/* Website */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  Website
                </label>
                <div className="relative">
                  <Globe size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://yoursite.com"
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#0f1923] text-gray-900 dark:text-gray-100 text-sm pl-9 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>

              {/* About */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  About
                </label>
                <textarea
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  rows={6}
                  maxLength={2600}
                  placeholder="Tell your professional story..."
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#0f1923] text-gray-900 dark:text-gray-100 text-sm px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all leading-relaxed"
                />
                <p className="text-xs text-gray-400 mt-1 text-right">{about.length}/2600</p>
              </div>
            </div>

            {/* Form footer */}
            <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex justify-end gap-3">
              <button
                onClick={handleCancelEdit}
                disabled={isSaving}
                className="px-5 py-2 rounded-full border border-gray-400 text-gray-600 dark:text-gray-300 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors disabled:opacity-60"
              >
                {isSaving ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Check size={15} />
                )}
                {isSaving ? 'Saving...' : 'Save Profile'}
              </button>
            </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
