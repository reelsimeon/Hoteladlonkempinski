import { useState } from 'react';
import { BrandCrest } from './BrandCrest';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export function LuxuryImage({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover object-center',
}: LuxuryImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#2B2620] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`w-full h-full ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#2B2620] via-[#1E1B18] to-[#3B3227] text-[#CBB27F] p-6 text-center">
          <BrandCrest className="w-10 h-7 opacity-80" />
          <span className="font-serif text-lg tracking-wide text-[#F6F2EA]">{alt}</span>
        </div>
      )}
    </div>
  );
}
