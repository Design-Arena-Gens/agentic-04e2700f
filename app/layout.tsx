import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import Player from "../components/Player";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Wave - Spotify Clone",
  description: "A modern Spotify-like music app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} h-dvh grid grid-rows-[auto,1fr,auto]`}>
        <TopBar />
        <div className="grid grid-cols-[280px,1fr] gap-0 h-full">
          <Sidebar />
          <main className="min-h-0 overflow-y-auto p-6">{children}</main>
        </div>
        <Player />
      </body>
    </html>
  );
}
