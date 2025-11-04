"use client";
import { useEffect, useState } from "react";
import { getLikedTracks, getLikedPlaylists } from "../../lib/storage";
import { playlists, tracks } from "../../lib/data";
import SongCard from "../../components/SongCard";
import PlaylistCard from "../../components/PlaylistCard";

export default function LibraryPage() {
  const [likedTrackIds, setLikedTrackIds] = useState<string[]>([]);
  const [likedPlaylistIds, setLikedPlaylistIds] = useState<string[]>([]);

  useEffect(() => {
    setLikedTrackIds(getLikedTracks());
    setLikedPlaylistIds(getLikedPlaylists());
  }, []);

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-bold mb-4">Liked Songs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tracks
            .filter((t) => likedTrackIds.includes(t.id))
            .map((t) => (
              <SongCard key={t.id} track={t} />
            ))}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold mb-4">Liked Playlists</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {playlists
            .filter((p) => likedPlaylistIds.includes(p.id))
            .map((p) => (
              <PlaylistCard key={p.id} playlist={p} />
            ))}
        </div>
      </section>
    </div>
  );
}
