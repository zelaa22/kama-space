import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, MapPin, ShieldCheck, Sparkles, Heart, Search, House, KeyRound, MessageCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { demoKos, Kos } from "@/lib/data";
import { KosCard } from "@/components/KosBrowser";

async function getKos(): Promise<Kos[]> {
  if (!supabase) return demoKos;
  const { data, error } = await supabase.from("kos").select("*").eq("is_published", true).limit(3);
  return !error && data?.length ? data as Kos[] : demoKos;
}

export default async function Home() {
  const kos = await getKos();
  return <>
    <section className="hero-section">
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/> YOUR SPACE, YOUR STORY</div>
          <h1>Temukan ruang yang terasa <em>seperti rumah.</em></h1>
          <p className="hero-desc">Cari kos nyaman yang sesuai kebutuhanmu. Informasi lebih jelas, pilihan lebih mudah, dan langkah awal menuju cerita baru.</p>
          <form action="/daftar-kos" className="hero-search glass">
            <MapPin size={19}/><input name="q" placeholder="Cari area, nama kos, atau kampus..."/><button aria-label="Cari kos"><Search size={18}/> Cari Kos</button>
          </form>
          <div className="hero-points"><span><BadgeCheck size={16}/> Pilihan informatif</span><span><ShieldCheck size={16}/> Lebih nyaman memilih</span><span><Heart size={16}/> Temukan yang cocok</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-backdrop"/>
          <div className="visual-image" />
          <div className="floating-card float-top glass"><span className="float-icon"><House size={18}/></span><div><b>Find your space</b><small>Mulai dari kebutuhanmu</small></div></div>
          <div className="floating-card float-bottom glass"><span className="float-icon"><KeyRound size={18}/></span><div><b>Tempat pulang baru</b><small>Lebih dekat dengan aktivitasmu</small></div></div>
          <div className="visual-stamp glass"><Sparkles size={16}/> Live simply, feel at home</div>
        </div>
      </div>
      <div className="container trust-strip glass"><div><b>01</b><span>Temukan pilihan</span></div><div><b>02</b><span>Bandingkan detail</span></div><div><b>03</b><span>Hubungi pemilik</span></div><div className="trust-note">A better way to find your place.</div></div>
    </section>

    <section className="section container">
      <div className="section-heading"><div><span className="eyebrow">PILIHAN UNTUKMU</span><h2>Temukan kos yang <em>pas.</em></h2><p>Mulai dari area, fasilitas, hingga suasana yang kamu cari.</p></div><Link href="/daftar-kos" className="text-link">Lihat semua kos <ArrowUpRight size={17}/></Link></div>
      <div className="kos-grid">{kos.map(k=><KosCard key={k.id} kos={k}/>)}</div>
    </section>

    <section className="benefit-section"><div className="container">
      <div className="section-heading centered"><div><span className="eyebrow">WHY KAMA SPACE</span><h2>Cari kos nggak harus <em>membingungkan.</em></h2><p>Kami bantu kamu melihat hal-hal penting sebelum menentukan tempat tinggal.</p></div></div>
      <div className="benefit-grid">
        <div className="benefit-card glass"><span><BadgeCheck/></span><h3>Informasi lebih jelas</h3><p>Lihat fasilitas, harga, area, dan aturan kos dalam satu halaman.</p></div>
        <div className="benefit-card glass"><span><MapPin/></span><h3>Pencarian praktis</h3><p>Temukan pilihan berdasarkan lokasi dan kebutuhan harianmu.</p></div>
        <div className="benefit-card glass"><span><Heart/></span><h3>Pilihan lebih terarah</h3><p>Bandingkan detail sebelum menghubungi pemilik kos.</p></div>
      </div>
    </div></section>

    <section className="owner-section container" id="pemilik">
      <div className="owner-panel glass">
        <div className="owner-decoration"><div className="owner-circle"><House size={58}/></div><span className="owner-spark">✳</span></div>
        <div className="owner-copy"><span className="eyebrow">UNTUK PEMILIK KOS</span><h2>Punya properti kos?<br/><em>Kenalkan kepada lebih banyak orang.</em></h2><p>Jangkau calon penghuni yang sedang mencari tempat tinggal. Tampilkan informasi kos dengan lebih rapi dan bantu mereka menemukan ruang yang tepat.</p><Link href="/contact" className="btn btn-primary">Diskusikan bersama kami <ArrowRight size={17}/></Link></div>
      </div>
    </section>
  </>;
}
