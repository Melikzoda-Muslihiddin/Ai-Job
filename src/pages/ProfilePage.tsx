import ProfileHero from '../components/profile/ProfileHero.tsx';
import ProfileAnalytics from '../components/profile/ProfileAnalytics.tsx';
import ProfileExperience from '../components/profile/ProfileExperience.tsx';
import ProfileRightSidebar from '../components/profile/ProfileRightSidebar.tsx';

export default function ProfilePage() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* MAIN PROFILE CONTENT: 75% */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <ProfileHero />
          <ProfileAnalytics />
          <ProfileExperience />
        </div>

        {/* RIGHT SIDEBAR: 25% */}
        <div className="hidden lg:block lg:col-span-1">
          <ProfileRightSidebar />
        </div>

      </div>
    </div>
  );
}
