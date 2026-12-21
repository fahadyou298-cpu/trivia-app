"use client";

import { useState } from "react";

interface BackupNotificationProps {
  categoryName: string;
}

/** Tells the player that live questions failed and backup questions are being used. */
export default function BackupNotification({ categoryName }: BackupNotificationProps) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div
      role="status"
      data-testid="backup-notification"
      className="mt-5 flex animate-fade-up items-start gap-3 rounded-2xl border border-amber-400/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-100"
    >
      <span aria-hidden className="text-lg leading-none">📡</span>
      <p className="flex-1">
        <strong className="font-semibold text-amber-200">Live questions are unavailable right now.</strong> We
        couldn&apos;t reach Open Trivia DB, so you&apos;re playing with <strong>backup questions</strong> from My
        Questions ({categoryName}).
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss notification"
        className="-m-1 rounded-lg p-1 text-amber-200/80 hover:bg-amber-500/20 hover:text-amber-100"
      >
        ✕
      </button>
    </div>
  );
}
