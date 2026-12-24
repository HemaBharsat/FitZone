import React, { useEffect, useRef } from "react";
import "./VideoPlayer.css";
import video from "../../src/assets/images/video.mp4";

const VideoPlayer = ({ playState, setPlayState }) => {
  const player = useRef(null);

  useEffect(() => {
    if (!playState) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setPlayState(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [playState, setPlayState]);

  // Unmount the media on close so hidden playback stops.
  if (!playState) return null;

  const closePlayer = (e) => {
    if (e.target === player.current) {
      setPlayState(false);
    }
  };

  return (
    <div
      className="video-player"
      ref={player}
      onClick={closePlayer}
    >
      <video src={video} autoPlay playsInline muted controls></video>
    </div>
  );
};

export default VideoPlayer;
