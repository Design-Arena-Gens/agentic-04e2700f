"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Library, Home, Search } from "lucide-react";

const NavLink = ({ href, children, icon: Icon }: { href: string; children: React.ReactNode; icon: any }) => {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-2 rounded-md hover:bg-bg-hover transition ${active ? "bg-bg-hover" : ""}`}
    >
      <Icon size={18} />
      <span>{children}</span>
    </Link>
  );
};

export default function Sidebar() {
  return (
    <aside className="h-full bg-bg-subtle border-r border-bg-hover p-4 flex flex-col gap-2">
      <div className="text-neutral-300 text-sm">Wave</div>
      <NavLink href="/" icon={Home}>Home</NavLink>
      <NavLink href="/search" icon={Search}>Search</NavLink>
      <NavLink href="/library" icon={Library}>Your Library</NavLink>
      <div className="mt-auto text-xs text-neutral-500">Built with Next.js</div>
    </aside>
  );
}
