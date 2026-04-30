import { Sparkles, FileSearch, Target, FileText, Wand2, History, Bot } from 'lucide-react';
import { cn } from '../../lib/utils.ts';

export default function AiSidebar() {
  const tools = [
    { name: 'Chat Assistant', icon: Bot, active: true },
    { name: 'Analyze CV', icon: FileSearch, active: false },
    { name: 'Skill Gap Analyzer', icon: Target, active: false },
    { name: 'Cover Letter Generator', icon: FileText, active: false },
    { name: 'Improve Job Description', icon: Wand2, active: false },
  ];

  const recentChats = [
    'Frontend Resume Review',
    'React Interview Prep',
    'Senior Dev Skill Gap',
  ];

  return (
    <div className="space-y-4">
      {/* AI Workspace Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center gap-2">
          <Sparkles className="text-blue-600" size={20} />
          <h3 className="font-bold text-base text-gray-800">AI Workspace</h3>
        </div>
        <div className="py-2">
          {tools.map((tool) => (
            <button 
              key={tool.name} 
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors",
                tool.active 
                  ? "bg-blue-50 text-blue-600 border-r-4 border-blue-600" 
                  : "text-gray-600 hover:bg-gray-50 hover:text-black"
              )}
            >
              <tool.icon size={18} />
              {tool.name}
            </button>
          ))}
        </div>

        <div className="border-t border-gray-100 mt-2 p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider">
            <History size={14} />
            Recent Chats
          </div>
          <div className="space-y-2">
            {recentChats.map((chat) => (
              <button 
                key={chat} 
                className="w-full text-left text-sm text-gray-600 hover:text-blue-600 hover:underline truncate"
              >
                {chat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
