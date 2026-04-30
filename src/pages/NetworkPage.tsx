import NetworkSidebar from '../components/network/NetworkSidebar.tsx';
import NetworkMain from '../components/network/NetworkMain.tsx';

export default function NetworkPage() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* LEFT COLUMN: Network Management (25%) */}
        <div className="md:col-span-1">
          <NetworkSidebar />
        </div>

        {/* MAIN COLUMN: Invitations & Suggestions (75%) */}
        <div className="md:col-span-3">
          <NetworkMain />
        </div>

      </div>
    </div>
  );
}
