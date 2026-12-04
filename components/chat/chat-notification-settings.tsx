"use client";

import { useEffect, useState } from "react";
import { BellRing } from "lucide-react";

type AlertState = "checking" | "ready" | "needs-permission" | "needs-subscription" | "blocked" | "unsupported" | "unconfigured";

function applicationServerKey(value: string) {
  const padding = "=".repeat((4 - (value.length % 4)) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = window.atob(base64);
  return Uint8Array.from([...raw].map((character) => character.charCodeAt(0)));
}

async function getRegistration() {
  const registration = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
  await navigator.serviceWorker.ready;
  return registration;
}

export function ChatNotificationSettings() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<AlertState>("checking");
  const [working, setWorking] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!open) return;
    let active = true;
    async function inspect() {
      if (!("Notification" in window) || !("serviceWorker" in navigator) || !("PushManager" in window)) {
        if (active) setStatus("unsupported");
        return;
      }
      if (!process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY) {
        if (active) setStatus("unconfigured");
        return;
      }
      if (Notification.permission === "denied") {
        if (active) setStatus("blocked");
        return;
      }
      if (Notification.permission !== "granted") {
        if (active) setStatus("needs-permission");
        return;
      }
      const registration = await getRegistration();
      const subscription = await registration.pushManager.getSubscription();
      if (active) setStatus(subscription ? "ready" : "needs-subscription");
    }

    inspect().catch(() => active && setStatus("needs-subscription"));
    return () => {
      active = false;
    };
  }, [open]);

  const canEnable = status === "needs-permission" || status === "needs-subscription";
  const description = {
    checking: "Checking notification settings…",
    ready: "Background chat alerts are on.",
    "needs-permission": "Get chat alerts in this browser when the portal is closed.",
    "needs-subscription": "Finish connecting chat alerts for this browser.",
    blocked: "Allow notifications in your browser’s site settings, then reopen this section.",
    unsupported: "This browser doesn’t support background chat alerts.",
    unconfigured: "Background chat alerts are currently unavailable.",
  }[status];

  async function enableAlerts() {
    setWorking(true);
    setMessage("");
    try {
      const permission = Notification.permission === "granted"
        ? "granted"
        : await Notification.requestPermission();
      if (permission !== "granted") {
        setStatus(permission === "denied" ? "blocked" : "needs-permission");
        return;
      }

      const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
      if (!publicKey) {
        setStatus("unconfigured");
        return;
      }

      const registration = await getRegistration();
      const existing = await registration.pushManager.getSubscription();
      const subscription = existing ?? await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: applicationServerKey(publicKey),
      });
      const response = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(subscription.toJSON()),
      });
      if (!response.ok) throw new Error("Subscription could not be saved.");

      setStatus("ready");
    } catch {
      setStatus("needs-subscription");
      setMessage("Alerts could not be connected. Please try once more.");
    } finally {
      setWorking(false);
    }
  }

  return (
    <details
      className="w-fit max-w-md rounded-xl border border-border bg-bg-card/70"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className="cursor-pointer px-3 py-2 text-xs font-semibold text-text-secondary">
        <span className="inline-flex items-center gap-2">
          <BellRing className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          Background alerts
        </span>
      </summary>
      <div className="border-t border-border px-3 py-2.5">
        <p role="status" className="text-xs leading-5 text-text-secondary">{message || description}</p>
        {canEnable ? (
          <button
            type="button"
            disabled={working}
            onClick={enableAlerts}
            className="button-motion mt-2 rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-bg-base disabled:opacity-60"
          >
            {working ? "Connecting…" : status === "needs-subscription" ? "Finish setup" : "Enable alerts"}
          </button>
        ) : null}
      </div>
    </details>
  );
}
