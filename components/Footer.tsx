import Link from "next/link";
import { Leaf, Instagram, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand footer-brand"><span className="brand-mark"><Leaf size={20} /></span><span>Kama<span className="brand-light">Space</span><small>FIND YOUR SPACE</small></span></Link>
          <p>Ruang nyaman untuk memulai cerita baru. Temukan kos yang cocok dengan kebutuhan dan ritme hidupmu.</p>
        </div>
        <div><h4>Jelajahi</h4><Link href="/">Home</Link><Link href="/daftar-kos">Daftar Kos</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link></div>
        <div><h4>Hubungi kami</h4><span><Mail size={16}/> halo@kamaspace.id</span><span><MapPin size={16}/> Surakarta, Jawa Tengah</span><span><Instagram size={16}/> @kamaspace</span></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Kama Space.</span><span>Dibuat untuk menemukan tempat pulang.</span></div>
    </footer>
  );
}
