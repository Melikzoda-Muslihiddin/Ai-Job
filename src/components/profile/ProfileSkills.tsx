import { useEffect, useState } from 'react';
import { api } from '../../lib/axios.ts';
import { Plus, X, Search, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface Skill {
  id: number;
  name: string;
}

interface UserSkill {
  id: number;
  userId: number;
  skillId: number;
  skill: Skill;
}

interface ProfileSkillsProps {
  userId: string | number;
  isOwner: boolean;
}

export default function ProfileSkills({ userId, isOwner }: ProfileSkillsProps) {
  const [userSkills, setUserSkills] = useState<UserSkill[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Skill[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchUserSkills();
  }, [userId]);

  const fetchUserSkills = async () => {
    try {
      setIsLoading(true);
      const res = await api.get(`/UserSkill/by-user/${userId}`);
      const data = Array.isArray(res.data) ? res.data : (res.data?.data || []);
      setUserSkills(data);
    } catch (error) {
      console.error("Failed to fetch skills", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    try {
      const endpoint = query.trim() ? `/Skill/search?q=${query}` : '/Skill';
      const res = await api.get(endpoint);
      const data = Array.isArray(res.data) ? res.data : (res.data?.data || []);
      setSearchResults(data);
    } catch (error) {
      console.error("Skill discovery failed", error);
    }
  };

  const handleToggleAdd = () => {
    const nextState = !isAdding;
    setIsAdding(nextState);
    if (nextState && searchResults.length === 0) {
      handleSearch("");
    }
  };

  const handleAddSkill = async (skill: Skill) => {
    // 1. SYNCHRONOUSLY update the local state
    const optimisticUserSkill: UserSkill = {
      id: Date.now(), 
      userId: Number(userId),
      skillId: skill.id,
      skill: skill
    };

    const previousSkills = [...userSkills];
    setUserSkills(prev => [...prev, optimisticUserSkill]);
    
    // 2. SYNCHRONOUSLY close the search UI
    setSearchQuery("");
    setIsAdding(false);

    try {
      // 3. ASYNCHRONOUSLY execute the network request in the background
      const payload = {
        UserId: Number(userId),
        SkillId: Number(skill.id)
      };

      await api.post('/UserSkill', payload);
      
      // Removed re-fetch to prevent overwriting optimistic state
    } catch (error: any) {
      // 4. Revert the optimistic update on failure
      console.error('Optimistic update failed, rolling back...');
      setUserSkills(previousSkills);
      toast.error("Failed to save skill");
    }
  };

  const handleDeleteSkill = async (skillId: number) => {
    try {
      await api.delete(`/UserSkill/user/${userId}/skill/${skillId}`);
      setUserSkills(prev => prev.filter(s => s.skillId !== skillId));
      toast.success("Skill removed");
    } catch (error) {
      toast.error("Failed to remove skill");
    }
  };

  return (
    <div className="bg-white dark:bg-[#1d2226] rounded-xl border border-gray-200 dark:border-white/10 p-6 shadow-sm mt-2 transition-all">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Skills</h2>
        {isOwner && (
          <button 
            onClick={handleToggleAdd}
            className={`p-2 rounded-full transition-all ${
              isAdding 
                ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                : 'hover:bg-gray-100 dark:hover:bg-white/5 text-gray-600 dark:text-gray-400'
            }`}
          >
            {isAdding ? <X size={20} /> : <Plus size={20} />}
          </button>
        )}
      </div>

      {isAdding && isOwner && (
        <div className="mb-6 relative animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text"
              placeholder="Search skills (e.g. React, TypeScript...)"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/5 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600/20 dark:text-white transition-all"
              autoFocus
            />
          </div>
          
          {searchResults.length > 0 && (
            <div className="absolute z-50 w-full mt-1 bg-white dark:bg-[#1d2226] border border-gray-200 dark:border-white/10 rounded-lg shadow-xl overflow-hidden max-h-60 overflow-y-auto">
              {searchResults.map(skill => (
                <button
                  key={skill.id}
                  onClick={() => handleAddSkill(skill)}
                  disabled={isSubmitting}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 text-sm dark:text-gray-200 flex justify-between items-center border-b last:border-none border-gray-50 dark:border-white/5"
                >
                  <span className="font-medium">{skill.name}</span>
                  {isSubmitting ? <Loader2 size={14} className="animate-spin text-blue-600" /> : <Plus size={14} className="text-blue-600" />}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center py-4">
          <Loader2 className="animate-spin text-blue-600" />
        </div>
      ) : userSkills.length === 0 ? (
        <p className="text-sm text-gray-500 dark:text-gray-400 italic">No skills added yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {userSkills.map((us) => (
            <div 
              key={us.id} 
              className="group flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-sm font-semibold rounded-full border border-gray-200 dark:border-white/5 transition-all"
            >
              {us.skill?.name || 'Unknown Skill'}
              {isOwner && (
                <button 
                  onClick={() => handleDeleteSkill(us.skillId)}
                  className="p-0.5 hover:bg-gray-200 dark:hover:bg-white/10 rounded-full text-gray-500 dark:text-gray-400 transition-colors"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
