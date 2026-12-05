'use client';

import { Download } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { toast } from './Toaster';

/** Direct link to the CV PDF, with a "Downloading" toast. Used in the Hero, Navbar and mobile menu. */
export default function DownloadCvButton({ className = '', label = 'Download CV', onClick }) {
  return (
    <a
      href={profile.cvUrl}
      download={profile.cvFileName}
      onClick={(e) => {
        toast('Downloading CV…', 'download');
        onClick?.(e);
      }}
      className={className}
    >
      <Download className="size-4" aria-hidden="true" />
      {label}
    </a>
  );
}
