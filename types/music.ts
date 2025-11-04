export type Track = {
  id: string;
  title: string;
  artist: string;
  image: string;
  audioUrl: string;
  durationSec: number;
};

export type Playlist = {
  id: string;
  name: string;
  description: string;
  image: string;
  tracks: string[]; // track ids
};

export type Album = {
  id: string;
  name: string;
  artist: string;
  image: string;
  tracks: string[]; // track ids
};

export type PlaylistOrAlbum = Playlist | Album;
