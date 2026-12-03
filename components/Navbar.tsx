"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Leaf, ArrowUpRight } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/daftar-kos", label: "Daftar Kos" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav-shell glass">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Leaf size={20} /></span>
          <span>Kama<span className="brand-light">Space</span><small>FIND YOUR SPACE</small></span>
        </Link>
        <div className="desktop-nav">
          {links.map((item) => <Link key={item.href} href={item.href} className="nav-link">{item.label}</Link>)}
        </div>
        <Link href="/daftar-kos" className="nav-cta">Temukan Kos <ArrowUpRight size={16} /></Link>
        <button className="mobile-toggle" aria-label="Buka navigasi" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div className="mobile-menu glass">{links.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}</div>}
    </header>
  );
}
