import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface ProjectPreviewProps {
  title: string;
  video?: string;
  poster?: string;
  posterFit?: "contain" | "cover";
  videoFit?: "contain" | "cover";
  isFa?: boolean;
  autoPlay?: boolean;
}

export default function ProjectPreview({ title, video, poster, posterFit = "cover", videoFit = "cover", isFa = false, autoPlay = false }: ProjectPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const nearObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNear(true);
    }, { rootMargin: "300px" });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (!entry.isIntersecting) videoRef.current?.pause();
    });
    nearObserver.observe(node);
    visibilityObserver.observe(node);
    return () => { nearObserver.disconnect(); visibilityObserver.disconnect(); };
  }, []);

  useEffect(() => {
    if (reducedMotion) videoRef.current?.pause();
  }, [reducedMotion]);

  useEffect(() => {
    if (autoPlay && visible && near && !reducedMotion && !failed) {
      videoRef.current?.play().catch(() => { /* The play control remains available. */ });
    }
  }, [autoPlay, visible, near, reducedMotion, failed]);

  async function togglePlayback() {
    const element = videoRef.current;
    if (!element) return;
    if (!element.paused) { element.pause(); return; }
    try { await element.play(); } catch { setFailed(true); }
  }

  return (
    <div className="proj__art" ref={containerRef}>
      {poster && !posterFailed && <img style={{ objectFit: posterFit }} src={poster} alt={isFa ? `پیش‌نمایش ${title}` : `${title} preview`} loading="lazy" onError={() => setPosterFailed(true)} />}
      {video && near && !failed && (
        <video ref={videoRef} src={video} style={{ objectFit: videoFit }} preload="none" muted loop playsInline
          aria-label={isFa ? `پیش‌نمایش ویدیویی ${title}` : `${title} video preview`} className={playing ? "is-playing" : ""}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => { setPlaying(false); setFailed(true); }} />
      )}
      {video && !failed && (
        <button type="button" className="proj__play" onClick={togglePlayback} disabled={!near}
          aria-label={`${playing ? (isFa ? "توقف" : "Pause") : (isFa ? "پخش" : "Play")} ${title} ${isFa ? "پیش‌نمایش" : "preview"}`}>
          {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          {playing ? (isFa ? "توقف" : "Pause preview") : (isFa ? "پخش" : "Play preview")}
        </button>
      )}
      {failed && <span className="proj__media-note">{isFa ? "پیش‌نمایش ویدیویی در دسترس نیست" : "Video preview unavailable"}</span>}
    </div>
  );
}
