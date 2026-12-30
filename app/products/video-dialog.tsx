"use client";

import { useRef, useState } from "react";
import type { ProductVideo } from "./product-videos";
import { PlayIcon } from "./play-icon";
import styles from "./video-dialog.module.css";

type Props = {
  code: string;
  name: string;
  video: ProductVideo;
  href: string;
  onPlayingChange?: (open: boolean) => void;
};

export function VideoDialog({ code, name, video, href, onPlayingChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const label = `Product video: ${name}`;
  function show() {
    dialog.current?.showModal();
    setOpen(true);
    onPlayingChange?.(true);
  }

  return <>
    <button type="button" className={styles.play} data-video-code={code}
      aria-label={`Play video of ${name}`} aria-haspopup="dialog" onClick={show}>
      <PlayIcon className={styles.icon} />
    </button>
    <dialog ref={dialog} className={styles.dialog} aria-label={label}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      onClose={() => { setOpen(false); onPlayingChange?.(false); }}>
      <div className={styles.panel}>
        <div className={styles.bar}>
          <button className={styles.close} type="button" aria-label="Close video" onClick={() => dialog.current?.close()}>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
          <a className={styles.details} href={href}>View product <span aria-hidden="true">↗</span></a>
        </div>
        {open && (video.src ? (
          <video className={styles.media} src={video.src} aria-label={label} controls autoPlay playsInline muted={video.startMuted}>
            <a href={video.src}>Open video</a>
          </video>
        ) : (
          <iframe className={styles.media} title={label}
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&playsinline=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ))}
        {video.youtubeId && <a className={styles.external} href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>}
      </div>
    </dialog>
  </>;
}
