'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyText } from '@/lib/clipboard';
import { toast } from './Toaster';

const variants = {
  primary:
    'bg-white/60 text-ink border border-white/75 hover:border-accent/50 hover:text-accent-deep shadow-sm',
  ghost: 'bg-transparent text-ink border border-line hover:border-accent/50 hover:text-accent-deep',
};

export default function CopyEmailButton({ email, label = 'Copy Email', variant = 'primary', className = '' }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = async () => {
    if (await copyText(email)) {
      setCopied(true);
      toast('Email copied to clipboard', 'check');
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } else {
      // Clipboard unavailable: open the mail client instead.
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {copied ? <Check className="size-4 text-accent-deep" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied!' : label}</span>
    </button>
  );
}
