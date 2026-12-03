import { supabase } from "@/lib/supabase";
import { demoKos, additionalDemoKos, Kos } from "@/lib/data";
import KosBrowser from "@/components/KosBrowser";

export const metadata = { title: "Daftar Kos — Kama Space" };

async function getKos(): Promise<Kos[]> {
  // Data Supabase yang sudah ada selalu dipertahankan. Listing demo digabungkan
  // hanya untuk preview katalog dan tidak pernah ditulis ke database.
  let databaseKos: Kos[] = [];
  if (supabase) {
    const { data, error } = await supabase
      .from("kos")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: false });
    if (!error && data) databaseKos = data as Kos[];
  }

  const existingSlugs = new Set(databaseKos.map(k => k.slug));
  const localListings = [...demoKos, ...additionalDemoKos].filter(k => !existingSlugs.has(k.slug));
  return [...databaseKos, ...localListings];
}

export default async function DaftarKos() {
  const items = await getKos();
  return <section className="page-section container">
    <div className="page-intro">
      <span className="eyebrow">EXPLORE YOUR SPACE</span>
      <h1>Temukan kos di <em>kota pilihanmu.</em></h1>
      <p>Jelajahi pilihan hunian dari berbagai kota di Indonesia. Bandingkan lokasi, harga, dan fasilitas sebelum menghubungi pemilik.</p>
    </div>
    <KosBrowser items={items}/>
  </section>;
}
