import { Trash2, Paperclip, Send, Bot, User, Sparkles } from 'lucide-react';

export default function AiWorkspace() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm min-h-[75vh] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
            <Sparkles size={18} />
          </div>
          <h2 className="font-bold text-gray-800">Chat Assistant</h2>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
          <Trash2 size={14} />
          Clear chat
        </button>
      </div>

      {/* Chat History Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30">
        
        {/* User Message */}
        <div className="flex flex-col items-end">
          <div className="max-w-[80%] bg-blue-600 text-white p-4 rounded-2xl rounded-tr-none shadow-sm">
            <p className="text-sm leading-relaxed">
              Can you analyze my resume for a Senior React position? I want to make sure I am highlighting the right skills for 2026.
            </p>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-400 font-medium">
             <span>You</span>
             <User size={12} />
          </div>
        </div>

        {/* AI Message */}
        <div className="flex flex-col items-start">
          <div className="flex gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0 mt-1">
              <Bot size={20} />
            </div>
            <div className="bg-white border border-gray-200 p-4 rounded-2xl rounded-tl-none shadow-sm">
              <p className="text-sm text-gray-800 leading-relaxed">
                Of course! I'd be happy to help you with that. For a **Senior React Developer** position in 2026, recruiters are looking for deep expertise in **React 19 Server Components**, advanced **state management with Jotai or Signals**, and proficiency in **AI-augmented development workflows**.
              </p>
              <p className="text-sm text-gray-800 leading-relaxed mt-3 font-medium">
                Please upload your CV using the attachment icon below, and I will perform a detailed gap analysis!
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-2 ml-11 text-xs text-blue-600 font-bold">
             <Sparkles size={12} />
             <span>AI Assistant</span>
          </div>
        </div>

      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-100 bg-white">
        <div className="max-w-4xl mx-auto flex items-end gap-3 bg-gray-50 p-2 rounded-2xl border border-gray-200">
          <button className="p-2.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
            <Paperclip size={22} />
          </button>
          <textarea 
            placeholder="Ask the AI assistant or paste your text..."
            className="flex-1 bg-transparent border-none p-2.5 text-sm outline-none resize-none max-h-32 min-h-[44px]"
            rows={1}
          />
          <button className="bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-600/20">
            <Send size={22} />
          </button>
        </div>
        <p className="text-center text-[10px] text-gray-400 mt-2">
          AI can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
}
