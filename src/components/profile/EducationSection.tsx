import { useState, useEffect } from 'react';
import { api } from '../../lib/axios.ts';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, X, Loader2, GraduationCap } from 'lucide-react';

interface Education {
  id: number | string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate?: string;
}

interface EduForm {
  school: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
}

const EMPTY_FORM: EduForm = {
  school: '',
  degree: '',
  fieldOfStudy: '',
  startDate: '',
  endDate: '',
};

interface Props {
  userId: string | number;
  isOwnProfile: boolean;
}

export default function EducationSection({ userId, isOwnProfile }: Props) {
  const [educations, setEducations] = useState<Education[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEduModalOpen, setIsEduModalOpen] = useState(false);
  const [editingEduId, setEditingEduId] = useState<number | string | null>(null);
  const [eduForm, setEduForm] = useState<EduForm>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | string | null>(null);

  useEffect(() => {
    if (!userId) return;
    const fetch = async () => {
      setIsLoading(true);
      try {
        const res = await api.get(`/UserEducation/by-user/${userId}`);
        const data = res.data?.data || res.data || [];
        setEducations(Array.isArray(data) ? data : []);
      } catch {
        setEducations([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, [userId]);

  const openAdd = () => {
    setEditingEduId(null);
    setEduForm(EMPTY_FORM);
    setIsEduModalOpen(true);
  };

  const openEdit = (edu: Education) => {
    setEditingEduId(edu.id);
    setEduForm({
      school: edu.institution || '',
      degree: edu.degree || '',
      fieldOfStudy: edu.fieldOfStudy || '',
      startDate: edu.startDate ? edu.startDate.substring(0, 10) : '',
      endDate: edu.endDate ? edu.endDate.substring(0, 10) : '',
    });
    setIsEduModalOpen(true);
  };

  const closeModal = () => {
    setIsEduModalOpen(false);
    setEditingEduId(null);
    setEduForm(EMPTY_FORM);
  };

  const handleSaveEducation = async () => {
    if (!eduForm.school.trim() || !eduForm.degree.trim() || !eduForm.startDate) {
      toast.error('School, degree, and start date are required.');
      return;
    }
    setIsSaving(true);

    const payload = {
      userId: Number(userId),
      institution: eduForm.school,
      degree: eduForm.degree,
      fieldOfStudy: eduForm.fieldOfStudy,
      startDate: eduForm.startDate,
      endDate: eduForm.endDate || null,
    };

    try {
      if (editingEduId === null) {
        const res = await api.post('/UserEducation', payload);
        const created: Education = res.data?.data || res.data;
        setEducations(prev => [...prev, created]);
        toast.success('Education added!');
      } else {
        await api.put(`/UserEducation/${editingEduId}`, payload);
        setEducations(prev =>
          prev.map(edu =>
            edu.id === editingEduId
              ? { ...edu, ...payload, id: editingEduId }
              : edu
          )
        );
        toast.success('Education updated!');
      }
      closeModal();
    } catch (err: any) {
      console.error('❌ Save education failed:', err.response?.data || err);
      toast.error('Failed to save education.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteEducation = async (id: number | string) => {
    setDeletingId(id);
    try {
      await api.delete(`/UserEducation/${id}`);
      setEducations(prev => prev.filter(edu => edu.id !== id));
      toast.success('Education removed.');
    } catch (err: any) {
      console.error('❌ Delete education failed:', err.response?.data || err);
      toast.error('Failed to delete education.');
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
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Education</h2>
          {isOwnProfile && (
            <button
              onClick={openAdd}
              className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Add education"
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
          ) : educations.length === 0 ? (
            <div className="flex flex-col items-center py-10 gap-2 text-gray-400 dark:text-gray-500">
              <GraduationCap size={32} />
              <p className="text-sm">
                {isOwnProfile ? 'Add your education to complete your profile.' : 'No education listed.'}
              </p>
              {isOwnProfile && (
                <button
                  onClick={openAdd}
                  className="mt-2 px-4 py-1.5 rounded-full border border-blue-600 text-blue-600 text-sm font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                >
                  + Add Education
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {educations.map(edu => (
                <div key={edu.id} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                  <div className="w-12 h-12 rounded bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0">
                    <GraduationCap size={22} className="text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{edu.institution}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ''}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                      {formatDate(edu.startDate)} – {formatDate(edu.endDate)}
                    </p>
                  </div>
                  {isOwnProfile && (
                    <div className="flex gap-1 flex-shrink-0">
                      <button
                        onClick={() => openEdit(edu)}
                        className="p-2 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                        aria-label="Edit"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteEducation(edu.id)}
                        disabled={deletingId === edu.id}
                        className="p-2 rounded-full text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-colors disabled:opacity-40"
                        aria-label="Delete"
                      >
                        {deletingId === edu.id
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

      {isEduModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white dark:bg-[#1d2226] rounded-2xl shadow-2xl w-full max-w-lg flex flex-col border border-gray-200 dark:border-gray-700 max-h-[90vh]"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                {editingEduId !== null ? 'Edit Education' : 'Add Education'}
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
                  School *
                </label>
                <input
                  type="text"
                  name="school"
                  value={eduForm.school}
                  onChange={(e) => setEduForm({ ...eduForm, [e.target.name]: e.target.value })}
                  placeholder="e.g. MIT"
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#0f1923] text-gray-900 dark:text-gray-100 text-sm px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  Degree *
                </label>
                <input
                  type="text"
                  name="degree"
                  value={eduForm.degree}
                  onChange={(e) => setEduForm({ ...eduForm, [e.target.name]: e.target.value })}
                  placeholder="e.g. Bachelor of Science"
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#0f1923] text-gray-900 dark:text-gray-100 text-sm px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  Field of Study
                </label>
                <input
                  type="text"
                  name="fieldOfStudy"
                  value={eduForm.fieldOfStudy}
                  onChange={(e) => setEduForm({ ...eduForm, [e.target.name]: e.target.value })}
                  placeholder="e.g. Computer Science"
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
                    value={eduForm.startDate}
                    onChange={(e) => setEduForm({ ...eduForm, [e.target.name]: e.target.value })}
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
                    value={eduForm.endDate}
                    onChange={(e) => setEduForm({ ...eduForm, [e.target.name]: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#0f1923] text-gray-900 dark:text-gray-100 text-sm px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                  <p className="text-xs text-gray-400 mt-1">Leave empty if currently enrolled</p>
                </div>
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
                onClick={handleSaveEducation}
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors disabled:opacity-60"
              >
                {isSaving && <Loader2 size={15} className="animate-spin" />}
                {isSaving ? 'Saving...' : editingEduId !== null ? 'Save Changes' : 'Add Education'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
