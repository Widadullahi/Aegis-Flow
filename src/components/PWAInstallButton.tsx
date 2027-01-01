import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export function PWAInstallButton({ compact = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        aria-label="Install App"
        title="Install App"
        className={
          compact
            ? 'inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 text-[12.5px] font-medium text-slate-200 bg-white/[0.06] border border-white/[0.1] rounded-md hover:bg-white/[0.12] hover:text-white transition-colors whitespace-nowrap shrink-0'
            : 'inline-flex items-center justify-center gap-2 px-3.5 py-2 text-[13px] font-medium text-slate-200 bg-white/[0.06] border border-white/[0.1] rounded-md hover:bg-white/[0.12] hover:text-white transition-colors whitespace-nowrap shrink-0'
        }
      >
        <Download className="h-3.5 w-3.5 text-[#60A5FA] shrink-0" />
        <span className={compact ? 'hidden sm:inline' : ''}>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label="Install on iOS"
          title="Install on iOS"
          className={
            compact
              ? 'inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 text-[12.5px] font-medium text-slate-200 bg-white/[0.06] border border-white/[0.1] rounded-md hover:bg-white/[0.12] hover:text-white transition-colors whitespace-nowrap shrink-0'
              : 'inline-flex items-center justify-center gap-2 px-3.5 py-2 text-[13px] font-medium text-slate-200 bg-white/[0.06] border border-white/[0.1] rounded-md hover:bg-white/[0.12] hover:text-white transition-colors whitespace-nowrap shrink-0'
          }
        >
          <Share className="h-3.5 w-3.5 text-[#60A5FA] shrink-0" />
          <span className={compact ? 'hidden sm:inline' : ''}>Install on iOS</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-xl bg-[#0B101B] border border-white/[0.12] p-6 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[16px] font-semibold text-white">Install AegisFlow on iOS</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
                  className="p-1 text-slate-400 hover:text-white rounded"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ol className="space-y-2 text-[13.5px] leading-relaxed text-slate-300 list-decimal list-inside">
                <li>
                  Tap the <strong className="text-white">Share</strong> icon in Safari&apos;s toolbar.
                </li>
                <li>
                  Scroll down and tap <strong className="text-white">Add to Home Screen</strong>.
                </li>
                <li>
                  Tap <strong className="text-white">Add</strong> to launch AegisFlow full-screen.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full rounded-md bg-[#2563EB] py-2 text-[13px] font-medium text-white hover:bg-[#1D4ED8] transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
