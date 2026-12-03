import { useEffect, useLayoutEffect, useRef } from 'react'
import { SiteHeader } from './SiteHeader'

export function StudioPage() {
  const runwayRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const touchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!touchDevice || reducedMotion || !('IntersectionObserver' in window)) return

    const targets = document.querySelectorAll<HTMLElement>(
      '.runway-copy--middle, .runway-copy--final, .runway-card, .runway-doodle, .visit-colophon',
    )
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('mobile-in-view')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    let disposed = false
    let cleanup = () => {}
    const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isTouchDevice || reducedMotion) return

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (disposed) return
      gsap.registerPlugin(ScrollTrigger)
      const runway = runwayRef.current
      if (!runway) return
      const context = gsap.context(() => {
        gsap.set('.runway-doodle path', { strokeDasharray: 380, strokeDashoffset: 380 })
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: runway, start: 'top top', end: 'bottom bottom', scrub: 0.85 },
        })

        timeline
          .to('.runway-progress i', { scaleX: 1, duration: 1 }, 0)
          .to('.runway-doodle path', { strokeDashoffset: 0, duration: .28 }, .06)
          .to('.runway-wordmark', { xPercent: 11, yPercent: -8, duration: 1 }, 0)
          .to('.runway-copy--opening', { yPercent: -34, autoAlpha: 0, duration: .24 }, .12)
          .to('.runway-card--beans', { xPercent: -40, yPercent: -23, rotation: -8, scale: .78, duration: .32 }, .08)
          .to('.runway-card--table', { xPercent: 35, yPercent: 18, rotation: 7, scale: .78, duration: .32 }, .08)
          .fromTo('.runway-photo--interior', { clipPath: 'circle(0% at 83% 78%)' }, { clipPath: 'circle(145% at 83% 78%)', duration: .34 }, .3)
          .fromTo('.runway-copy--middle', { y: 45, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .16 }, .36)
          .to('.runway-copy--middle', { y: -28, autoAlpha: 0, duration: .15 }, .58)
          .fromTo('.runway-photo--exterior', { clipPath: 'circle(0% at 13% 86%)' }, { clipPath: 'circle(155% at 13% 86%)', duration: .3 }, .61)
          .fromTo('.runway-copy--final', { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .17 }, .68)
          .to('.runway-card--beans', { xPercent: -60, yPercent: -12, autoAlpha: 0, duration: .2 }, .66)
          .to('.runway-card--table', { xPercent: 60, yPercent: 14, autoAlpha: 0, duration: .2 }, .66)
          .to('.runway-doodle path', { strokeDashoffset: 0, duration: .26 }, .02)
      }, runway)
      let refreshFrame = 0
      const refresh = () => {
        cancelAnimationFrame(refreshFrame)
        refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh())
      }
      window.addEventListener('resize', refresh, { passive: true })
      window.addEventListener('orientationchange', refresh, { passive: true })
      window.visualViewport?.addEventListener('resize', refresh, { passive: true })
      const media = Array.from(runway.querySelectorAll('img, video'))
      media.forEach((asset) => {
        asset.addEventListener('load', refresh, { once: true })
        asset.addEventListener('loadeddata', refresh, { once: true })
        asset.addEventListener('loadedmetadata', refresh, { once: true })
        asset.addEventListener('error', refresh, { once: true })
      })
      void document.fonts?.ready.then(refresh)
      ScrollTrigger.refresh()
      cleanup = () => {
        cancelAnimationFrame(refreshFrame)
        window.removeEventListener('resize', refresh)
        window.removeEventListener('orientationchange', refresh)
        window.visualViewport?.removeEventListener('resize', refresh)
        media.forEach((asset) => {
          asset.removeEventListener('load', refresh)
          asset.removeEventListener('loadeddata', refresh)
          asset.removeEventListener('loadedmetadata', refresh)
          asset.removeEventListener('error', refresh)
        })
        context.revert()
      }
    })
    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  return <>
    <section className="brand-runway" id="top" ref={runwayRef} aria-label="A moving SŌL brand film">
      <div className="brand-runway__stage">
        <div className="runway-color" />
        <img className="runway-photo runway-photo--interior" loading="lazy" decoding="async" src="/assets/editorial/interior.webp" alt="Concept image of the SŌL coffee bar in afternoon light" />
        <img className="runway-photo runway-photo--exterior" loading="lazy" decoding="async" src="/assets/editorial/exterior.webp" alt="Concept image of a neighborhood cafe exterior and seating" />
        <SiteHeader />
        <span className="runway-wordmark" aria-hidden="true">SŌL</span>
        <div className="runway-copy runway-copy--opening">
          <p className="runway-label"><i /> A slower kind of everyday</p>
          <h1>Let the day<br />find <em>its pace.</em></h1>
          <span className="runway-credit">Specialty coffee &amp; kitchen <b>·</b> SŌL / 001</span>
        </div>
        <figure className="runway-card runway-card--beans">
          <img src="/assets/editorial/coffee-beans.webp" alt="Coffee beans beside a hand grinder, concept image" fetchPriority="high" decoding="async" />
          <figcaption>01 — The first small ritual</figcaption>
        </figure>
        <figure className="runway-card runway-card--table">
          <img src="/assets/editorial/cafe-table.webp" alt="Friends sharing coffee at a cafe table, concept image" loading="lazy" decoding="async" />
          <figcaption>02 — Stay for the conversation</figcaption>
        </figure>
        <div className="runway-copy runway-copy--middle">
          <p className="runway-label"><i /> A little room to land</p>
          <p className="runway-middle-line">The good part<br />is <em>being here.</em></p>
          <span className="runway-credit">Made slowly. Shared freely.</span>
        </div>
        <div className="runway-copy runway-copy--final">
          <p className="runway-label runway-label--light"><i /> SŌL · Coffee &amp; Kitchen</p>
          <p className="runway-final-line">A corner<br />for <em>your kind</em><br />of day.</p>
          <a className="runway-cta" href="#visit">Find our first little corner <span aria-hidden="true">↗</span></a>
          <span className="runway-credit runway-credit--light">Location details coming soon</span>
        </div>
        <svg className="runway-doodle" viewBox="0 0 230 150" fill="none" aria-hidden="true"><path d="M9 119C40 69 93 44 124 70c19 17 6 41-14 35-17-5-10-28 13-37 32-12 64 7 96 39M24 139c54 8 108-1 186-23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="380" strokeDashoffset="380" /></svg>
        <span className="runway-edge">Film / 02 — The everyday, held a little longer</span>
        <span className="runway-progress" aria-hidden="true"><i /></span>
      </div>
    </section>
    <section className="visit-colophon" id="visit" aria-labelledby="visit-title">
      <span className="colophon-index">SŌL &nbsp;·&nbsp; SPECIALTY COFFEE &amp; KITCHEN</span>
      <h2 id="visit-title">We’ll save you<br />a <em>little room.</em></h2>
      <p>Our first address and opening hours will be shared here once they’re confirmed.</p>
      <a href="#top">Return to the film <span aria-hidden="true">↑</span></a>
      <small>Concept imagery throughout this brand film. Replace with cafe-approved photography for the real location.</small>
    </section>
  </>
}
