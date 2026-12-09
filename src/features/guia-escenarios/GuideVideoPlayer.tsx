"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { VideoChapter } from "./content";

interface GuideVideoPlayerProps {
  src: string;
  poster: string;
  title: string;
  caption: string;
  duration: string;
  playLabel: string;
  chaptersLabel: string;
  chapters: VideoChapter[];
}

export default function GuideVideoPlayer({
  src,
  poster,
  title,
  caption,
  duration,
  playLabel,
  chaptersLabel,
  chapters,
}: GuideVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleStart = () => {
    const v = videoRef.current;
    if (!v) return;
    setStarted(true);
    void v.play();
  };

  const handleChapterClick = (chapter: VideoChapter, index: number) => {
    const v = videoRef.current;
    if (!v) return;
    setStarted(true);
    setActiveIndex(index);
    v.currentTime = chapter.time;
    void v.play();
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    const t = v.currentTime;
    let current = 0;
    for (let i = chapters.length - 1; i >= 0; i -= 1) {
      if (t >= chapters[i].time - 0.15) {
        current = i;
        break;
      }
    }
    setActiveIndex(current);
  };

  return (
    <div className="ge-video">
      <div className="ge-video__frame">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls={started}
          playsInline
          preload="metadata"
          aria-label={title}
          onPlay={() => setStarted(true)}
          onTimeUpdate={handleTimeUpdate}
        />
        {!started ? (
          <button
            type="button"
            className="ge-video__overlay"
            onClick={handleStart}
            aria-label={playLabel}
          >
            <span className="ge-video__play">
              <Play size={26} fill="currentColor" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="ge-video__pill">
              {playLabel} · {duration}
            </span>
          </button>
        ) : null}
      </div>

      <div className="ge-chapters" role="group" aria-label={chaptersLabel}>
        {chapters.map((ch, idx) => {
          const isActive = started && activeIndex === idx;
          return (
            <button
              key={ch.id}
              type="button"
              className={`ge-chapter${isActive ? " ge-chapter--active" : ""}`}
              onClick={() => handleChapterClick(ch, idx)}
            >
              <span className="ge-chapter__time">{ch.timeLabel}</span>
              <span className="ge-chapter__label">{ch.label}</span>
            </button>
          );
        })}
      </div>

      <p className="ge-video__caption">{caption}</p>
    </div>
  );
}
