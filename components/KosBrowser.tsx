"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, MapPin, SlidersHorizontal, ArrowUpRight, ChevronDown } from "lucide-react";
import { Kos, rupiah } from "@/lib/data";

const PAGE_SIZE = 12;

export function KosCard({ kos }: { kos: Kos }) {
  const isDemo = kos.is_demo || kos.name.startsWith("[DEMO]");
  const image = kos.images?.[0] || "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200";
  return (
    <article className="kos-card glass kos-card-animated">
      <Link href={`/daftar-kos/${kos.slug}`} className="kos-image" style={{ backgroundImage: `url("${image}")` }}>
        <span className= "image-tag">
  {isDemo ? "Kama Space" : "Kama Space"}
</span>
      </Link>
      <div className="kos-card-body">
        <div className="kos-meta"><span><MapPin size={14}/>{kos.area}</span><span className="gender-tag">{kos.gender}</span></div>
        <Link href={`/daftar-kos/${kos.slug}`}><h3>{kos.name}</h3></Link>
        <p className="kos-address">{kos.city ? `${kos.city} · ` : ""}{kos.address}</p>
        <div className="facility-row">{kos.facilities.slice(0, 3).map(f => <span key={f}>{f}</span>)}</div>
        <div className="kos-card-bottom">
          <div><strong>{rupiah(kos.price_monthly)}</strong><small>/ bulan</small></div>
          <Link href={`/daftar-kos/${kos.slug}`} className="text-link">Lihat detail <ArrowUpRight size={15}/></Link>
        </div>
      </div>
    </article>
  );
}

export default function KosBrowser({ items }: { items: Kos[] }) {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("Semua kota");
  const [gender, setGender] = useState("Semua");
  const [facility, setFacility] = useState("Semua fasilitas");
  const [sort, setSort] = useState("recommended");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const cities = useMemo(() => {
    const values = items.map(k => k.city || inferCity(k.address)).filter(Boolean) as string[];
    return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, "id"));
  }, [items]);

  const filtered = useMemo(() => {
    let result = items.filter(k => `${k.name} ${k.area} ${k.address} ${k.city || ""}`.toLowerCase().includes(query.toLowerCase()));
    if (city !== "Semua kota") result = result.filter(k => (k.city || inferCity(k.address)) === city);
    if (gender !== "Semua") result = result.filter(k => k.gender === gender);
    if (facility !== "Semua fasilitas") result = result.filter(k => k.facilities?.some(f => f.toLowerCase().includes(facility.toLowerCase())));
    if (sort === "low") result = [...result].sort((a,b) => a.price_monthly-b.price_monthly);
    if (sort === "high") result = [...result].sort((a,b) => b.price_monthly-a.price_monthly);
    return result;
  }, [items, query, city, gender, facility, sort]);

  const visibleItems = filtered.slice(0, visibleCount);
  function resetFilters() {
    setQuery(""); setCity("Semua kota"); setGender("Semua");
    setFacility("Semua fasilitas"); setSort("recommended"); setVisibleCount(PAGE_SIZE);
  }

  return <div>
    <div className="filter-panel glass kos-filter-panel">
      <label className="search-box"><Search size={18}/><input value={query} onChange={e=>{setQuery(e.target.value);setVisibleCount(PAGE_SIZE);}} placeholder="Cari nama kos, kota, atau area..."/></label>
      <label className="select-wrap"><MapPin size={16}/><select aria-label="Pilih kota" value={city} onChange={e=>{setCity(e.target.value);setVisibleCount(PAGE_SIZE);}}><option>Semua kota</option>{cities.map(c=><option key={c}>{c}</option>)}</select></label>
      <label className="select-wrap"><SlidersHorizontal size={16}/><select aria-label="Tipe kos" value={gender} onChange={e=>{setGender(e.target.value);setVisibleCount(PAGE_SIZE);}}><option>Semua</option><option>Putra</option><option>Putri</option><option>Campur</option></select></label>
      <label className="select-wrap"><select aria-label="Fasilitas" value={facility} onChange={e=>{setFacility(e.target.value);setVisibleCount(PAGE_SIZE);}}><option>Semua fasilitas</option><option>AC</option><option>Wi-Fi</option><option>Kamar mandi dalam</option><option>Parkir</option></select></label>
      <label className="select-wrap"><select aria-label="Urutkan harga" value={sort} onChange={e=>{setSort(e.target.value);setVisibleCount(PAGE_SIZE);}}><option value="recommended">Rekomendasi</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option></select></label>
    </div>
    <div className="catalog-heading">
      <p className="result-count">Menampilkan <b>{visibleItems.length}</b> dari <b>{filtered.length}</b> kos</p>
      {city !== "Semua kota" && <span className="active-city">Lokasi: {city}</span>}
    </div>
    {filtered.length ? <>
      <div className="kos-grid">{visibleItems.map(k=><KosCard key={k.id} kos={k}/>)}</div>
      {visibleCount < filtered.length && <div className="load-more-wrap"><button className="btn btn-secondary load-more-btn" onClick={()=>setVisibleCount(n=>n+PAGE_SIZE)}>Lihat {Math.min(PAGE_SIZE, filtered.length-visibleCount)} kos lainnya <ChevronDown size={17}/></button></div>}
    </> : <div className="empty-state glass"><h3>Belum ada kos yang cocok</h3><p>Coba ubah kota, kata kunci, atau filter pencarianmu.</p><button className="btn btn-secondary" onClick={resetFilters}>Reset filter</button></div>}
    <p className="demo-disclaimer">Listing bertanda <b>DEMO</b> adalah data  untuk pratinjau. Informasi harga, alamat, fasilitas, dan ketersediaannya bukan penawaran kos nyata.</p>
  </div>;
}

function inferCity(address: string): string {
  const known = ["Surakarta","Jakarta Selatan","Bandung","Yogyakarta","Surabaya","Semarang","Malang","Bogor","Depok","Tangerang Selatan","Bekasi","Denpasar","Makassar","Medan","Palembang","Balikpapan","Banjarmasin","Pekanbaru","Padang","Jambi","Bandar Lampung","Mataram","Kupang","Pontianak","Manado","Jayapura","Serang","Cirebon"];
  return known.find(name => address.toLowerCase().includes(name.toLowerCase())) || "";
}
