/* eslint-disable @next/next/no-img-element -- Original design assets are already optimized WebP files with explicit dimensions. */
export default function StudioImage({ alt = "", ...props }) {
  return <img alt={alt} {...props} />;
}
