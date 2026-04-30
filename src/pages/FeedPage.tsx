import LeftSidebar from '../components/feed/LeftSidebar.tsx';
import MainFeed from '../components/feed/MainFeed.tsx';
import RightSidebar from '../components/feed/RightSidebar.tsx';

export default function FeedPage() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* LEFT COLUMN: Profile info */}
          <div className="md:col-span-1">
            <LeftSidebar />
          </div>

          {/* CENTER COLUMN: Main Feed */}
          <div className="md:col-span-2">
            <MainFeed />
          </div>

          {/* RIGHT COLUMN: Widgets & Footer */}
          <div className="hidden md:block md:col-span-1">
            <RightSidebar />
          </div>

      </div>
    </div>
  );
}
