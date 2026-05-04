import { useState, useEffect, useRef } from 'react';
import { api } from '../lib/axios.ts';
import { toast } from 'sonner';
import { Send, Loader2, MessageSquare, Plus, X } from 'lucide-react';

export default function MessagesPage() {
  const [conversations, setConversations] = useState<any[]>([]);
  const [activeConvId, setActiveConvId] = useState<number | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [myUserId, setMyUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setMyUserId(String(payload.sub || payload.id));
      } catch (e) {
        console.error("Failed to decode token", e);
      }
    }

    const fetchConversations = async () => {
      try {
        setIsLoading(true);
        const res = await api.get('/Conversation');
        const data = Array.isArray(res.data) ? res.data : (res.data?.data || []);
        setConversations(data);
      } catch (error) {
        console.error("Failed to fetch conversations", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchConversations();
  }, []);

  const handleSelectConversation = async (convId: number) => {
    setActiveConvId(convId);
    try {
      const res = await api.get(`/Message/by-conversation/${convId}`);
      const data = Array.isArray(res.data) ? res.data : (res.data?.data || []);
      setMessages(data);
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } catch (error) {
      console.error("Failed to fetch messages", error);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConvId) return;

    const content = newMessage;
    setNewMessage("");

    try {
      const res = await api.post('/Message', { conversationId: activeConvId, content });
      const sentMsg = res.data?.data || res.data || { 
        id: Date.now(), 
        content, 
        senderId: myUserId,
        createdAt: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, sentMsg]);
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } catch (error) {
      console.error("Failed to send message", error);
      toast.error("Failed to send message");
    }
  };

  const getPartnerInfo = (conv: any) => {
    const partner = String(conv.user1Id) === String(myUserId) ? conv.user2 : conv.user1;
    return {
      name: partner?.fullName || "Professional Member",
      avatar: partner?.profile?.avatarUrl || partner?.avatarUrl,
      headline: partner?.profile?.headline || "AI-JOB Member"
    };
  };

  const getFullImageUrl = (path: string | undefined | null) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    return `https://backendaijob.onrender.com${path.startsWith('/') ? '' : '/'}${path}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 h-[calc(100vh-100px)]">
      <div className="bg-white dark:bg-[#1d2226] border border-gray-200 dark:border-white/10 rounded-xl shadow-xl overflow-hidden flex h-full transition-all">
        
        {/* LEFT PANEL: Conversations (1/3) */}
        <div className="w-full md:w-1/3 border-r border-gray-200 dark:border-white/10 flex flex-col bg-gray-50/50 dark:bg-black/10">
          <div className="p-4 border-b border-gray-200 dark:border-white/5 bg-white dark:bg-[#1d2226]">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Messaging</h2>
          </div>

          <div className="flex-1 overflow-y-auto">
            {isLoading ? (
              <div className="flex justify-center p-10">
                <Loader2 className="animate-spin text-blue-600" />
              </div>
            ) : conversations.length === 0 ? (
              <div className="p-10 text-center text-gray-500">
                <MessageSquare className="mx-auto mb-2 opacity-20" size={48} />
                <p className="text-sm italic">No conversations yet.</p>
              </div>
            ) : (
              conversations.map(conv => {
                const partner = getPartnerInfo(conv);
                const isActive = activeConvId === conv.id;
                return (
                  <button
                    key={conv.id}
                    onClick={() => handleSelectConversation(conv.id)}
                    className={`w-full p-4 flex items-center gap-4 border-b border-gray-100 dark:border-white/5 transition-all text-left ${
                      isActive ? 'bg-white dark:bg-[#2d3339] shadow-sm z-10' : 'hover:bg-white dark:hover:bg-[#2d3339]/50'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-blue-100 dark:bg-blue-900/30 border border-gray-200 dark:border-white/10">
                      {partner.avatar ? (
                        <img src={getFullImageUrl(partner.avatar)} alt={partner.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-lg">
                          {partner.name[0]}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 dark:text-white truncate">{partner.name}</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{partner.headline}</p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Chat Workspace (2/3) */}
        <div className="hidden md:flex flex-1 flex-col bg-white dark:bg-[#1d2226]">
          {!activeConvId ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-10 text-center">
              <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/10 rounded-full flex items-center justify-center mb-4">
                <MessageSquare size={40} className="text-blue-200" />
              </div>
              <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300">Your Inbox</h3>
              <p className="text-sm max-w-xs">Select a conversation to start messaging and growing your professional network.</p>
            </div>
          ) : (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 dark:border-white/5 flex items-center gap-3 bg-white dark:bg-[#1d2226] z-10">
                {(() => {
                  const partner = getPartnerInfo(conversations.find(c => c.id === activeConvId));
                  return (
                    <>
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-blue-100 flex-shrink-0">
                        {partner.avatar ? (
                          <img src={getFullImageUrl(partner.avatar)} alt={partner.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-blue-600 font-bold">
                            {partner.name[0]}
                          </div>
                        )}
                      </div>
                      <h3 className="font-bold text-gray-800 dark:text-white">{partner.name}</h3>
                    </>
                  );
                })()}
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/30 dark:bg-black/20">
                {messages.map((msg, idx) => {
                  const isMine = String(msg.senderId) === String(myUserId);
                  return (
                    <div key={msg.id || idx} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        isMine 
                          ? 'bg-blue-600 text-white rounded-tr-none' 
                          : 'bg-white dark:bg-[#2d3339] text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-white/5 rounded-tl-none'
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white dark:bg-[#1d2226] border-t border-gray-200 dark:border-white/10">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input 
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Write a message..."
                    className="flex-1 bg-gray-100 dark:bg-black/40 border-none rounded-full px-5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600/20 dark:text-white"
                  />
                  <button 
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="bg-blue-600 text-white p-2.5 rounded-full hover:bg-blue-700 transition-all disabled:opacity-50 shadow-lg shadow-blue-600/20"
                  >
                    <Send size={18} />
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
