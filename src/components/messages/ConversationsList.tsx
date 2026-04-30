import { Search, MoreHorizontal, SquarePen } from 'lucide-react';
import { cn } from '../../lib/utils.ts';

export default function ConversationsList() {
  const conversations = [
    { id: 1, name: 'Alex Johnson', date: 'Apr 28', message: 'The new design looks promising!', unread: true },
    { id: 2, name: 'Microsoft Recruitment', date: 'Apr 25', message: 'We have reviewed your application.', unread: false },
    { id: 3, name: 'Sarah Chen', date: 'Apr 22', message: 'Are you available for a quick sync?', unread: false },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="p-3 border-b border-gray-100 flex items-center justify-between">
        <h3 className="font-semibold text-sm">Messaging</h3>
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-gray-100 rounded-full text-gray-500"><MoreHorizontal size={18} /></button>
          <button className="p-1.5 hover:bg-gray-100 rounded-full text-gray-500"><SquarePen size={18} /></button>
        </div>
      </div>

      {/* Search */}
      <div className="p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input 
            type="text" 
            placeholder="Search messages" 
            className="w-full bg-gray-100 border-none rounded py-1.5 pl-10 pr-4 text-sm outline-none focus:ring-1 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="px-3 py-1 flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {['Focused', 'Unread', 'My Connections', 'InMail'].map((filter, i) => (
          <button 
            key={filter} 
            className={cn(
              "whitespace-nowrap px-3 py-1 rounded-full text-xs font-semibold border transition-colors",
              i === 0 ? "bg-green-700 text-white border-green-700" : "bg-white text-gray-500 border-gray-300 hover:bg-gray-100"
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {conversations.map((conv) => (
          <div 
            key={conv.id} 
            className={cn(
              "flex gap-3 p-3 cursor-pointer hover:bg-gray-50 border-l-4 transition-all",
              conv.unread ? "border-green-700 bg-blue-50/30" : "border-transparent"
            )}
          >
            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
              <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(conv.name)}&background=random`} alt={conv.name} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline">
                <h4 className={cn("text-sm truncate", conv.unread ? "font-bold text-black" : "text-gray-900")}>{conv.name}</h4>
                <span className="text-[10px] text-gray-500">{conv.date}</span>
              </div>
              <p className={cn("text-xs truncate", conv.unread ? "font-semibold text-gray-800" : "text-gray-500")}>
                {conv.message}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
