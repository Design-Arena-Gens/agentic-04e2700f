"use client";
import Link from "next/link";
import { Heart, Play } from "lucide-react";
import { PlaylistOrAlbum } from "../types/music";
import { usePlayerStore } from "../lib/playerStore";
import { tracksById } from "../lib/data";
import { toggleLikedPlaylist, isPlaylistLiked } from "../lib/storage";

export default function PlaylistCard({ playlist, type = "playlist" }: { playlist: PlaylistOrAlbum; type?: "playlist" | "album" }) {
  const liked = isPlaylistLiked(playlist.id);
  const { playPlaylist } = usePlayerStore();

  return (
    <div className="group bg-bg-subtle rounded-lg p-3 hover:bg-bg-hover transition border border-bg-hover">
      <Link href={`/${type}/${playlist.id}`} className="block">
        <img src={playlist.image} alt="cover" className="w-full aspect-square rounded object-cover" />
        <div className="mt-3 font-semibold leading-tight line-clamp-1">{playlist.name}</div>
        {"artist" in playlist && (
          <div className="text-xs text-neutral-400 line-clamp-1">{playlist.artist}</div>
        )}
        {"description" in playlist && (
          <div className="text-xs text-neutral-400 line-clamp-2 mt-1">{playlist.description}</div>
        )}
      </Link>
      <div className="flex items-center gap-2 mt-3">
        <button
          onClick={() => playPlaylist(playlist.tracks.map((id) => tracksById[id]).filter(Boolean))}
          className="opacity-0 group-hover:opacity-100 transition p-2 rounded-full bg-brand text-black"
          aria-label="Play"
        >
          <Play size={16} />
        </button>
        <button
          onClick={() => toggleLikedPlaylist(playlist.id)}
          className="ml-auto p-2 rounded-full border border-bg-hover"
          aria-label="Like"
        >
          <Heart className={liked ? "fill-brand text-brand" : "text-neutral-300"} size={16} />
        </button>
      </div>
    </div>
  );
}
