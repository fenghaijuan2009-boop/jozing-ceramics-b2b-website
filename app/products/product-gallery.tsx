"use client";

import { useState } from "react";
import Image from "next/image";
import thumbnails from "../product-thumbnails.json";
import "./product-gallery.css";

type ProductGalleryProps = {
  images: string[];
  productName: string;
  videoId?: string;
  videoSrc?: string;
};

function PlayIcon() {
  return <svg aria-hidden="true" className="product-play-icon" width="64" height="64" viewBox="0 0 64 64">
    <path fill="currentColor" d="M25 18.8a2 2 0 0 0-3 1.7v23a2 2 0 0 0 3 1.7l20-11.5a2 2 0 0 0 0-3.4Z" />
  </svg>;
}

export function ProductGallery({ images, productName, videoId, videoSrc }: ProductGalleryProps) {
  const [active, setActive] = useState<number | "video">(0);
  const playing = active === "video";
  const watchUrl = videoSrc ?? (videoId && `https://www.youtube.com/watch?v=${videoId}`);

  return <div className="product-gallery">
    <div className="product-gallery-main">
      {playing && videoSrc ? (
        <div className="product-film product-film-local">
          <video src={videoSrc} aria-label={`Product video: ${productName}`} controls playsInline autoPlay preload="none" poster={images[0]}>
            <a href={videoSrc}>Open product video</a>
          </video>
        </div>
      ) : playing ? (
        <div className="product-film">
          <a href={watchUrl} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
          <iframe
            title={`Product video: ${productName}`}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ) : (
        <Image src={images[active]} alt={videoSrc ? `${productName}, view ${active + 1} of ${images.length}` : `${productName} product view`} width={960} height={960} loading="eager" fetchPriority="high" />
      )}
      {watchUrl && (playing || active === 0) && <button type="button"
        className={playing ? "product-film-toggle" : "product-film-play"}
        aria-label={playing ? "Back to photos" : `Play video of ${productName}`}
        onClick={() => setActive(playing ? 0 : "video")}>
        {playing ? "← Back to photos" : <PlayIcon />}
      </button>}
      {watchUrl && <noscript><a href={watchUrl}>{videoSrc ? "Watch product video" : "Watch on YouTube"}</a></noscript>}
    </div>
    {images.length > 1 ? <div className="product-gallery-thumbs" role="group" aria-label="Product gallery">
      {images.map((image, index) => {
        const cover = index === 0 && Boolean(watchUrl);
        const selected = active === index || (cover && playing);
        return <button key={image} type="button"
          className={`${cover ? "product-film-thumb" : ""}${selected ? " active" : ""}`}
          onClick={() => setActive(cover && !playing ? "video" : index)}
          aria-label={cover ? (playing ? "Show video cover" : "Play product video") : `View product image ${index + 1} of ${images.length}`}
          aria-pressed={selected}>
          <Image src={(thumbnails as Record<string, string>)[image] ?? image} width={280} height={280} alt="" loading="lazy" />
          {cover && <PlayIcon />}
        </button>;
      })}
    </div> : null}
  </div>;
}

