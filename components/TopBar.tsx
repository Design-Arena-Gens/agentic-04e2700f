"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TopBar() {
  const pathname = usePathname();
  const title = pathname === "/" ? "Home" : pathname.split("/").filter(Boolean).join(" / ") || "Home";
  return (
    <header className="sticky top-0 z-40 bg-gradient-to-b from-black/50 to-transparent backdrop-blur border-b border-bg-hover">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="font-semibold">{title}</div>
        <div className="flex items-center gap-4 text-sm text-neutral-300">
          <Link href="/">Home</Link>
          <Link href="/search">Search</Link>
          <Link href="/library">Library</Link>
        </div>
      </div>
    </header>
  );
}
