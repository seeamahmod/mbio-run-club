import { focus, photo, type PhotoName } from "../data/photos";

type Props = {
  name: PhotoName;
  alt: string;
  sizes: string;
  /** Tailwind classes, for example the object position of this frame */
  className?: string;
  priority?: boolean;
  /** Object position for this frame only */
  position?: string;
  /** Another crop of the same subject for screens below 768px */
  small?: PhotoName;
};

/** Fills its parent. The parent sets the size, radius and overflow. */
export function Photo({ name, alt, sizes, className = "", priority = false, position = focus[name], small }: Props) {
  const p = photo(name);
  const img = (
    <img
      src={p.src}
      srcSet={p.srcSet}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "auto" : "async"}
      fetchPriority={priority ? "high" : undefined}
      style={position ? { objectPosition: position } : undefined}
      className={`absolute inset-0 size-full object-cover ${className}`}
    />
  );
  if (!small) return img;
  return (
    <picture>
      <source media="(width < 768px)" srcSet={photo(small).srcSet} sizes={sizes} />
      {img}
    </picture>
  );
}

/** A photo at its own proportions, so nothing is cut. */
export function WholePhoto({ className = "", ...rest }: Props) {
  const { width, height } = photo(rest.name);
  return (
    <div className={`relative overflow-hidden rounded-card bg-paper ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <Photo {...rest} />
    </div>
  );
}
