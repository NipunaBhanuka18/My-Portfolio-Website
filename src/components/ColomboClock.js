'use client';

import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

export default function ColomboClock({ timeZone = 'Asia/Colombo', city = 'Colombo' }) {
  // Rendered empty on the server to avoid a hydration mismatch.
  const [time, setTime] = useState(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <span className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/80 bg-white/60 px-3.5 font-mono text-xs text-muted">
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-moss opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-accent" />
      </span>
      <Clock className="size-3.5" aria-hidden="true" />
      <span>
        {city} · <time className="tabular-nums text-ink">{time ?? '--:-- --'}</time> (GMT+5:30)
      </span>
    </span>
  );
}
