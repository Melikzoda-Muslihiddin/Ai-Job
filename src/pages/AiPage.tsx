import AiSidebar from '../components/ai/AiSidebar.tsx';
import AiWorkspace from '../components/ai/AiWorkspace.tsx';

export default function AiPage() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* LEFT COLUMN: AI Tools Menu (25%) */}
        <div className="md:col-span-1">
          <AiSidebar />
        </div>

        {/* MAIN COLUMN: AI Interaction Workspace (75%) */}
        <div className="md:col-span-3">
          <AiWorkspace />
        </div>

      </div>
    </div>
  );
}
