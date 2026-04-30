import { useAtomValue } from 'jotai';
import { userAtom } from '../../atoms/authAtom.ts';

export default function NotificationsLeft() {
  const user = useAtomValue(userAtom);

  return (
    <div className="space-y-2">
      {/* Mini Profile Card */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="h-12 bg-gray-200" />
        <div className="px-4 pb-4 text-center">
          <div className="relative -mt-6 flex justify-center mb-2">
            <div className="w-16 h-16 rounded-full border-2 border-white bg-white overflow-hidden shadow-sm">
              <img 
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || '')}&background=random`} 
                alt="Avatar" 
              />
            </div>
          </div>
          <h3 className="font-semibold text-sm">{user?.fullName}</h3>
          <p className="text-xs text-gray-500 mt-1">Frontend Developer at Microsoft</p>
        </div>
      </div>

      {/* Settings Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 text-center">
        <p className="text-sm font-semibold text-gray-800">Manage your notifications</p>
        <button className="text-blue-600 text-xs font-bold mt-2 hover:underline">
          View settings
        </button>
      </div>
    </div>
  );
}
