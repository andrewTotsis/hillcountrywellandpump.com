import { SVGProps } from 'react';

// Water-drop-meets-pump mark for Hill Country Well & Pump.
// Rendered inline so it scales cleanly across header, footer, and OG/share contexts.
export function LogoMark({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      {...rest}
    >
      {/* rounded ink badge */}
      <rect x="0" y="0" width="40" height="40" rx="8" fill="#1B1612" />
      {/* water drop body */}
      <path
        d="M20 9.5 C 14.5 16, 12 20, 12 24 a 8 8 0 0 0 16 0 c 0 -4 -2.5 -8 -8 -14.5 z"
        fill="#C0532E"
      />
      {/* highlight inside drop */}
      <path
        d="M16.5 22 q 0 3 3 4"
        stroke="#F5EFE2"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}
