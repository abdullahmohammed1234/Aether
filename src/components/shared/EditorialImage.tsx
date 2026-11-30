import { useState } from 'react';
import { Layers } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  caption?: string;
  tone?: 'dark' | 'light';
  priority?: boolean;
  fit?: 'cover' | 'contain';
}

const RESPONSIVE_WEBP_PLATES: Record<string, { fullW: number; mobileW: number }> = {
  '/src/assets/images/plate_track2give_conceptual.jpg': { fullW: 1280, mobileW: 720 },
  '/src/assets/images/plate_cyberseb_conceptual.jpg': { fullW: 1400, mobileW: 720 },
  '/src/assets/images/plate_sfu_msa_conceptual.jpg': { fullW: 1400, mobileW: 720 },
  '/src/assets/images/plate_eventforge_conceptual.jpg': { fullW: 1400, mobileW: 720 },
  '/src/assets/images/plate_qubiq_conceptual.jpg': { fullW: 1400, mobileW: 720 },
  '/src/assets/images/hybrid_closing_horizon_1795907837146.jpg': { fullW: 1376, mobileW: 720 },
  '/src/assets/images/admin_dashboard_sfumsa.png': { fullW: 1400, mobileW: 720 },
  '/src/assets/images/connect_interface_sfumsa.png': { fullW: 1400, mobileW: 720 },
  '/src/assets/images/ems_interface_sfumsa.png': { fullW: 1400, mobileW: 720 },
  '/src/assets/images/socreboard_interface_cyber-seb_shop.png': { fullW: 1400, mobileW: 720 },
};

const PORTRAIT_WEBP_SCREENS = new Set([
  '/src/assets/images/landing_page_track2give.jpg',
  '/src/assets/images/scan_page_track2give.png',
  '/src/assets/images/dashboard_page_track2give.png',
  '/src/assets/images/ai_chef_page_track2give.png',
]);

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/10]',
  caption,
  tone = 'dark',
  priority = false,
  fit = 'cover',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const responsiveMeta = RESPONSIVE_WEBP_PLATES[src];
  const fullWebpSrc = responsiveMeta
    ? src.replace(/\.(jpg|png)$/i, '.webp')
    : PORTRAIT_WEBP_SCREENS.has(src)
      ? src.replace(/\.(jpg|png)$/i, '.webp')
      : null;
  const mobileWebpSrc = responsiveMeta
    ? src.replace(/\.(jpg|png)$/i, '-720.webp')
    : null;
  const webpSrcSet =
    responsiveMeta && mobileWebpSrc && fullWebpSrc
      ? `${mobileWebpSrc} ${responsiveMeta.mobileW}w, ${fullWebpSrc} ${responsiveMeta.fullW}w`
      : fullWebpSrc;

  return (
    <figure className="w-full">
      <div
        className={`relative overflow-hidden ${aspectClass} ${tone === 'dark' ? 'bg-[#11151D]' : 'bg-[#E6E1D8]'
          } ${className}`}
      >
        {!failed ? (
          <picture className="block h-full w-full">
            {webpSrcSet && (
              <source
                srcSet={webpSrcSet}
                sizes={
                  responsiveMeta
                    ? '(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 92vw, 1360px'
                    : undefined
                }
                type="image/webp"
              />
            )}
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding={priority ? 'sync' : 'async'}
              fetchPriority={priority ? 'high' : 'auto'}
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className={`h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${fit === 'contain' ? 'object-contain object-center' : 'object-cover'
                }`}
            />
          </picture>
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center ${tone === 'dark'
              ? 'bg-gradient-to-br from-[#11151D] via-[#0B0E15] to-[#1B2230] text-[#B7C0D0]'
              : 'bg-gradient-to-br from-[#EFECE5] to-[#DFD9CE] text-[#3F3E3A]'
              }`}
          >
            <Layers className="h-6 w-6 opacity-60" aria-hidden="true" />
            <span className="max-w-xs text-xs leading-relaxed opacity-80">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          className={`mt-3 text-xs leading-relaxed ${tone === 'dark' ? 'text-[#B7C0D0]/75' : 'text-[#4A4945]'
            }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
