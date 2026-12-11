"use client";

import React, { useEffect, useRef, useState } from "react";

type ClipPlayerProps = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  playText: string;
};

// A click-to-play clip. The poster looks like a still, so a large Play button says it's a video;
// the browser's own controls appear once it plays. Without JavaScript, the native controls show from the start.
export const ClipPlayer: React.FC<ClipPlayerProps> = ({ src, poster, width, height, label, playText }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => setReady(true), []);

  const play = () => {
    setStarted(true);
    void videoRef.current?.play();
  };

  return (
    <div className="clip-player">
      <video
        ref={videoRef}
        controls={!ready || started}
        muted
        playsInline
        preload="none"
        poster={poster}
        width={width}
        height={height}
        aria-label={label}
        onPlay={() => setStarted(true)}
      >
        <source src={src} type="video/mp4" />
      </video>
      {ready && !started && (
        <button type="button" className="clip-play" onClick={play}>
          <span className="clip-play-icon" aria-hidden="true">
            ▶
          </span>
          {playText}
        </button>
      )}
    </div>
  );
};
