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

    const schermoDesktop = window.matchMedia('(min-width: 768px)')
    const movimentoConsentito = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let osservatore: IntersectionObserver | null = null

    function fermaVideo() {
      osservatore?.disconnect()
      osservatore = null
      video?.pause()
      if (video?.hasAttribute('src')) {
        video.removeAttribute('src')
        video.load()
      }
    }

    function aggiornaVideo() {
      if (!video) return

      osservatore?.disconnect()
      osservatore = null

      // Su mobile non viene nemmeno scaricato l'MP4.
      if (!schermoDesktop.matches || !movimentoConsentito.matches) {
        fermaVideo()
        return
      }

      if (video.hasAttribute('src')) return

      function avviaVideo() {
        if (!video) return

        video.src = src
        video.load()
        void video.play().catch(() => {
          // Se l'autoplay non è consentito, resta visibile la foto di sfondo.
        })
      }

      if (typeof IntersectionObserver === 'undefined') {
        avviaVideo()
        return
      }

      osservatore = new IntersectionObserver(
        (voci) => {
          if (voci.some((voce) => voce.isIntersecting)) {
            osservatore?.disconnect()
            osservatore = null
            avviaVideo()
          }
        },
        { rootMargin: '200px 0px' },
      )
      osservatore.observe(video)
    }

    aggiornaVideo()
    schermoDesktop.addEventListener('change', aggiornaVideo)
    movimentoConsentito.addEventListener('change', aggiornaVideo)

    return () => {
      schermoDesktop.removeEventListener('change', aggiornaVideo)
      movimentoConsentito.removeEventListener('change', aggiornaVideo)
      fermaVideo()
    }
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
