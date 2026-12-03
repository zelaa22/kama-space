"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, MapPin, SlidersHorizontal, Wifi, Wind, CarFront, Bath, ArrowUpRight } from "lucide-react";
import { Kos, rupiah } from "@/lib/data";

export function KosCard({ kos }: { kos: Kos }) {
  const image = kos.images?.[0] || "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200";
  return (
    <article className="kos-card glass">
      <Link href={`/daftar-kos/${kos.slug}`} className="kos-image" style={{ backgroundImage: `url("${image}")` }}>
        <span className="image-tag">Kama Choice</span><span className="image-arrow"><ArrowUpRight size={18}/></span>
      </Link>
      <div className="kos-card-body">
        <div className="kos-meta"><span><MapPin size={14}/>{kos.area}</span><span className="gender-tag">{kos.gender}</span></div>
        <Link href={`/daftar-kos/${kos.slug}`}><h3>{kos.name}</h3></Link>
        <p className="kos-address">{kos.address}</p>
        <div className="facility-row">{kos.facilities.slice(0, 3).map(f => <span key={f}>{f}</span>)}</div>
        <div className="kos-card-bottom"><div><strong>{rupiah(kos.price_monthly)}</strong><small>/ bulan</small></div><Link href={`/daftar-kos/${kos.slug}`} className="text-link">Lihat detail <ArrowUpRight size={15}/></Link></div>
      </div>
    </article>
  );
}

export default function KosBrowser({ items }: { items: Kos[] }) {
  const [query, setQuery] = useState("");
  const [gender, setGender] = useState("Semua");
  const [facility, setFacility] = useState("Semua fasilitas");
  const [sort, setSort] = useState("recommended");
  const filtered = useMemo(() => {
    let result = items.filter(k => `${k.name} ${k.area} ${k.address}`.toLowerCase().includes(query.toLowerCase()));
    if (gender !== "Semua") result = result.filter(k => k.gender === gender);
    if (facility !== "Semua fasilitas") result = result.filter(k => k.facilities?.some(f => f.toLowerCase().includes(facility.toLowerCase())));
    if (sort === "low") result = [...result].sort((a,b) => a.price_monthly-b.price_monthly);
    if (sort === "high") result = [...result].sort((a,b) => b.price_monthly-a.price_monthly);
    return result;
  }, [items, query, gender, facility, sort]);

  return <div>
    <div className="filter-panel glass">
      <label className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari nama kos, area, atau alamat..."/></label>
      <label className="select-wrap"><SlidersHorizontal size={16}/><select value={gender} onChange={e=>setGender(e.target.value)}><option>Semua</option><option>Putra</option><option>Putri</option><option>Campur</option></select></label>
      <label className="select-wrap"><select value={facility} onChange={e=>setFacility(e.target.value)}><option>Semua fasilitas</option><option>AC</option><option>Wi-Fi</option><option>Kamar mandi dalam</option><option>Parkir</option></select></label>
      <label className="select-wrap"><select value={sort} onChange={e=>setSort(e.target.value)}><option value="recommended">Rekomendasi</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option></select></label>
    </div>
    <p className="result-count">Menampilkan <b>{filtered.length}</b> dari {items.length} pilihan kos</p>
    {filtered.length ? <div className="kos-grid">{filtered.map(k=><KosCard key={k.id} kos={k}/>)}</div> : <div className="empty-state glass"><h3>Belum ada kos yang cocok</h3><p>Coba ubah kata kunci atau filter pencarianmu.</p><button className="btn btn-secondary" onClick={()=>{setQuery("");setGender("Semua");setFacility("Semua fasilitas");}}>Reset filter</button></div>}
  </div>;
}
