"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { BattlePlayLogo } from "@/components/battleplay-logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const emptySubscribe = () => () => {};

function subscribeStandalone(callback: () => void) {
  const mq = window.matchMedia("(display-mode: standalone)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getIsStandalone() {
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return window.matchMedia("(display-mode: standalone)").matches || Boolean(nav.standalone);
}

function getIsIOS() {
  const win = window as Window & { MSStream?: unknown };
  return /iPad|iPhone|iPod/.test(window.navigator.userAgent) && !win.MSStream;
}

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const isStandalone = useSyncExternalStore(subscribeStandalone, getIsStandalone, () => true);
  const isIOS = useSyncExternalStore(emptySubscribe, getIsIOS, () => false);

  useEffect(() => {
    if (isStandalone) return;

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, [isStandalone]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
    }
  };

  // If already installed or no prompt available (and not iOS), don't render anything
  if (isStandalone) return null;
  if (!deferredPrompt && !isIOS) return null;

  return (
    <Card className="mt-8 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 border-violet-500/30 bg-violet-900/10" tone="elevated">
      <div className="flex items-center gap-4">
        <BattlePlayLogo className="hidden sm:block" size={48} />
        <div>
          <h3 className="font-display text-lg font-black text-white uppercase tracking-wide">Install BattlePlay</h3>
          <p className="text-sm text-muted mt-1">Get the native app experience on your device.</p>
        </div>
      </div>

      {deferredPrompt ? (
        <Button 
          onClick={handleInstallClick}
          className="w-full sm:w-auto px-8 bg-violet-600 hover:bg-violet-500 text-white font-bold shadow-[0_0_15px_rgba(139,92,246,0.4)]"
        >
          Install App
        </Button>
      ) : isIOS ? (
        <div className="text-xs text-muted font-medium bg-black/40 p-3 rounded-lg border border-white/5">
          Tap <span className="font-bold text-white px-1">Share</span> then <span className="font-bold text-white px-1">Add to Home Screen</span>
        </div>
      ) : null}
    </Card>
  );
}
