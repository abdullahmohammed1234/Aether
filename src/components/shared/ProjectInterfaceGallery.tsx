import { useState } from 'react';
import type { ProjectGalleryImage } from '../../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface ProjectInterfaceGalleryProps {
  title: string;
  accent: string;
  images: ProjectGalleryImage[];
  compact?: boolean;
}

export function ProjectInterfaceGallery({
  title,
  accent,
  images,
  compact = false,
}: ProjectInterfaceGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images.length) return null;

  const isPortraitGallery = images.every((image) => image.orientation === 'portrait');
  const active = images[Math.min(activeIndex, images.length - 1)];

  return (
    <div className={compact ? 'mt-8' : ''}>
      <div
        className={`flex flex-wrap items-end justify-between gap-3 ${
          compact ? '' : 'border-b border-[#1B2230] pb-4'
        }`}
      >
        <div>
          <p className="font-jetbrains text-xs" style={{ color: accent }}>
            Product Interface Gallery
          </p>
          {!compact && (
            <h2 className="mt-2 font-bodoni text-3xl text-[#F0F2F5]">Interface Evidence</h2>
          )}
        </div>
        {!compact && (
          <p className="max-w-md text-sm leading-relaxed text-[#B7C0D0]">
            Production and prototype screens from {title}, shown separately from the lead architecture
            visual above. Select a frame for contextual detail.
          </p>
        )}
      </div>

      {!compact && (
        <div className="mt-6 border border-[#1B2230] bg-[#080A0F] p-3 sm:p-4">
          <EditorialImage
            src={active.src}
            alt={active.alt}
            aspectClass={isPortraitGallery ? 'aspect-[9/16] max-h-[560px] mx-auto' : 'aspect-[16/9]'}
            fit="contain"
            caption={active.caption}
          />
          <p className="mt-3 font-jetbrains text-[11px] text-[#B7C0D0]">
            Frame {activeIndex + 1} of {images.length}
          </p>
        </div>
      )}

      {isPortraitGallery ? (
        <div
          className={`grid grid-cols-2 gap-4 sm:grid-cols-4 ${compact ? 'mt-5' : 'mt-5 gap-5'}`}
          role="listbox"
          aria-label={`${title} interface frames`}
        >
          {images.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              role="option"
              aria-selected={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={`mx-auto w-full max-w-[220px] border p-2.5 text-left transition-colors ${
                index === activeIndex
                  ? 'border-[#648BFF] bg-[#11151D]'
                  : 'border-[#1B2230] bg-[#080A0F] hover:border-[#B7C0D0]/40'
              }`}
            >
              <EditorialImage
                src={image.src}
                alt={image.alt}
                aspectClass="aspect-[9/19.5]"
                fit="contain"
                caption={undefined}
              />
              <p className="mt-2 text-center font-jetbrains text-[10px] leading-relaxed text-[#B7C0D0]/75">
                {image.caption.split(' — ')[0]}
              </p>
            </button>
          ))}
        </div>
      ) : (
        <div
          className={`grid gap-4 ${compact ? 'mt-5 sm:grid-cols-2 lg:grid-cols-3' : 'mt-5 gap-5'} ${
            !compact && images.length === 1 ? 'md:max-w-4xl md:grid-cols-1' : ''
          } ${images.length > 1 ? 'sm:grid-cols-2 lg:grid-cols-3' : ''}`}
          role="listbox"
          aria-label={`${title} interface frames`}
        >
          {images.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              role="option"
              aria-selected={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={`border p-2.5 text-left transition-colors ${
                index === activeIndex
                  ? 'border-[#648BFF] bg-[#11151D]'
                  : 'border-[#1B2230] bg-[#080A0F] hover:border-[#B7C0D0]/40'
              }`}
            >
              <EditorialImage
                src={image.src}
                alt={image.alt}
                aspectClass="aspect-[16/9]"
                fit="contain"
                caption={compact ? undefined : undefined}
              />
              <p className="mt-2 font-jetbrains text-[10px] leading-relaxed text-[#B7C0D0]/75">
                {image.caption.split(' — ')[0]}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
