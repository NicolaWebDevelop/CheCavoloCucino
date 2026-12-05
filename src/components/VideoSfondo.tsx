type VideoSfondoProps = {
  attivo: boolean
  className: string
  src: string
  poster: string
}

export default function VideoSfondo({
  attivo,
  className,
  src,
  poster,
}: VideoSfondoProps) {
  if (!attivo) return null

  return (
    <video
      className={className}
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}