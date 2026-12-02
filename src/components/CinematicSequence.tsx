import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'

const reelDuration = 17.13

export function CinematicSequence() {
  const rootRef = useRef<HTMLDivElement>(null)
  const macroRef = useRef<HTMLVideoElement>(null)
  const pourRef = useRef<HTMLVideoElement>(null)
  const trayRef = useRef<HTMLVideoElement>(null)
  const serveRef = useRef<HTMLVideoElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const noteRef = useRef<HTMLSpanElement>(null)
  const doodleRef = useRef<SVGPathElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const skipRef = useRef<() => void>(() => {})

  useLayoutEffect(() => {
    const root = rootRef.current
    const main = document.querySelector<HTMLElement>('.cinematic-site')
    const videos = [macroRef.current, pourRef.current, trayRef.current, serveRef.current]
    const title = titleRef.current
    const note = noteRef.current
    const doodle = doodleRef.current
    if (!root || !main || videos.some((video) => !video) || !title || !note || !doodle) return
    const [macro, pour, tray, serve] = videos as HTMLVideoElement[]
    let disposed = false
    let cancelled = false
    const initialOverflow = document.documentElement.style.overflow
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')

    const revealWebsite = () => {
      main.style.visibility = 'visible'
      main.inert = false
      document.documentElement.style.overflow = initialOverflow
    }
    const stopAndReveal = () => {
      cancelled = true
      timelineRef.current?.kill()
      timelineRef.current = null
      videos.forEach((video) => video?.pause())
      root.hidden = true
      revealWebsite()
    }
    skipRef.current = stopAndReveal
    main.inert = true
    main.style.visibility = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    if (motionPreference.matches) {
      stopAndReveal()
      return () => { main.style.visibility = ''; main.inert = false; document.documentElement.style.overflow = initialOverflow }
    }

    const onMotionChange = () => { if (motionPreference.matches) stopAndReveal() }
    motionPreference.addEventListener('change', onMotionChange)

    const build = () => {
      if (disposed || cancelled) return
      const timeline = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
      timelineRef.current = timeline

      gsap.set(macro, { autoAlpha: 1, scale: 1.04, xPercent: -1, yPercent: 0 })
      gsap.set([pour, tray, serve], { autoAlpha: 0, clipPath: 'inset(0 0 0 100%)' })
      gsap.set('.sequence__ring', { autoAlpha: 0 })
      gsap.set(title, { autoAlpha: 1, y: 0 })
      gsap.set(note, { autoAlpha: 0, y: 8 })
      gsap.set(doodle, { strokeDasharray: 300, strokeDashoffset: 300 })

      const play = (video: HTMLVideoElement, time = 0) => {
        video.currentTime = time
        void video.play().catch(stopAndReveal)
      }
      const pause = (video: HTMLVideoElement) => video.pause()

      timeline
        .call(() => play(macro), [], 0)
        .fromTo('.sequence__line', { yPercent: 105, rotate: 2 }, { yPercent: 0, rotate: 0, duration: .9, stagger: .12, ease: 'power4.out' }, .1)
        .to(macro, { scale: 1, xPercent: 1.2, duration: 2.4, ease: 'power1.inOut' }, 0)
        .to(doodle, { strokeDashoffset: 0, duration: 1.1, ease: 'power1.out' }, .45)
        .to('.sequence__opening-copy', { autoAlpha: 0, y: -14, duration: .28 }, 2.08)
        // 2.2s: the crema opens into the real milk pour with an organic liquid mask.
        .call(() => { pause(macro); play(pour) }, [], 2.2)
        .fromTo(pour, { clipPath: 'ellipse(5% 8% at 52% 52%)', autoAlpha: 1 }, { clipPath: 'ellipse(100% 120% at 52% 52%)', duration: .55, immediateRender: false }, 2.2)
        .to(macro, { clipPath: 'circle(0% at 52% 52%)', duration: .5 }, 2.2)
        .fromTo(note, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .35 }, 2.8)
        .to(note, { autoAlpha: 0, y: -7, duration: .24 }, 5.85)
        // 3.9s: the cup rim becomes a ring reveal into the supplied tray footage.
        .call(() => { pause(pour); play(tray) }, [], 3.9)
        .fromTo(tray, { clipPath: 'circle(7% at 54% 52%)', autoAlpha: 1 }, { clipPath: 'circle(100% at 54% 52%)', duration: .5, immediateRender: false }, 3.9)
        .to(pour, { clipPath: 'circle(0% at 54% 52%)', duration: .46 }, 3.9)
        .fromTo('.sequence__carry-note', { autoAlpha: 0, x: 18 }, { autoAlpha: 1, x: 0, duration: .35 }, 4.55)
        .to('.sequence__carry-note', { autoAlpha: 0, duration: .28 }, 6.05)
        // 6.35s: the tray scene gives way to the real cup handoff.
        .call(() => { pause(tray); play(serve, 1.45) }, [], 6.35)
        .fromTo(serve, { clipPath: 'inset(0 100% 0 0)', autoAlpha: 1 }, { clipPath: 'inset(0 0% 0 0)', duration: .48, immediateRender: false }, 6.35)
        .to(tray, { clipPath: 'inset(0 0 0 100%)', duration: .44 }, 6.35)
        .fromTo('.sequence__serve-note', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .28 }, 7.05)
        .to('.sequence__serve-note', { autoAlpha: 0, duration: .22 }, 8.52)
        // 8.8–9.6s: a genuine moving cup handoff tightens into the brand ring.
        .to(serve, { clipPath: 'circle(68% at 54% 51%)', duration: .36, ease: 'power2.in' }, 8.8)
        .fromTo('.sequence__brand-mark', { autoAlpha: 0, scale: .78, rotate: -7 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: .6, ease: 'power3.out' }, 8.95)
        .to('.sequence__ring', { autoAlpha: 1, scale: 1, rotate: 0, duration: .7, ease: 'power2.out' }, 8.9)
        .call(revealWebsite, [], 9.6)
        .to('.cinematic-site', { clipPath: 'circle(160% at 52% 50%)', duration: .88, ease: 'power2.out' }, 9.6)
        .to([serve, root.querySelector('.sequence__grade'), root.querySelector('.sequence__grain'), root.querySelector('.sequence__brand-mark'), root.querySelector('.sequence__ring'), root.querySelector('.sequence__chapter')], { autoAlpha: 0, duration: .55 }, 9.6)
        .to(root, { autoAlpha: 0, duration: .25, pointerEvents: 'none' }, 10.28)
        .call(() => { root.hidden = true }, [], 10.55)
        // The remaining time is the website presentation portion of the source reel.
        .to({}, { duration: reelDuration - 10.55 }, 10.55)

      // Avoid a permanently hidden homepage if one of the supplied clips fails mid-reel.
      videos.forEach((video) => video?.addEventListener('error', stopAndReveal, { once: true }))
    }

    let pending = videos.filter((video) => !video || video.readyState < 1 || !Number.isFinite(video.duration)).length
    let failed = false
    const cleanups: Array<() => void> = []
    const start = () => {
      if (cancelled) return
      if (failed) { stopAndReveal(); return }
      build()
    }
    if (pending === 0) start()
    else videos.forEach((video) => {
      if (!video || (video.readyState >= 1 && Number.isFinite(video.duration))) return
      const ready = () => { pending -= 1; if (pending === 0) start() }
      const fail = () => { failed = true; pending -= 1; if (pending === 0) start() }
      video.addEventListener('loadedmetadata', ready, { once: true })
      video.addEventListener('error', fail, { once: true })
      cleanups.push(() => { video.removeEventListener('loadedmetadata', ready); video.removeEventListener('error', fail) })
    })

    return () => {
      disposed = true
      cleanups.forEach((cleanup) => cleanup())
      motionPreference.removeEventListener('change', onMotionChange)
      videos.forEach((video) => {
        video?.pause()
        video?.removeEventListener('error', stopAndReveal)
      })
      timelineRef.current?.kill()
      timelineRef.current = null
      main.style.visibility = ''
      main.inert = false
      document.documentElement.style.overflow = initialOverflow
      skipRef.current = () => {}
    }
  }, [])

  return (
    <div className="cinematic-sequence" ref={rootRef}>
      <video ref={macroRef} className="sequence__video sequence__video--macro" muted playsInline preload="metadata" poster="/assets/editorial/espresso-story.webp" aria-hidden="true"><source src="/assets/coffee-closeup.mp4" type="video/mp4" /></video>
      <video ref={pourRef} className="sequence__video sequence__video--pour" muted playsInline preload="metadata" poster="/assets/site/latte-art.jpg" aria-hidden="true"><source src="/assets/Latte%20art.mp4" type="video/mp4" /></video>
      <video ref={trayRef} className="sequence__video sequence__video--tray" muted playsInline preload="metadata" poster="/assets/site/barista-tray.jpg" aria-hidden="true"><source src="/assets/barista-tray.mp4" type="video/mp4" /></video>
      <video ref={serveRef} className="sequence__video sequence__video--serve" muted playsInline preload="metadata" poster="/assets/site/cafe-service.jpg" aria-hidden="true"><source src="/assets/coffee-serving.mp4" type="video/mp4" /></video>
      <div className="sequence__grade" />
      <div className="sequence__grain" />
      <div className="sequence__opening-copy" ref={titleRef}>
        <p className="sequence__kicker">A SŌL coffee film &nbsp;·&nbsp; 01 / 04</p>
        <h1><span className="sequence__line">Good things</span><span className="sequence__line">take their <em>time.</em></span></h1>
        <p className="sequence__caption">Espresso, pulled slowly.</p>
      </div>
      <span className="sequence__note" ref={noteRef}>Crema, still finding its shape.</span>
      <span className="sequence__carry-note">A little care, carried through.</span>
      <span className="sequence__serve-note">Made to be passed across the table.</span>
      <svg className="sequence__doodle" viewBox="0 0 230 160" fill="none" aria-hidden="true"><path ref={doodleRef} d="M13 120C47 66 93 47 122 71c20 17 8 42-12 36-15-5-9-28 14-37 31-12 63 7 93 39M26 143c49 5 98-1 173-21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      <div className="sequence__brand-mark" aria-hidden="true">SŌL<span>coffee &amp; kitchen</span></div>
      <div className="sequence__ring" aria-hidden="true" />
      <span className="sequence__chapter">A slower kind of everyday &nbsp;·&nbsp; SŌL / 001</span>
      <button className="sequence__skip" type="button" onClick={() => skipRef.current()}>Skip the film <span aria-hidden="true">↗</span></button>
    </div>
  )
}
