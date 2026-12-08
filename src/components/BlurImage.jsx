import { useState } from 'react';

export function BlurImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  loading = 'lazy',
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-brand-tint/60 ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-700 ${
          loaded ? 'blur-0 scale-100 opacity-100' : 'blur-md scale-105 opacity-70'
        } ${className}`}
      />
    </div>
  );
}
