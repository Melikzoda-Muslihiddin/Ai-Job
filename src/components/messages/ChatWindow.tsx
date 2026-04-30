import { Image, Paperclip, Smile, Send, MoreHorizontal, Video } from 'lucide-react';

export default function ChatWindow() {
  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <div className="p-3 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-sm">Alex Johnson</h3>
          <span className="w-2 h-2 rounded-full bg-green-500" />
        </div>
        <div className="flex items-center gap-3 text-gray-500">
          <button className="hover:bg-gray-100 p-1.5 rounded-full"><Video size={18} /></button>
          <button className="hover:bg-gray-100 p-1.5 rounded-full"><MoreHorizontal size={18} /></button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="flex flex-col items-center py-6 border-b border-gray-50 mb-4">
          <div className="w-16 h-16 rounded-full overflow-hidden mb-2">
             <img src="https://ui-avatars.com/api/?name=Alex+Johnson&background=random" alt="Alex" />
          </div>
          <h4 className="font-semibold">Alex Johnson</h4>
          <p className="text-xs text-gray-500">Senior Software Architect at Netflix</p>
        </div>

        {/* Received */}
        <div className="flex gap-2">
          <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 mt-1">
             <img src="https://ui-avatars.com/api/?name=Alex+Johnson&background=random" alt="Alex" />
          </div>
          <div className="max-w-[80%] bg-gray-100 p-3 rounded-tr-xl rounded-br-xl rounded-bl-xl">
            <p className="text-sm">Hey Muslim! The new design looks promising. When can we discuss the integration?</p>
            <span className="text-[10px] text-gray-400 mt-1 block">10:45 AM</span>
          </div>
        </div>

        {/* Sent */}
        <div className="flex justify-end">
          <div className="max-w-[80%] bg-blue-600 text-white p-3 rounded-tl-xl rounded-bl-xl rounded-br-xl shadow-sm">
            <p className="text-sm">Thanks Alex! I am free tomorrow around 2 PM. Does that work for you?</p>
            <span className="text-[10px] text-blue-100 mt-1 block text-right">10:48 AM</span>
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="p-3 border-t border-gray-200 bg-white">
        <textarea 
          placeholder="Write a message..."
          className="w-full bg-gray-50 border-none rounded-lg p-3 text-sm min-h-[100px] outline-none focus:ring-1 focus:ring-blue-600 resize-none transition-all"
        />
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-4 text-gray-500">
            <button className="hover:text-blue-600 transition-colors"><Image size={20} /></button>
            <button className="hover:text-blue-600 transition-colors"><Paperclip size={20} /></button>
            <button className="hover:text-blue-600 transition-colors"><Smile size={20} /></button>
          </div>
          <button className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-colors flex items-center gap-2">
            Send <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
