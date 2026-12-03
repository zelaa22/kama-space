"use client";
import { useState } from "react";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

const faqs = [
  ["Apa itu Kama Space?", "Kama Space adalah platform informasi kos yang membantu calon penghuni menemukan dan membandingkan pilihan hunian berdasarkan lokasi, harga, serta fasilitas."],
  ["Bagaimana cara mencari kos?", "Buka halaman Daftar Kos, gunakan kolom pencarian dan filter yang tersedia, lalu pilih salah satu kos untuk membaca detailnya."],
  ["Apakah harga yang tertera sudah pasti?", "Harga pada website merupakan informasi yang ditampilkan pada listing. Konfirmasikan kembali harga, biaya tambahan, dan ketersediaan kamar kepada pemilik sebelum melakukan pembayaran."],
  ["Bagaimana cara menghubungi pemilik kos?", "Buka detail kos dan tekan tombol Hubungi pemilik. Anda akan diarahkan ke WhatsApp sesuai nomor kontak yang dicantumkan."],
  ["Saya pemilik kos. Bagaimana cara mendaftarkan properti?", "Kirimkan informasi melalui halaman Contact. Tim Kama Space dapat membantu menjelaskan proses pendataan dan publikasi listing."],
  ["Apakah Kama Space menerima pembayaran kos?", "Tidak. Jangan mengirim pembayaran melalui website ini. Seluruh kesepakatan dan transaksi perlu dikonfirmasi langsung dengan pemilik kos."]
];

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);
  return <section className="page-section container faq-page">
    <div className="page-intro"><span className="eyebrow">NEED A LITTLE HELP?</span><h1>Pertanyaan yang <em>sering diajukan.</em></h1><p>Temukan jawaban singkat sebelum memulai pencarian tempat tinggalmu.</p></div>
    <div className="faq-layout"><div className="faq-aside glass"><span className="faq-icon"><MessageCircleQuestion size={28}/></span><h3>Masih ada yang ingin ditanyakan?</h3><p>Tim kami siap membantu menjawab pertanyaanmu.</p><a href="/contact" className="text-link">Hubungi kami →</a></div>
    <div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item glass ${active===i?"active":""}`} key={q}><button onClick={()=>setActive(active===i?null:i)}><span>{q}</span><ChevronDown size={19}/></button>{active===i&&<p>{a}</p>}</div>)}</div></div>
  </section>;
}
