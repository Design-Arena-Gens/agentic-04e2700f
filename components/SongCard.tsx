"use client";
import { Heart, Play } from "lucide-react";
import { Track } from "../types/music";
import { usePlayerStore } from "../lib/playerStore";
import { toggleLikedTrack, isTrackLiked } from "../lib/storage";

export default function SongCard({ track }: { track: Track }) {
  const { playTrack } = usePlayerStore();
  const liked = isTrackLiked(track.id);
  return (
    <div className="group bg-bg-subtle border border-bg-hover rounded-lg p-3 hover:bg-bg-hover transition flex gap-3">
      <img src={track.image} alt="cover" className="w-16 h-16 rounded object-cover" />
      <div className="flex-1 min-w-0">
        <div className="font-medium truncate">{track.title}</div>
        <div className="text-xs text-neutral-400 truncate">{track.artist}</div>
        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={() => playTrack(track)}
            className="opacity-0 group-hover:opacity-100 transition p-2 rounded-full bg-brand text-black"
          >
            <Play size={16} />
          </button>
          <button
            onClick={() => toggleLikedTrack(track.id)}
            className="ml-auto p-2 rounded-full border border-bg-hover"
          >
            <Heart className={liked ? "fill-brand text-brand" : "text-neutral-300"} size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
