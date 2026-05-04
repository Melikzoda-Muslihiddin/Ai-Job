import { useEffect, useState } from 'react';
import { api } from '../lib/axios.ts';
import { toast } from 'sonner';
import { UserPlus, Loader2, Check, X } from 'lucide-react';
import NetworkSidebar from '../components/network/NetworkSidebar.tsx';

export default function NetworkPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [pendingRequests, setPendingRequests] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchNetworkData = async () => {
    try {
      setIsLoading(true);
      
      // Fetch directory and pending in parallel
      const [dirRes, pendRes] = await Promise.all([
        api.get('/User/directory'),
        api.get('/Connection/pending')
      ]);

      const allUsers = Array.isArray(dirRes.data) ? dirRes.data : (dirRes.data?.data || []);
      const pendingData = Array.isArray(pendRes.data) ? pendRes.data : (pendRes.data?.data || []);
      
      let currentId = null;
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          currentId = payload.sub || payload.id;
        } catch (e) {
          console.error("Token decode error", e);
        }
      }

      const filtered = allUsers.filter((u: any) => 
        currentId ? String(u.id) !== String(currentId) : true
      );
      
      setUsers(filtered);
      setPendingRequests(pendingData);
    } catch (error) {
      console.error("Network data fetch failed:", error);
      toast.error("Failed to load network data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNetworkData();
  }, []);

  const handleConnect = async (addresseeId: number) => {
    try {
      await api.post(`/Connection/send/${addresseeId}`);
      setUsers(prev => prev.filter(user => user.id !== addresseeId));
      toast.success("Connection request sent!");
    } catch (error: any) {
      console.error("Failed to connect:", error);
      toast.error("Could not send request.");
    }
  };

  const handleRespond = async (connectionId: number, status: 'Accepted' | 'Rejected') => {
    try {
      await api.put(`/Connection/${connectionId}/respond`, { status });
      setPendingRequests(prev => prev.filter(req => req.id !== connectionId));
      toast.success(status === 'Accepted' ? "Connection accepted!" : "Request declined");
    } catch (error) {
      console.error("Failed to respond to connection", error);
      toast.error("Action failed");
    }
  };

  const getFullImageUrl = (path: string | undefined | null) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    return `https://backendaijob.onrender.com${path.startsWith('/') ? '' : '/'}${path}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        <div className="md:col-span-1">
          <NetworkSidebar />
        </div>

        <div className="md:col-span-3 space-y-6">
          
          {/* PENDING INVITATIONS SECTION */}
          {pendingRequests.length > 0 && (
            <div className="bg-white dark:bg-[#1d2226] rounded-xl border border-gray-200 dark:border-white/10 shadow-sm p-6 transition-colors">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Pending Invitations ({pendingRequests.length})</h2>
              <div className="flex flex-col gap-4">
                {pendingRequests.map(req => {
                  const sender = req.requester || req.user || req;
                  const avatarUrl = sender.profile?.avatarUrl || sender.avatarUrl;
                  const initials = sender.fullName ? sender.fullName.substring(0, 2).toUpperCase() : 'U';

                  return (
                    <div key={req.id} className="flex items-center justify-between border-b border-gray-100 dark:border-white/5 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full overflow-hidden bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold border border-gray-200 dark:border-white/10 shadow-sm">
                          {avatarUrl ? (
                            <img src={getFullImageUrl(avatarUrl)} alt="Avatar" className="w-full h-full object-cover" />
                          ) : (
                            initials
                          )}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 dark:text-white">{sender.fullName}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{sender.profile?.headline || 'Professional Member'}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleRespond(req.id, 'Rejected')}
                          className="px-4 py-2 text-gray-500 dark:text-gray-400 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-white/5 rounded-full transition-all"
                        >
                          Ignore
                        </button>
                        <button 
                          onClick={() => handleRespond(req.id, 'Accepted')}
                          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-full shadow-lg shadow-blue-600/20 transition-all active:scale-95 flex items-center gap-2"
                        >
                          <Check size={16} /> Accept
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SUGGESTIONS SECTION */}
          <div className="bg-white dark:bg-[#1d2226] rounded-xl border border-gray-200 dark:border-white/10 shadow-sm p-6 transition-colors">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Discover professionals you may know</h2>
            
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
                <p className="text-gray-500 font-medium">Finding potential connections...</p>
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-20 bg-gray-50 dark:bg-black/10 rounded-xl border-2 border-dashed border-gray-200 dark:border-white/5">
                <p className="text-gray-500 dark:text-gray-400">No new people found to connect with at the moment.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {users.map((user) => {
                  const avatarImage = user.profile?.avatarUrl || user.avatarUrl;
                  const initials = user.fullName ? user.fullName.substring(0, 2).toUpperCase() : 'U';
                  const headline = user.profile?.headline || user.headline || "Professional Member";

                  return (
                    <div 
                      key={user.id} 
                      className="bg-white dark:bg-[#2d3339] rounded-xl border border-gray-200 dark:border-white/5 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center overflow-hidden group"
                    >
                      <div className="h-16 w-full bg-gradient-to-r from-blue-400 to-indigo-500 dark:from-blue-900/40 dark:to-indigo-900/40" />
                      
                      <div className="px-4 pb-6 w-full flex flex-col items-center">
                        <div className="relative -mt-10 mb-3">
                          <div className="w-20 h-20 rounded-full border-4 border-white dark:border-[#2d3339] bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center overflow-hidden text-blue-600 dark:text-blue-400 font-bold text-xl shadow-sm">
                            {avatarImage ? (
                              <img 
                                src={getFullImageUrl(avatarImage)} 
                                alt={user.fullName} 
                                className="w-full h-full object-cover" 
                              />
                            ) : (
                              initials
                            )}
                          </div>
                        </div>
                        
                        <h3 className="font-bold text-gray-900 dark:text-white text-base hover:underline cursor-pointer line-clamp-1">
                          {user.fullName}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 h-8">
                          {headline}
                        </p>
                        
                        <div className="mt-6 w-full">
                          <button 
                            onClick={() => handleConnect(user.id)}
                            className="w-full flex items-center justify-center gap-2 py-2 border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-500 rounded-full font-bold text-sm hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all active:scale-95"
                          >
                            <UserPlus size={18} />
                            Connect
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
