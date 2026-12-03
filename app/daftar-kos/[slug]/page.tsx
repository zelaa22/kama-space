import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, CheckCircle2, Phone, Ruler, GraduationCap } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { demoKos, additionalDemoKos, Kos, rupiah } from "@/lib/data";

export default async function KosDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let kos: Kos | undefined = [...demoKos, ...additionalDemoKos].find(
    (k) => k.slug === slug
  );

  if (supabase) {
    const { data } = await supabase
      .from("kos")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    if (data) kos = data as Kos;
  }
  if (!kos) notFound();
  const photo = kos.images?.[0] || "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200";
  return <section className="page-section container detail-page">
    <Link href="/daftar-kos" className="back-link"><ArrowLeft size={16}/> Kembali ke daftar kos</Link>
    <div className="detail-hero">
      <div className="detail-photo" style={{backgroundImage:`url("${photo}")`}}><span className="image-tag">Kama Space Listing</span></div>
      <div className="detail-summary glass"><span className="gender-tag">{kos.gender}</span>{kos.is_demo && <span className="demo-detail-label">DATA DEMO · Bukan listing nyata</span>}<h1>{kos.name}</h1><p><MapPin size={16}/>{kos.address}</p><div className="detail-price">{rupiah(kos.price_monthly)}<small> / bulan</small></div><a className="btn btn-primary full-btn" href={`https://wa.me/${kos.phone}?text=${encodeURIComponent(`Halo, saya tertarik dengan ${kos.name}. Apakah kamar masih tersedia?`)}`} target="_blank" rel="noreferrer"><Phone size={17}/> Hubungi pemilik</a><small className="muted">Pastikan ketersediaan kamar dan ketentuan langsung kepada pemilik.</small></div>
    </div>
    <div className="detail-columns">
      <div className="detail-main">
        <div className="content-panel glass"><span className="eyebrow">TENTANG HUNIAN</span><h2>Kenali tempatnya.</h2><p>{kos.description}</p><div className="detail-facts"><span><Ruler/> Ukuran kamar: <b>{kos.room_size}</b></span><span><GraduationCap/> {kos.distance_campus}</span></div></div>
        <div className="content-panel glass"><span className="eyebrow">FASILITAS</span><h2>Yang tersedia.</h2><div className="detail-list">{kos.facilities.map(f=><span key={f}><CheckCircle2 size={17}/>{f}</span>)}</div></div>
        <div className="content-panel glass"><span className="eyebrow">ATURAN HUNIAN</span><h2>Hal yang perlu diketahui.</h2><div className="detail-list">{kos.rules.map(r=><span key={r}><CheckCircle2 size={17}/>{r}</span>)}</div></div>
      </div>
      <aside className="content-panel glass location-panel"><span className="eyebrow">LOKASI</span><h3>{kos.area}</h3><p>{kos.address}</p><a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(kos.address)}`} target="_blank" rel="noreferrer">Buka di Google Maps <MapPin size={15}/></a></aside>
    </div>
  </section>;
}
