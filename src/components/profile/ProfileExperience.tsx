import { useState, useEffect } from 'react';
import { api } from '../../lib/axios.ts';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, X, Loader2, Briefcase } from 'lucide-react';

interface Experience {
  id: number | string;
  company: string;
  title: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

interface ExpForm {
  company: string;
  title: string;
  startDate: string;
  endDate: string;
  description: string;
}

const EMPTY_FORM: ExpForm = {
  company: '',
  title: '',
  startDate: '',
  endDate: '',
  description: '',
};

interface Props {
  userId: string | number;
  isOwnProfile: boolean;
}

export default function ExperienceSection({ userId, isOwnProfile }: Props) {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isExpModalOpen, setIsExpModalOpen] = useState(false);
  const [editingExpId, setEditingExpId] = useState<number | string | null>(null);
  const [expForm, setExpForm] = useState<ExpForm>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | string | null>(null);

  useEffect(() => {
    if (!userId) return;
    const fetch = async () => {
      setIsLoading(true);
      try {
        const res = await api.get(`/UserExperience/by-user/${userId}`);
        const data = res.data?.data || res.data || [];
        setExperiences(Array.isArray(data) ? data : []);
      } catch {
        setExperiences([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, [userId]);

  const openAdd = () => {
    setEditingExpId(null);
    setExpForm(EMPTY_FORM);
    setIsExpModalOpen(true);
  };

  const openEdit = (exp: Experience) => {
    setEditingExpId(exp.id);
    setExpForm({
      company: exp.company || '',
      title: exp.title || '',
      startDate: exp.startDate ? exp.startDate.substring(0, 10) : '',
      endDate: exp.endDate ? exp.endDate.substring(0, 10) : '',
      description: exp.description || '',
    });
    setIsExpModalOpen(true);
  };

  const closeModal = () => {
    setIsExpModalOpen(false);
    setEditingExpId(null);
    setExpForm(EMPTY_FORM);
  };

  const handleSaveExperience = async () => {
    if (!expForm.company.trim() || !expForm.title.trim() || !expForm.startDate) {
      toast.error('Company, position, and start date are required.');
      return;
    }
    setIsSaving(true);

    const payload = {
      userId: Number(userId),
      company: expForm.company,
      title: expForm.title,
      startDate: expForm.startDate,
      endDate: expForm.endDate || null,
      description: expForm.description,
    };

    try {
      if (editingExpId === null) {
        const res = await api.post('/UserExperience', payload);
        const created: Experience = res.data?.data || res.data;
        setExperiences(prev => [...prev, created]);
        toast.success('Experience added!');
      } else {
        await api.put(`/UserExperience/${editingExpId}`, payload);
        setExperiences(prev =>
          prev.map(exp =>
            exp.id === editingExpId
              ? { ...exp, ...payload, id: editingExpId }
              : exp
          )
        );
        toast.success('Experience updated!');
      }
      closeModal();
    } catch (err: any) {
      console.error('❌ Save experience failed:', err.response?.data || err);
      toast.error('Failed to save experience.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteExperience = async (id: number | string) => {
    setDeletingId(id);
    try {
      await api.delete(`/UserExperience/${id}`);
      setExperiences(prev => prev.filter(exp => exp.id !== id));
      toast.success('Experience removed.');
    } catch (err: any) {
      console.error('❌ Delete experience failed:', err.response?.data || err);
      toast.error('Failed to delete experience.');
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'Present';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <>
      <div className="bg-white dark:bg-[#1d2226] border border-gray-200 dark:border-white/10 rounded-lg shadow-sm transition-colors">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Experience</h2>
          {isOwnProfile && (
            <button
              onClick={openAdd}
              className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Add experience"
            >
              <Plus size={20} />
            </button>
          )}
        </div>

        <div className="px-6 py-4">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 size={24} className="animate-spin text-blue-600" />
            </div>
          ) : experiences.length === 0 ? (
            <div className="flex flex-col items-center py-10 gap-2 text-gray-400 dark:text-gray-500">
              <Briefcase size={32} />
              <p className="text-sm">
                {isOwnProfile ? 'Add your work experience to stand out.' : 'No experience listed.'}
              </p>
              {isOwnProfile && (
                <button
                  onClick={openAdd}
                  className="mt-2 px-4 py-1.5 rounded-full border border-blue-600 text-blue-600 text-sm font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                >
                  + Add Experience
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {experiences.map(exp => (
                <div key={exp.id} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                  <div className="w-12 h-12 rounded bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                    <Briefcase size={22} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{exp.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{exp.company}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                      {formatDate(exp.startDate)} – {formatDate(exp.endDate)}
                    </p>
                    {exp.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1.5 whitespace-pre-wrap line-clamp-3">
                        {exp.description}
                      </p>
                    )}
                  </div>
                  {isOwnProfile && (
                    <div className="flex gap-1 flex-shrink-0">
                      <button
                        onClick={() => openEdit(exp)}
                        className="p-2 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                        aria-label="Edit"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteExperience(exp.id)}
                        disabled={deletingId === exp.id}
                        className="p-2 rounded-full text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-colors disabled:opacity-40"
                        aria-label="Delete"
                      >
                        {deletingId === exp.id
                          ? <Loader2 size={16} className="animate-spin" />
                          : <Trash2 size={16} />
                        }
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {isExpModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={closeModal}>
          <div className="bg-white dark:bg-[#1d2226] rounded-2xl shadow-2xl w-full max-w-lg flex flex-col border border-gray-200 dark:border-gray-700 max-h-[90vh]" onClick={e => e.stopPropagation()}>

            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                {editingExpId !== null ? 'Edit Experience' : 'Add Experience'}
              </h2>
              <button
                onClick={closeModal}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="overflow-y-auto p-6 flex-1 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  Company *
                </label>
                <input
                  type="text"
                  name="company"
                  value={expForm.company}
                  onChange={(e) => setExpForm({ ...expForm, [e.target.name]: e.target.value })}
                  placeholder="e.g. Google"
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#0f1923] text-gray-900 dark:text-gray-100 text-sm px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  Position *
                </label>
                <input
                  type="text"
                  name="title"
                  value={expForm.title}
                  onChange={(e) => setExpForm({ ...expForm, [e.target.name]: e.target.value })}
                  placeholder="e.g. Senior Frontend Engineer"
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#0f1923] text-gray-900 dark:text-gray-100 text-sm px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    value={expForm.startDate}
                    onChange={(e) => setExpForm({ ...expForm, [e.target.name]: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#0f1923] text-gray-900 dark:text-gray-100 text-sm px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                    End Date
                  </label>
                  <input
                    type="date"
                    name="endDate"
                    value={expForm.endDate}
                    onChange={(e) => setExpForm({ ...expForm, [e.target.name]: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#0f1923] text-gray-900 dark:text-gray-100 text-sm px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                  <p className="text-xs text-gray-400 mt-1">Leave empty if current role</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={4}
                  value={expForm.description}
                  onChange={(e) => setExpForm({ ...expForm, [e.target.name]: e.target.value })}
                  placeholder="Describe your responsibilities and achievements..."
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#0f1923] text-gray-900 dark:text-gray-100 text-sm px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button
                onClick={closeModal}
                disabled={isSaving}
                className="px-5 py-2 rounded-full border border-gray-400 text-gray-600 dark:text-gray-300 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveExperience}
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors disabled:opacity-60"
              >
                {isSaving && <Loader2 size={15} className="animate-spin" />}
                {isSaving ? 'Saving...' : editingExpId !== null ? 'Save Changes' : 'Add Experience'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
