"use client";
import { useMemo } from "react";
import { useParams } from "next/navigation";
import { playlists, tracksById } from "../../../lib/data";
import { usePlayerStore } from "../../../lib/playerStore";
import { Heart } from "lucide-react";
import SongRow from "../../../components/SongRow";
import { toggleLikedPlaylist, isPlaylistLiked } from "../../../lib/storage";

export default function PlaylistDetail() {
  const params = useParams<{ id: string }>();
  const playlist = playlists.find((p) => p.id === params?.id);
  const { playPlaylist } = usePlayerStore();

  const songList = useMemo(() => {
    if (!playlist) return [];
    return playlist.tracks.map((id) => tracksById[id]).filter(Boolean);
  }, [playlist]);

  if (!playlist) return <div>Playlist not found.</div>;

  const liked = isPlaylistLiked(playlist.id);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-6">
        <img src={playlist.image} alt="cover" className="w-44 h-44 rounded shadow-lg object-cover" />
        <div>
          <div className="text-sm uppercase text-neutral-400">Playlist</div>
          <h1 className="text-4xl font-extrabold mt-2">{playlist.name}</h1>
          <p className="text-neutral-300 mt-3 max-w-2xl">{playlist.description}</p>
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={() => playPlaylist(songList)}
              className="px-5 py-2.5 rounded-full bg-brand text-black font-semibold hover:bg-brand-dark"
            >
              Play
            </button>
            <button
              onClick={() => {
                toggleLikedPlaylist(playlist.id);
              }}
              className={`p-2 rounded-full border border-bg-hover hover:bg-bg-hover`}
              aria-label="Like playlist"
            >
              <Heart className={liked ? "fill-brand text-brand" : "text-neutral-300"} />
            </button>
          </div>
        </div>
      </div>

      <div className="divide-y divide-bg-hover rounded-md overflow-hidden border border-bg-hover">
        {songList.map((t, i) => (
          <SongRow key={t.id} index={i + 1} track={t} />
        ))}
      </div>
    </div>
  );
}
