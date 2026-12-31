import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg border border-[#FBBF24]/40 bg-[#1C1405]/95 backdrop-blur-md px-3.5 py-2 text-[12.5px] font-medium text-[#FCD34D] shadow-xl"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      <span>Offline mode — cached workspace and last run remain available.</span>
    </div>
  );
}
