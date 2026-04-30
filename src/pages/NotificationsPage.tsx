import NotificationsLeft from '../components/notifications/NotificationsLeft.tsx';
import NotificationsMain from '../components/notifications/NotificationsMain.tsx';
import NotificationsRight from '../components/notifications/NotificationsRight.tsx';

export default function NotificationsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* LEFT COLUMN: Profile & Settings (Hidden on mobile) */}
        <div className="hidden md:block md:col-span-1">
          <NotificationsLeft />
        </div>

        {/* MAIN COLUMN: Notification List */}
        <div className="col-span-1 md:col-span-2">
          <NotificationsMain />
        </div>

        {/* RIGHT COLUMN: Ad & Footer (Hidden on mobile) */}
        <div className="hidden md:block md:col-span-1">
          <NotificationsRight />
        </div>

      </div>
    </div>
  );
}
