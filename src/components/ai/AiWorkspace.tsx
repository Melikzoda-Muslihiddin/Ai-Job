import { useState, useRef, useEffect } from 'react';
import { Trash2, Paperclip, Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { api } from '../../lib/axios.ts';

type Message = { role: 'user' | 'ai'; content: string };

export default function AiWorkspace() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: 'Hello! I am your AI-JOB assistant. How can I help you today?' }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isAiTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim() || isAiTyping) return;

    const userText = inputValue;
    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setInputValue("");
    setIsAiTyping(true);

    try {
      const res = await api.post('/Ai/ask', { prompt: userText });
      const aiResponseText = typeof res.data === 'string' ? res.data : (res.data?.answer || res.data?.result || "Done.");
      setMessages(prev => [...prev, { role: 'ai', content: aiResponseText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', content: 'Sorry, I encountered an error connecting to the server.' }]);
    } finally {
      setIsAiTyping(false);
    }
  };

  const handleClearChat = () => {
    setMessages([{ role: 'ai', content: 'Hello! I am your AI-JOB assistant. How can I help you today?' }]);
  };

  return (
    <div className="bg-white dark:bg-[#1d2226] rounded-xl border border-gray-200 dark:border-white/10 shadow-sm min-h-[75vh] flex flex-col overflow-hidden transition-colors">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-white dark:bg-[#1d2226]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
            <Sparkles size={18} />
          </div>
          <h2 className="font-bold text-gray-800 dark:text-white">Chat Assistant</h2>
        </div>
        <button 
          onClick={handleClearChat}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
        >
          <Trash2 size={14} />
          Clear chat
        </button>
      </div>

      {/* Chat History Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30 dark:bg-black/10"
      >
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            {msg.role === 'user' ? (
              <>
                <div className="max-w-[80%] bg-blue-600 text-white p-4 rounded-2xl rounded-tr-none shadow-sm">
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                </div>
                <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-400 font-medium">
                   <span>You</span>
                   <User size={12} />
                </div>
              </>
            ) : (
              <div className="flex flex-col items-start">
                <div className="flex gap-3 max-w-[85%]">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 flex-shrink-0 mt-1">
                    <Bot size={20} />
                  </div>
                  <div className="bg-white dark:bg-[#2d3339] border border-gray-200 dark:border-white/10 p-4 rounded-2xl rounded-tl-none shadow-sm">
                    <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-wrap">
                      {msg.content}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-2 ml-11 text-xs text-blue-600 dark:text-blue-400 font-bold">
                   <Sparkles size={12} />
                   <span>AI Assistant</span>
                </div>
              </div>
            )}
          </div>
        ))}

        {isAiTyping && (
          <div className="flex items-start gap-3 ml-1 animate-pulse">
            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
              <Loader2 size={18} className="animate-spin" />
            </div>
            <div className="bg-gray-100 dark:bg-[#2d3339] p-3 rounded-2xl rounded-tl-none">
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">AI is typing...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <form 
        onSubmit={handleSendMessage}
        className="p-4 border-t border-gray-100 dark:border-white/5 bg-white dark:bg-[#1d2226]"
      >
        <div className="max-w-4xl mx-auto flex items-end gap-3 bg-gray-50 dark:bg-black/20 p-2 rounded-2xl border border-gray-200 dark:border-white/10">
          <button 
            type="button"
            className="p-2.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all"
          >
            <Paperclip size={22} />
          </button>
          <textarea 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder="Ask the AI assistant or paste your text..."
            className="flex-1 bg-transparent border-none p-2.5 text-sm outline-none resize-none max-h-32 min-h-[44px] dark:text-white"
            rows={1}
            disabled={isAiTyping}
          />
          <button 
            type="submit"
            disabled={!inputValue.trim() || isAiTyping}
            className={`p-2.5 rounded-xl transition-all shadow-md ${
              !inputValue.trim() || isAiTyping
                ? 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed text-gray-500'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-600/20'
            }`}
          >
            <Send size={22} />
          </button>
        </div>
        <p className="text-center text-[10px] text-gray-400 mt-2">
          AI can make mistakes. Check important info.
        </p>
      </form>
    </div>
  );
}
