import { useEffect, useRef, useState } from "react";
import type { RefObject, TouchEvent } from "react";

const interval = 8000;

export default function useProjectRotation(count: number, section: RefObject<HTMLElement | null>) {

  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [touching, setTouching] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [preview, setPreview] = useState(false);
  const [paused, setPaused] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPaused(reduced.matches);
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.25 && !document.hidden);
    }, { threshold: 0.25 });
    const syncVisibility = () => {
      observer.disconnect();
      if (document.hidden) setInView(false);
      else observer.observe(element);
    };
    const frame = requestAnimationFrame(syncMotion);
    observer.observe(element);
    reduced.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, [section]);

  const running = count > 1 && inView && !paused && !hovering && !touching && !keyboard && !preview;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % count), interval);
    return () => window.clearTimeout(timer);
  }, [running, count, index]);

  function move(direction: number) {
    setIndex(i => (i + direction + count) % count);
  }

  function beginSwipe(event: TouchEvent) {
    const point = event.touches[0];
    start.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
    swiped.current = false;
  }

  function finishSwipe(event: TouchEvent) {
    if (!start.current || count < 2) return;
    const dx = event.changedTouches[0].clientX - start.current.x;
    const dy = event.changedTouches[0].clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      swiped.current = true;
      move(dx < 0 ? 1 : -1);
    }
  }

  function consumeSwipe() {
    const result = swiped.current;
    swiped.current = false;
    return result;
  }

  return {
    index, setIndex, move, paused, setPaused, setHovering, setTouching,
    setKeyboard, setPreview, running, beginSwipe, finishSwipe, consumeSwipe,
  };
}
