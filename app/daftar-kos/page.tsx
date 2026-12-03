import { supabase } from "@/lib/supabase";
import { demoKos, Kos } from "@/lib/data";
import KosBrowser from "@/components/KosBrowser";

export const metadata = { title: "Daftar Kos — Kama Space" };

async function getKos(): Promise<Kos[]> {
  if (!supabase) return demoKos;
  const { data, error } = await supabase.from("kos").select("*").eq("is_published", true).order("created_at", { ascending: false });
  return !error && data?.length ? data as Kos[] : demoKos;
}

export default async function DaftarKos() {
  const items = await getKos();
  return <section className="page-section container">
    <div className="page-intro"><span className="eyebrow">EXPLORE YOUR SPACE</span><h1>Daftar <em>kos pilihan.</em></h1><p>Kenali setiap pilihan lebih dekat. Cek fasilitas, harga, lokasi, dan aturan sebelum menentukan tempat tinggal.</p></div>
    <KosBrowser items={items}/>
  </section>;
}
