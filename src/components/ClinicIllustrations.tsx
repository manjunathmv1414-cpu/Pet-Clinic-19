import React from 'react';

export function CloverPawsMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#087F8C" />
      <circle cx="15.5" cy="18" r="3.5" fill="#FFC857" />
      <circle cx="24" cy="14" r="3.8" fill="#64B66B" />
      <circle cx="32.5" cy="18" r="3.5" fill="#FFC857" />
      <path
        d="M24 21.5C18.5 21.5 14.5 26 14.5 31C14.5 34.8 17.5 37 21.2 37C22.8 37 23.4 36.2 24 36.2C24.6 36.2 25.2 37 26.8 37C30.5 37 33.5 34.8 33.5 31C33.5 26 29.5 21.5 24 21.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M24 25.5V31.5M21 28.5H27"
        stroke="#087F8C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PawPrintPattern({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="currentColor" className={className} aria-hidden="true">
      <ellipse cx="12" cy="14" rx="3" ry="4" transform="rotate(-18 12 14)" />
      <ellipse cx="20" cy="10" rx="3.2" ry="4.2" />
      <ellipse cx="28" cy="14" rx="3" ry="4" transform="rotate(18 28 14)" />
      <path d="M20 18C14.8 18 11 22 11 26.6C11 30 13.6 32 16.8 32C18.4 32 19.2 31.2 20 31.2C20.8 31.2 21.6 32 23.2 32C26.4 32 29 30 29 26.6C29 22 25.2 18 20 18Z" />
    </svg>
  );
}

export function BoneIllustration({ className = 'w-14 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M15 12C15 8.68629 12.3137 6 9 6C5.68629 6 3 8.68629 3 12C3 14.386 4.39247 16.4461 6.4126 17.4126C4.39247 18.3791 3 20.4392 3 22.8252C3 26.1389 5.68629 28.8252 9 28.8252C12.3137 28.8252 15 26.1389 15 22.8252C15 22.5432 14.9805 22.2657 14.9428 21.9942H57.0572C57.0195 22.2657 57 22.5432 57 22.8252C57 26.1389 59.6863 28.8252 63 28.8252C66.3137 28.8252 69 26.1389 69 22.8252C69 20.4392 67.6075 18.3791 65.5874 17.4126C67.6075 16.4461 69 14.386 69 12C69 8.68629 66.3137 6 63 6C59.6863 6 57 8.68629 57 12C57 12.282 57.0195 12.5595 57.0572 12.831H14.9428C14.9805 12.5595 15 12.282 15 12Z"
        fill="#FFE5D6"
        stroke="#087F8C"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ToyBallIllustration({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="19" fill="#FFC857" stroke="#193B50" strokeWidth="2.2" />
      <path
        d="M9 17C15 20 20 27 18 41"
        stroke="#087F8C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M39 17C33 20 28 27 30 41"
        stroke="#087F8C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="14" r="2.2" fill="#FFF9EF" />
    </svg>
  );
}

export function WaveDivider({
  fillColor = '#FFFFFF',
  flip = false,
}: {
  fillColor?: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-10 md:h-14 block"
      >
        <path
          d="M0 32C240 76 480 4 720 34C960 64 1200 12 1440 42V72H0V32Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}

export function FeatureIllustration({
  type,
}: {
  type: 'vets' | 'diagnostics' | 'compassion' | 'personalized';
}) {
  if (type === 'vets') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="18" fill="#E8F5EF" />
        <path
          d="M22 20V30C22 35.5228 26.4772 40 32 40C37.5228 40 42 35.5228 42 30V20"
          stroke="#087F8C"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="22" cy="18" r="3" fill="#64B66B" />
        <circle cx="42" cy="18" r="3" fill="#64B66B" />
        <path d="M32 40V46C32 48.2091 33.7909 50 36 50H40" stroke="#087F8C" strokeWidth="3" strokeLinecap="round" />
        <circle cx="43" cy="50" r="4" fill="#FFC857" stroke="#193B50" strokeWidth="2" />
      </svg>
    );
  }
  if (type === 'diagnostics') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="18" fill="#FFF3D1" />
        <rect x="16" y="18" width="32" height="24" rx="5" fill="#FFFFFF" stroke="#087F8C" strokeWidth="2.6" />
        <path
          d="M20 31H25L28 24L32 36L36 28L39 31H44"
          stroke="#64B66B"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M26 46H38" stroke="#193B50" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'compassion') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="18" fill="#FFE5D6" />
        <path
          d="M32 46C32 46 17 36.8 17 26.2C17 21.8 20.4 18.5 24.6 18.5C27.5 18.5 30.2 20.1 32 22.5C33.8 20.1 36.5 18.5 39.4 18.5C43.6 18.5 47 21.8 47 26.2C47 36.8 32 46 32 46Z"
          fill="#FFFFFF"
          stroke="#087F8C"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <circle cx="28" cy="29" r="2" fill="#FFC857" />
        <circle cx="36" cy="29" r="2" fill="#FFC857" />
        <path d="M30.5 34.5C31.4 35.4 32.6 35.4 33.5 34.5" stroke="#087F8C" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="18" fill="#E8F5EF" />
      <rect x="19" y="16" width="26" height="32" rx="5" fill="#FFFFFF" stroke="#087F8C" strokeWidth="2.6" />
      <rect x="25" y="13" width="14" height="6" rx="3" fill="#FFC857" stroke="#193B50" strokeWidth="2" />
      <path d="M25 27H39M25 34H36M25 41H32" stroke="#64B66B" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function ServiceVectorIcon({
  id,
  className = 'w-11 h-11',
}: {
  id: string;
  className?: string;
}) {
  const bgMap: Record<string, string> = {
    consultation: '#E8F5EF',
    vaccination: '#FFF3D1',
    surgery: '#FFE5D6',
    dental: '#E8F5EF',
    grooming: '#FFE5D6',
    nutrition: '#FFF3D1',
    diagnostics: '#E8F5EF',
    emergency: '#FFE5D6',
    preventive: '#E8F5EF',
    puppy: '#FFF3D1',
  };
  const bg = bgMap[id] ?? '#E8F5EF';

  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="52" height="52" rx="16" fill={bg} />
      {id === 'consultation' && (
        <>
          <path d="M19 18V26C19 30.97 23.03 35 28 35C32.97 35 37 30.97 37 26V18" stroke="#087F8C" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M28 35V40C28 41.66 29.34 43 31 43H35" stroke="#087F8C" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="38" cy="43" r="3.2" fill="#64B66B" />
        </>
      )}
      {id === 'vaccination' && (
        <>
          <path d="M35 15L41 21M22 34L36 20L39 23L25 37L19 39L22 34Z" stroke="#087F8C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 42L19 39" stroke="#193B50" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {id === 'surgery' && (
        <>
          <rect x="16" y="16" width="24" height="24" rx="7" fill="#FFFFFF" stroke="#087F8C" strokeWidth="2.4" />
          <path d="M28 22V34M22 28H34" stroke="#64B66B" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {id === 'dental' && (
        <path
          d="M21 18C18.5 18 16.5 20.5 17 24C17.8 29.5 19.8 39 22.8 39C24.8 39 25.5 32.5 28 32.5C30.5 32.5 31.2 39 33.2 39C36.2 39 38.2 29.5 39 24C39.5 20.5 37.5 18 35 18C32.8 18 30.8 19.4 28 19.4C25.2 19.4 23.2 18 21 18Z"
          fill="#FFFFFF"
          stroke="#087F8C"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}
      {id === 'grooming' && (
        <>
          <path d="M20 36L36 20" stroke="#087F8C" strokeWidth="3" strokeLinecap="round" />
          <path d="M18 22C18 18.69 20.69 16 24 16C26 16 27.7 17 28.8 18.4C29.9 17 31.6 16 33.6 16C36.91 16 39.6 18.69 39.6 22" stroke="#64B66B" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="20" cy="36" r="4" fill="#FFC857" stroke="#193B50" strokeWidth="2" />
        </>
      )}
      {id === 'nutrition' && (
        <>
          <path d="M15 30H41L38.5 39H17.5L15 30Z" fill="#FFFFFF" stroke="#087F8C" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M22 25C22 21.5 24.7 19 28 19C31.3 19 34 21.5 34 25" stroke="#64B66B" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {id === 'diagnostics' && (
        <>
          <circle cx="26" cy="26" r="9" fill="#FFFFFF" stroke="#087F8C" strokeWidth="2.6" />
          <path d="M33 33L40 40" stroke="#193B50" strokeWidth="3" strokeLinecap="round" />
          <path d="M22 26H25L27 23L29 29L30 26" stroke="#64B66B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {id === 'emergency' && (
        <>
          <path d="M28 16L39 36H17L28 16Z" fill="#FFFFFF" stroke="#087F8C" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M28 24V29M28 32.5V33" stroke="#193B50" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {id === 'preventive' && (
        <>
          <path d="M28 15L39 20V28C39 34.5 34.3 39.7 28 41.5C21.7 39.7 17 34.5 17 28V20L28 15Z" fill="#FFFFFF" stroke="#087F8C" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M23.5 28.5L26.8 31.8L33 25.2" stroke="#64B66B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {id === 'puppy' && (
        <>
          <circle cx="20" cy="22" r="2.6" fill="#087F8C" />
          <circle cx="28" cy="18" r="2.8" fill="#64B66B" />
          <circle cx="36" cy="22" r="2.6" fill="#087F8C" />
          <path d="M28 25C23.5 25 20.5 28.6 20.5 32.6C20.5 35.6 23 37.5 25.8 37.5C27 37.5 27.5 36.8 28 36.8C28.5 36.8 29 37.5 30.2 37.5C33 37.5 35.5 35.6 35.5 32.6C35.5 28.6 32.5 25 28 25Z" fill="#FFFFFF" stroke="#193B50" strokeWidth="2.2" />
        </>
      )}
    </svg>
  );
}

export function FriendlyPetDoodle({ type }: { type: 'dog' | 'cat' }) {
  if (type === 'cat') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
        <path
          d="M18 26L14 12L25 19C27.2 18.3 29.6 18 32 18C34.4 18 36.8 18.3 39 19L50 12L46 26C48 29 49 32.3 49 36C49 45.4 41.4 52 32 52C22.6 52 15 45.4 15 36C15 32.3 16 29 18 26Z"
          fill="#FFE5D6"
          stroke="#193B50"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="25" cy="33" r="2.4" fill="#193B50" />
        <circle cx="39" cy="33" r="2.4" fill="#193B50" />
        <path d="M30 38L32 40L34 38" stroke="#087F8C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 35H19M11 39H18M45 35H53M46 39H53" stroke="#087F8C" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
      <path
        d="M17 20C12 20 10 26 12 32C13 35 16 36 18 34V37C18 45.3 24.3 51 32 51C39.7 51 46 45.3 46 37V34C48 36 51 35 52 32C54 26 52 20 47 20C44.5 20 42.5 21.5 41.5 23.2C38.8 21.2 35.5 20 32 20C28.5 20 25.2 21.2 22.5 23.2C21.5 21.5 19.5 20 17 20Z"
        fill="#FFF3D1"
        stroke="#193B50"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="25.5" cy="32.5" r="2.5" fill="#193B50" />
      <circle cx="38.5" cy="32.5" r="2.5" fill="#193B50" />
      <ellipse cx="32" cy="37.5" rx="3.5" ry="2.5" fill="#087F8C" />
      <path d="M29 42C30.5 43.8 33.5 43.8 35 42" stroke="#193B50" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
