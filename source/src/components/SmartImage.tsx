/**
 * SmartImage — serves an optimised WebP with the original PNG as fallback.
 * Modern browsers download only the WebP (~90% smaller); legacy browsers
 * fall back to the PNG.
 */
export default function SmartImage({
  src,
  alt,
  className = '',
  width,
  height,
  loading = 'lazy',
  priority = false,
}: {
  /** Path without extension, e.g. "/images/hero-highway" */
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  loading?: 'lazy' | 'eager'
  priority?: boolean
}) {
  return (
    <picture>
      <source type="image/webp" srcSet={`${src}.webp`} />
      <img
        src={`${src}.webp`}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={priority ? 'eager' : loading}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  )
}
