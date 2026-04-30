import ConversationsList from '../components/messages/ConversationsList.tsx';
import ChatWindow from '../components/messages/ChatWindow.tsx';

export default function MessagesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* MAIN MESSAGING APP: 75% */}
        <div className="lg:col-span-3">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm h-[80vh] overflow-hidden grid grid-cols-1 md:grid-cols-3">
            
            {/* Conversations List Pane */}
            <div className="md:col-span-1 border-r border-gray-200 h-full overflow-hidden">
              <ConversationsList />
            </div>

            {/* Chat Window Pane */}
            <div className="md:col-span-2 h-full overflow-hidden">
              <ChatWindow />
            </div>

          </div>
        </div>

        {/* RIGHT SIDEBAR: 25% */}
        <div className="hidden lg:block lg:col-span-1 space-y-4">
          {/* Ad Card */}
          <div className="bg-blue-900 rounded-xl p-6 text-white shadow-lg overflow-hidden relative group cursor-pointer">
            <div className="relative z-10">
              <h4 className="text-lg font-bold leading-tight mb-2">Your job search powered by your network</h4>
              <p className="text-xs text-blue-100 mb-4 opacity-80">See who's hiring in your circles and get a referral.</p>
              <button className="bg-white text-blue-900 px-4 py-1.5 rounded-full text-xs font-bold hover:bg-blue-50 transition-colors">
                Get Started
              </button>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-800 rounded-full blur-2xl group-hover:blur-3xl transition-all" />
          </div>

          {/* Footer */}
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 p-4 text-[11px] text-gray-500">
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Accessibility</a>
            <a href="#" className="hover:underline">Help Center</a>
            <a href="#" className="hover:underline">Privacy & Terms</a>
            <div className="w-full text-center mt-2 font-semibold">AI-JOB © 2026</div>
          </div>
        </div>

      </div>
    </div>
  );
}
