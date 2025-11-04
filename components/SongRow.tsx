"use client";
import { Play } from "lucide-react";
import { Track } from "../types/music";
import { usePlayerStore } from "../lib/playerStore";

export default function SongRow({ track, index }: { track: Track; index: number }) {
  const { playTrack } = usePlayerStore();
  return (
    <div className="grid grid-cols-[48px,1fr,120px] items-center gap-4 px-4 py-3 hover:bg-bg-hover">
      <div className="text-neutral-500">{index}</div>
      <div className="flex items-center gap-3 min-w-0">
        <img src={track.image} alt="cover" className="w-12 h-12 rounded object-cover" />
        <div className="min-w-0">
          <div className="font-medium truncate">{track.title}</div>
          <div className="text-xs text-neutral-400 truncate">{track.artist}</div>
        </div>
      </div>
      <div className="justify-self-end">
        <button onClick={() => playTrack(track)} className="p-2 rounded-full bg-brand text-black">
          <Play size={16} />
        </button>
      </div>
    </div>
  );
}
