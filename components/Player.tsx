"use client";
import { useEffect, useRef, useState } from "react";
import { usePlayerStore } from "../lib/playerStore";
import { Pause, Play, SkipBack, SkipForward, Shuffle, Repeat, Volume2 } from "lucide-react";

export default function Player() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const {
    currentTrack,
    isPlaying,
    volume,
    progress,
    duration,
    play,
    pause,
    next,
    prev,
    setVolume,
    setProgress,
    setAudioRef,
    shuffle,
    repeat,
    toggleShuffle,
    toggleRepeat,
  } = usePlayerStore();

  useEffect(() => {
    setAudioRef(audioRef);
  }, [setAudioRef]);

  return (
    <footer className="sticky bottom-0 z-50 bg-bg-subtle border-t border-bg-hover">
      <audio ref={audioRef} />
      <div className="px-4 py-3 grid grid-cols-3 items-center">
        <div className="flex items-center gap-3">
          {currentTrack ? (
            <>
              <img src={currentTrack.image} alt="cover" className="w-12 h-12 rounded object-cover" />
              <div className="leading-tight">
                <div className="font-medium">{currentTrack.title}</div>
                <div className="text-xs text-neutral-400">{currentTrack.artist}</div>
              </div>
            </>
          ) : (
            <div className="text-neutral-400 text-sm">Nothing playing</div>
          )}
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <button onClick={toggleShuffle} className={`p-2 rounded ${shuffle ? "text-brand" : "text-neutral-300"}`}>
              <Shuffle size={18} />
            </button>
            <button onClick={prev} className="p-2 rounded text-neutral-300 hover:text-white">
              <SkipBack size={18} />
            </button>
            {isPlaying ? (
              <button onClick={pause} className="p-2 rounded-full bg-white text-black">
                <Pause />
              </button>
            ) : (
              <button onClick={play} className="p-2 rounded-full bg-white text-black">
                <Play />
              </button>
            )}
            <button onClick={next} className="p-2 rounded text-neutral-300 hover:text-white">
              <SkipForward size={18} />
            </button>
            <button onClick={toggleRepeat} className={`p-2 rounded ${repeat ? "text-brand" : "text-neutral-300"}`}>
              <Repeat size={18} />
            </button>
          </div>
          <div className="flex items-center gap-3 w-full max-w-lg">
            <span className="text-xs tabular-nums text-neutral-400">{formatTime(progress)}</span>
            <input
              type="range"
              min={0}
              max={Math.max(duration, 1)}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full"
            />
            <span className="text-xs tabular-nums text-neutral-400">{formatTime(duration)}</span>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2">
          <Volume2 className="text-neutral-300" size={16} />
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-32"
          />
        </div>
      </div>
    </footer>
  );
}

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${r.toString().padStart(2, "0")}`;
}
