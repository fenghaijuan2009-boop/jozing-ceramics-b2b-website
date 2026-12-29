"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import thumbnails from "../product-thumbnails.json";
import "./product-gallery.css";

type ProductGalleryProps = {
  images: string[];
  productName: string;
  video?: { youtubeId: string; poster: string };
};

function PlayIcon() {
  return <svg aria-hidden="true" width="22" height="16" viewBox="0 0 22 16">
    <rect width="22" height="16" rx="4" fill="#e20d22" />
    <path fill="white" d="M9 4.25 15.25 8 9 11.75Z" />
  </svg>;
}

export function ProductGallery({ images, productName, video }: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(images[0]);
  const [playing, setPlaying] = useState(false);
  const watchUrl = video && `https://www.youtube.com/watch?v=${video.youtubeId}`;

  return <div className="product-gallery">
    <div className="product-gallery-main">
      {video && playing ? (
        <div className="product-film">
          <a href={watchUrl} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
          <iframe
            title={`Product video: ${productName}`}
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&playsinline=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ) : (
        <Image src={activeImage} alt={`${productName} product view`} width={960} height={960} loading="eager" fetchPriority="high" />
      )}
      {video && (playing || activeImage === images[0]) && <button type="button" className="product-film-toggle" onClick={() => setPlaying(!playing)}>
        {playing ? "← Back to photos" : <><PlayIcon />Watch video</>}
      </button>}
      {video && <noscript><a href={watchUrl}>Watch on YouTube</a></noscript>}
    </div>
    {images.length > 1 || video ? <div className="product-gallery-thumbs" role="group" aria-label="Product gallery">
      {images.map((image, index) => <Fragment key={image}>
        <button type="button" className={!playing && image === activeImage ? "active" : ""}
          onClick={() => { setPlaying(false); setActiveImage(image); }}
          aria-label={`View product image ${index + 1} of ${images.length}`} aria-pressed={!playing && image === activeImage}>
          <Image src={(thumbnails as Record<string, string>)[image] ?? image} width={280} height={280} alt="" loading="lazy" />
        </button>
        {index === 0 && video && <button type="button" className={`product-film-thumb${playing ? " active" : ""}`}
          onClick={() => setPlaying(true)} aria-label={`Play video of ${productName}`} aria-pressed={playing}>
          <Image src={video.poster} width={640} height={360} alt="" loading="lazy" />
          <PlayIcon />
        </button>}
      </Fragment>)}
    </div> : null}
  </div>;
}

