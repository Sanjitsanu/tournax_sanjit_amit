import { useState } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  forceDarkSurface?: boolean;
}

const OFFICIAL_LOGO_PATH = '/assets/aistudio/d87300a7-f955-44b2-8710-561e398cd1b6_5e089762.png';

export function BrandLogo({ size = 'md', forceDarkSurface = false }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  const badgeSize =
    size === 'sm'
      ? 'w-9 h-9'
      : size === 'lg'
      ? 'w-12 h-12'
      : 'w-11 h-11';

  const textClass =
    size === 'sm'
      ? 'text-xl'
      : size === 'lg'
      ? 'text-3xl'
      : 'text-2xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`${badgeSize} rounded-full overflow-hidden border border-red-600/70 bg-black inline-flex items-center justify-center shrink-0 shadow-sm`}
      >
        {!imgError ? (
          <img
            src={OFFICIAL_LOGO_PATH}
            alt="THETOURNAX Official Logo"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center scale-[1.06]"
          />
        ) : (
          <svg
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
            className="w-full h-full p-1"
          >
            <circle cx="20" cy="20" r="18" fill="#090909" stroke="#DC2626" strokeWidth="2.4" />
            <path d="M12 13H28V16.5H22V28H18V16.5H12V13Z" fill="#FFFFFF" />
          </svg>
        )}
      </span>

      <span
        className={`font-display font-extrabold tracking-wider leading-none ${textClass} ${
          forceDarkSurface ? 'text-white' : 'text-[#090909] dark:text-white'
        }`}
      >
        THE<span className="text-[#DC2626] dark:text-[#FF7518]">TOURNAX</span>
      </span>
    </span>
  );
}
