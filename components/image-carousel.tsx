"use client";

import {
  Children,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

interface ImageCarouselProps {
  children: ReactNode;
  label: string;
  variant: "services" | "results";
}

export function ImageCarousel({
  children,
  label,
  variant,
}: ImageCarouselProps) {
  const trackId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = Children.count(children);
  const autoplay = count > 1;
  const lastInteraction = useRef(0);

  function getStep(track: HTMLDivElement) {
    const first = track.firstElementChild as HTMLElement | null;
    return (
      (first?.getBoundingClientRect().width ?? track.clientWidth) +
      (Number.parseFloat(getComputedStyle(track).columnGap) || 0)
    );
  }

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track || count === 0) return;
    lastInteraction.current = Date.now();
    const target = Math.max(0, Math.min(index, count - 1));
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.scrollTo({
      left: target * getStep(track),
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  function updateActiveIndex() {
    const track = trackRef.current;
    if (!track || count === 0) return;
    const step = getStep(track);
    if (step > 0)
      setActiveIndex(
        Math.max(0, Math.min(count - 1, Math.round(track.scrollLeft / step))),
      );
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (
      event.target !== event.currentTarget ||
      !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
    )
      return;
    event.preventDefault();
    const index = {
      ArrowLeft: activeIndex - 1,
      ArrowRight: activeIndex + 1,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (index !== undefined) goTo(index);
  }

  useEffect(() => {
    const carousel = carouselRef.current;
    const track = trackRef.current;
    if (!autoplay || paused || !carousel || !track) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 760px)");
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.5;
      },
      { threshold: 0.5 },
    );
    observer.observe(track);

    // Advance only while the photos are visible and nobody is using the controls.
    const timer = window.setInterval(() => {
      if (
        !visible ||
        document.hidden ||
        motion.matches ||
        (variant === "services" && (!mobile.matches || Date.now() - lastInteraction.current < 4000)) ||
        carousel.matches(":focus-within") ||
        ((variant === "results" || hover.matches) && carousel.matches(":hover"))
      )
        return;

      const step = getStep(track);
      if (!step) return;
      const current = Math.round(track.scrollLeft / step);
      track.scrollTo({
        left: ((current + 1) % count) * step,
        behavior: current >= count - 1 ? "instant" : "smooth",
      });
    }, variant === "services" ? 4000 : 6000);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [autoplay, count, paused, variant]);

  return (
    <div
      ref={carouselRef}
      className={`image-carousel image-carousel--${variant}`}
    >
      <div
        id={trackId}
        className="carousel-track"
        ref={trackRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={updateActiveIndex}
        onPointerDown={() => { lastInteraction.current = Date.now(); }}
        onPointerUp={() => { lastInteraction.current = Date.now(); }}
        onKeyDown={handleKeys}
      >
        {children}
      </div>
      {count > 1 && (
        <>
          {variant === "services" && (
            <div className="carousel-controls">
              <div>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label={`Anterior: ${label}`}
                  aria-controls={trackId}
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo((activeIndex + 1) % count)}
                  aria-label={`Próximo: ${label}`}
                  aria-controls={trackId}
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
          {variant === "services" && (
            <button
              type="button"
              className="services-autoplay-toggle"
              aria-label={paused ? "Retomar troca automática" : "Pausar troca automática"}
              aria-controls={trackId}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            </button>
          )}
          {/* Services use swipe and keyboard navigation without pagination marks. */}
          {variant === "results" && (
            <div
              className="carousel-dots"
              role="group"
              aria-label={`Navegação: ${label}`}
            >
              {Array.from({ length: count }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Mostrar imagem ${index + 1} de ${count}: ${label}`}
                  aria-controls={trackId}
                  aria-current={activeIndex === index ? "true" : undefined}
                  onClick={() => goTo(index)}
                >
                  <span />
                </button>
              ))}
              {autoplay && (
                <button
                  className="carousel-autoplay"
                  type="button"
                  aria-label={
                    paused
                      ? "Retomar troca automática"
                      : "Pausar troca automática"
                  }
                  aria-controls={trackId}
                  onClick={() => setPaused(!paused)}
                >
                  {paused ? (
                    <Play size={14} aria-hidden="true" />
                  ) : (
                    <Pause size={14} aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
