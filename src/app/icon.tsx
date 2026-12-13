import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#1B1612',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg viewBox="0 0 40 40" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M20 8 C 14 16, 11 20, 11 24.5 a 9 9 0 0 0 18 0 c 0 -4.5 -3 -8.5 -9 -16.5 z"
            fill="#C0532E"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
