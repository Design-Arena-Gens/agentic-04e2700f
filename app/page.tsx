import { playlists, albums, tracks } from "../lib/data";
import PlaylistCard from "../components/PlaylistCard";
import SongCard from "../components/SongCard";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-bold mb-4">Featured Playlists</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {playlists.slice(0, 6).map((p) => (
            <PlaylistCard key={p.id} playlist={p} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold mb-4">Trending Albums</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {albums.slice(0, 6).map((a) => (
            <PlaylistCard key={a.id} playlist={a} type="album" />
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold mb-4">Popular Songs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tracks.slice(0, 8).map((t) => (
            <SongCard key={t.id} track={t} />
          ))}
        </div>
      </section>
    </div>
  );
}
