import { getImageProps } from "next/image";

export interface PreloadImage {
  src: string;
  /**
   * Must match the `sizes` prop of the <Image fill> that renders this image,
   * so the browser picks the identical optimized variant and the page's
   * request is served from the HTTP cache. Omit when the <Image> omits it.
   */
  sizes?: string;
}

/**
 * Preloads the *optimized* (/_next/image) variant of each image, using the
 * same srcset/sizes that next/image generates for the page. This avoids
 * downloading the multi-megabyte originals from /public.
 */
export function preloadImages(images: readonly PreloadImage[]): Promise<void> {
  const seen = new Set<string>();
  const unique = images.filter(({ src, sizes }) => {
    const key = `${src}|${sizes ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return Promise.allSettled(
    unique.map(
      ({ src, sizes }) =>
        new Promise<void>((resolve) => {
          const { props } = getImageProps({ src, alt: "", fill: true, sizes });
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve(); // Don't block on failures
          // sizes/srcset must be set before src so the right candidate is chosen
          if (props.sizes) img.sizes = props.sizes;
          if (props.srcSet) img.srcset = props.srcSet;
          img.src = props.src;
        }),
    ),
  ).then(() => undefined);
}
