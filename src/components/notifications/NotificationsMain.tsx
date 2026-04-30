import { MoreHorizontal, Bell, Briefcase, MessageSquare, ThumbsUp } from 'lucide-react';
import { cn } from '../../lib/utils.ts';

interface NotificationItemProps {
  icon: any;
  content: string;
  time: string;
  isUnread?: boolean;
}

function NotificationItem({ icon: Icon, content, time, isUnread }: NotificationItemProps) {
  return (
    <div className={cn(
      "p-4 flex items-start gap-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors cursor-pointer relative",
      isUnread ? "bg-blue-50/50" : "bg-white"
    )}>
      {isUnread && (
        <div className="absolute left-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-600 shadow-sm shadow-blue-600/50" />
      )}
      
      <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 flex-shrink-0">
        <Icon size={24} />
      </div>

      <div className="flex-1 min-w-0 pr-6">
        <p className={cn("text-sm leading-snug", isUnread ? "font-bold text-black" : "text-gray-700")}>
          {content}
        </p>
        <span className="text-xs text-gray-400 mt-1 block">{time}</span>
      </div>

      <button className="text-gray-400 hover:text-black p-1.5 rounded-full hover:bg-gray-100 transition-all">
        <MoreHorizontal size={20} />
      </button>
    </div>
  );
}

export default function NotificationsMain() {
  const filters = ['All', 'Jobs', 'My posts', 'Mentions'];

  return (
    <div className="space-y-2">
      {/* Filters Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-3 flex gap-2">
        {filters.map((filter, i) => (
          <button 
            key={filter}
            className={cn(
              "px-4 py-1 rounded-full text-xs font-bold border transition-all",
              i === 0 
                ? "bg-green-700 text-white border-green-700" 
                : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <NotificationItem 
          icon={Briefcase}
          isUnread={true}
          content="Microsoft posted a new Senior React Developer job in Redmond, WA that matches your profile."
          time="2h"
        />
        <NotificationItem 
          icon={ThumbsUp}
          isUnread={true}
          content="Alex Johnson and 12 others liked your recent post about AI infrastructure."
          time="4h"
        />
        <NotificationItem 
          icon={MessageSquare}
          isUnread={false}
          content="Sarah Chen mentioned you in a comment on her post: 'Great insights, Muslim!'"
          time="1d"
        />
        <NotificationItem 
          icon={Bell}
          isUnread={false}
          content="Your profile was viewed by 15 recruiters this week. Optimize your profile for better visibility."
          time="3d"
        />
      </div>
    </div>
  );
}
