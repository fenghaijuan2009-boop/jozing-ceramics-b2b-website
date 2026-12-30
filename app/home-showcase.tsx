"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ProductVideoButton } from "./products/product-video-button";
import styles from "./home-showcase.module.css";

type Slide = { code?: string; name: string; image: string; href: string; alt: string };

function Arrow({ direction = "right" }: { direction?: "left" | "right" | "up" }) {
  const angle = direction === "left" ? 180 : direction === "up" ? -45 : 0;
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path transform={`rotate(${angle} 12 12)`} d="M3 12h17m-7-7 7 7-7 7" />
  </svg>;
}

function Film({ slide, active, playing, first }: { slide: Slide; active: boolean; playing: boolean; first: boolean }) {
  const film = useRef<HTMLVideoElement>(null);
  const base = `/showcase/${slide.image}`;

  useEffect(() => {
    const video = film.current;
    if (!video) return;
    if (!playing || !active) {
      video.pause();
      return;
    }
    // Load only the visible product. Its still remains underneath on slow connections.
    if (!video.hasAttribute("src")) video.src = base + ".mp4";
    if (video.ended) video.currentTime = 0;
    video.play().catch(() => { /* A browser can decline autoplay. Keep the poster visible. */ });
    return () => video.pause();
  }, [active, base, playing]);

  return <div className={styles.frame} data-active={active} aria-hidden="true"
    onTransitionEnd={event => {
      if (!active && event.propertyName === "opacity" && film.current?.readyState) film.current.currentTime = 0;
    }}>
    <img src={base + ".webp"} alt={slide.alt} width="960" height="960" fetchPriority={first ? "high" : "low"} />
    <video ref={film} muted playsInline preload="none" width="960" height="960" />
  </div>;
}

export function HomeShowcase({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const section = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const playing = visible && !paused && !videoOpen;
  const current = slides[index];

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const preference = () => setPaused(motion.matches || !!connection?.saveData);
    preference();
    motion.addEventListener("change", preference);
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    if (section.current) observer.observe(section.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", preference);
    };
  }, []);

  function move(step: number) {
    setIndex(previous => (previous + step + slides.length) % slides.length);
  }

  function finishSwipe(end: React.Touch) {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = end.clientX - start.x;
    if (!videoOpen && Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(end.clientY - start.y) * 1.4) move(dx < 0 ? 1 : -1);
  }

  return <section ref={section} className={styles.hero} id="top" data-in-view={visible} aria-labelledby="home-title" aria-roledescription="carousel"
    onKeyDown={event => {
      if (videoOpen || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }
    }}
    onFocus={event => {
      if (event.target.matches(":focus-visible")) setPaused(true);
    }}>
    <div className={styles.inner}>
      <div className={styles.copy}>
        <h1 className={styles.title} id="home-title" aria-label="JOZING STOCK CERAMIC">
          <img className={styles.brand} src="/jozing-logo-fresh.png" width="567" height="158" alt="JOZING" fetchPriority="high" />
          <span className={styles.lettering}>STOCK <span className={styles.outline}>CERAMIC</span></span>
        </h1>
        <p className={styles.intro}>Choose from ready-stock ceramics, explore <Link href="/stock/hot-sale-by-ton-carton/">mixed lots by the ton</Link> or request a <Link href="/oem-odm/">custom OEM/ODM order</Link>.</p>
        <div className={styles.actions}>
          <Link href="/stock/">Browse stock <Arrow /></Link>
          <Link href="/contact/">Get a quote <Arrow /></Link>
        </div>
      </div>
      <div className={styles.stage}
        onTouchStart={event => {
          const point = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={event => finishSwipe(event.changedTouches[0])}>
        <Link href={current.href} aria-label={`${current.href.startsWith("/contact/") ? "Request a quote for" : "See product photos and details for"} ${current.alt}`} prefetch={false}>
          {slides.map((slide, i) => <Film key={slide.image} slide={slide} first={i === 0} active={index === i} playing={playing} />)}
        </Link>
        {current.code && <ProductVideoButton key={current.code} code={current.code}
          name={current.name} href={current.href} onPlayingChange={setVideoOpen} />}
      </div>
      <div className={styles.controls}>
        <div className={styles.picker} role="group" aria-label="Choose a product">
          {slides.map((slide, i) => <button key={slide.image} type="button" aria-label={`Show ${slide.name}`} aria-pressed={index === i} onClick={() => setIndex(i)}>
            <img src={`/showcase/${slide.image}-thumb.webp`} alt={`${slide.name} preview`} width="144" height="144" />
          </button>)}
        </div>
        <div className={styles.count} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
          <span className={styles.track}><span key={index} style={{ animationPlayState: playing ? "running" : "paused" }} onAnimationEnd={() => move(1)} /></span>
          <span>{String(slides.length).padStart(2, "0")}</span>
        </div>
        <div className={styles.caption} aria-live={paused ? "polite" : "off"} aria-atomic="true">
          <span>3D preview</span>
          <Link href={current.href} prefetch={false}>{current.name} <Arrow direction="up" /></Link>
        </div>
        <div className={styles.transport} role="group" aria-label="Slideshow controls">
          <button type="button" aria-label="Previous product" onClick={() => move(-1)}><Arrow direction="left" /></button>
          <button type="button" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(value => !value)}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
              <path d={paused ? "M5 3v14l12-7z" : "M5 3h3.5v14H5zm6.5 0H15v14h-3.5z"} />
            </svg>
          </button>
          <button type="button" aria-label="Next product" onClick={() => move(1)}><Arrow /></button>
        </div>
      </div>
    </div>
  </section>;
}
