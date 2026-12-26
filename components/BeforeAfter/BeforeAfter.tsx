"use client";

import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { beforeAfter, images } from "@/lib/content";
import styles from "./BeforeAfter.module.css";

// Must match the media query around the scroll-linked rules in the stylesheet.
const SCROLL_LINK_QUERY =
  "(prefers-reduced-motion: no-preference) and (min-height: 34rem)";
const IMAGE_SIZES = "(min-width: 81rem) 75rem, 100vw";

function subscribeToScrollLinkQuery(onChange: () => void) {
  const query = window.matchMedia(SCROLL_LINK_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useScrollLinkAllowed() {
  return useSyncExternalStore(
    subscribeToScrollLinkQuery,
    () => window.matchMedia(SCROLL_LINK_QUERY).matches,
    () => false,
  );
}

function readScrollProgress(track: HTMLElement, pinned: HTMLElement) {
  const pinTop = parseFloat(getComputedStyle(pinned).top) || 0;
  const scrollDistance = track.offsetHeight - pinned.offsetHeight;
  if (scrollDistance <= 0) {
    return null;
  }
  const scrolled = pinTop - track.getBoundingClientRect().top;
  return Math.min(Math.max(scrolled / scrollDistance, 0), 1);
}

export function BeforeAfter() {
  const headingId = useId();
  const sliderId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const isScrollLinked = useScrollLinkAllowed();
  const [revealPercent, setRevealPercent] = useState(50);
  const [followsScroll, setFollowsScroll] = useState(true);

  // Browsers with scroll-driven animations move the reveal in CSS. This listener
  // still runs there, because it also keeps the slider thumb in step with the
  // picture, and it is the whole mechanism in browsers without that support.
  useEffect(() => {
    const track = trackRef.current;
    const pinned = pinnedRef.current;
    if (!isScrollLinked || !track || !pinned) {
      return;
    }

    let pendingFrame = 0;
    const update = () => {
      pendingFrame = 0;
      const progress = readScrollProgress(track, pinned);
      if (progress !== null) {
        setRevealPercent(Math.round(progress * 1000) / 10);
        setFollowsScroll(true);
      }
    };
    const requestUpdate = () => {
      if (pendingFrame === 0) {
        pendingFrame = requestAnimationFrame(update);
      }
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      cancelAnimationFrame(pendingFrame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [isScrollLinked]);

  const trackClassName = [
    styles.track,
    isScrollLinked ? styles.scrollLinked : "",
    followsScroll ? "" : styles.manual,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section id="before-and-after" className={styles.section} aria-labelledby={headingId}>
      <div ref={trackRef} className={trackClassName}>
        <div ref={pinnedRef} className={`container ${styles.sticky}`}>
          <div className={styles.intro}>
            <h2 id={headingId}>{beforeAfter.heading}</h2>
            <p>{beforeAfter.caption}</p>
          </div>

          <div
            className={styles.frame}
            style={{ "--reveal": `${revealPercent}%` } as CSSProperties}
          >
            <Image
              className={styles.image}
              src={images.before.src}
              alt={images.before.alt}
              width={images.before.width}
              height={images.before.height}
              sizes={IMAGE_SIZES}
            />
            <span className={`${styles.label} ${styles.beforeLabel}`}>
              {beforeAfter.beforeLabel}
            </span>
            <div className={styles.after}>
              <Image
                className={styles.image}
                src={images.after.src}
                alt={images.after.alt}
                width={images.after.width}
                height={images.after.height}
                sizes={IMAGE_SIZES}
              />
            </div>
            <span className={`${styles.label} ${styles.afterLabel}`}>
              {beforeAfter.afterLabel}
            </span>
            <span className={styles.divider} aria-hidden="true" />
          </div>

          <div className={styles.control}>
            <label htmlFor={sliderId}>{beforeAfter.sliderLabel}</label>
            <input
              id={sliderId}
              className={styles.slider}
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.round(revealPercent)}
              onChange={(event) => {
                setRevealPercent(event.target.valueAsNumber);
                setFollowsScroll(false);
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
