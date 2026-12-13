import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#1B1612',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg viewBox="0 0 40 40" width="140" height="140" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M20 8 C 14 16, 11 20, 11 24.5 a 9 9 0 0 0 18 0 c 0 -4.5 -3 -8.5 -9 -16.5 z"
            fill="#C0532E"
          />
          <path
            d="M16.5 22 q 0 3.5 3.5 4.5"
            stroke="#F5EFE2"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
            opacity="0.75"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
