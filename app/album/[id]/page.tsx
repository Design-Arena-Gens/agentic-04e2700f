"use client";
import { useMemo } from "react";
import { useParams } from "next/navigation";
import { albums, tracksById } from "../../../lib/data";
import { usePlayerStore } from "../../../lib/playerStore";
import SongRow from "../../../components/SongRow";

export default function AlbumDetail() {
  const params = useParams<{ id: string }>();
  const album = albums.find((a) => a.id === params?.id);
  const { playPlaylist } = usePlayerStore();

  const songList = useMemo(() => {
    if (!album) return [];
    return album.tracks.map((id) => tracksById[id]).filter(Boolean);
  }, [album]);

  if (!album) return <div>Album not found.</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-6">
        <img src={album.image} alt="cover" className="w-44 h-44 rounded shadow-lg object-cover" />
        <div>
          <div className="text-sm uppercase text-neutral-400">Album</div>
          <h1 className="text-4xl font-extrabold mt-2">{album.name}</h1>
          <p className="text-neutral-300 mt-3 max-w-2xl">{album.artist}</p>
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={() => playPlaylist(songList)}
              className="px-5 py-2.5 rounded-full bg-brand text-black font-semibold hover:bg-brand-dark"
            >
              Play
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
