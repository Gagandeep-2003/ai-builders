"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { touchPresenceAction } from "@/app/actions/presence";

export function PortalAutoSync({ refreshMs = 0 }: { refreshMs?: number }) {
  const router = useRouter();

  useEffect(() => {
    if (refreshMs <= 0) return;

    let lastRefresh = Date.now();
    const refresh = () => {
      if (document.visibilityState !== "visible") return;
      const now = Date.now();
      if (now - lastRefresh < 45_000) return;
      lastRefresh = now;
      router.refresh();
    };

    const timer = window.setInterval(refresh, refreshMs);
    const onVisibility = () => {
      if (document.visibilityState === "visible") refresh();
    };

    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [refreshMs, router]);

  useEffect(() => {
    let stopped = false;

    const touchPresence = () => {
      if (document.visibilityState !== "visible") return;
      void touchPresenceAction().catch(() => {
        if (!stopped) {
          console.warn("Unable to update portal presence");
        }
      });
    };

    touchPresence();
    const timer = window.setInterval(touchPresence, 60_000);
    const onVisibility = () => touchPresence();

    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopped = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return null;
}
