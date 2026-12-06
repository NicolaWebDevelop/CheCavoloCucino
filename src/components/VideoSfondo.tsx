import { useEffect, useRef } from 'react'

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
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (!attivo) return

    const video = videoRef.current
    if (!video) return

    const caricaVideo = () => {
      if (video.dataset.loaded === 'true') return
      video.dataset.loaded = 'true'
      video.src = src
      video.load()
      void video.play().catch(() => {
        // Il poster resta visibile se l'autoplay viene bloccato.
      })
    }

    if (typeof IntersectionObserver === 'undefined') {
      caricaVideo()
      return
    }

    const osservatore = new IntersectionObserver(
      (voci) => {
        if (voci.some((voce) => voce.isIntersecting)) {
          caricaVideo()
          osservatore.disconnect()
        }
      },
      { rootMargin: '200px 0px' },
    )

    osservatore.observe(video)
    return () => osservatore.disconnect()
  }, [attivo, src])

  if (!attivo) return null

  return (
    <video
      ref={videoRef}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}
