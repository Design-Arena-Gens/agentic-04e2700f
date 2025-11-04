"use client";
import { useMemo, useState } from "react";
import { albums, playlists, tracks } from "../../lib/data";
import PlaylistCard from "../../components/PlaylistCard";
import SongCard from "../../components/SongCard";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const lc = q.toLowerCase();

  const filtered = useMemo(() => {
    return {
      tracks: tracks.filter(
        (t) => t.title.toLowerCase().includes(lc) || t.artist.toLowerCase().includes(lc)
      ),
      playlists: playlists.filter((p) => p.name.toLowerCase().includes(lc)),
      albums: albums.filter((a) => a.name.toLowerCase().includes(lc)),
    };
  }, [q]);

  return (
    <div className="space-y-6">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="What do you want to listen to?"
        className="w-full rounded-md bg-bg-subtle border border-bg-hover px-4 py-3 outline-none focus:ring-2 focus:ring-brand"
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.playlists.map((p) => (
          <PlaylistCard key={p.id} playlist={p} />
        ))}
        {filtered.albums.map((a) => (
          <PlaylistCard key={a.id} playlist={a} type="album" />
        ))}
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Songs</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.tracks.map((t) => (
            <SongCard key={t.id} track={t} />
          ))}
        </div>
      </div>
    </div>
  );
}
