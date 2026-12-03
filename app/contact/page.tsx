"use client";
import { useState } from "react";
import { Mail, MapPin, Instagram, Send, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function Contact() {
  const [form, setForm] = useState({name:"", email:"", subject:"", message:""});
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setStatus("");
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) { setStatus("Lengkapi nama, email, dan pesan terlebih dahulu."); setLoading(false); return; }
    if (supabase) {
      const { error } = await supabase.from("messages").insert([{...form}]);
      if (error) { setStatus("Pesan belum berhasil dikirim. Silakan coba lagi atau hubungi kami melalui email."); setLoading(false); return; }
      setStatus("Pesan berhasil dikirim. Terima kasih sudah menghubungi Kama Space!");
    } else {
      const subject = encodeURIComponent(form.subject || "Pesan dari website Kama Space");
      const body = encodeURIComponent(`Nama: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
      window.location.href = `mailto:halo@kamaspace.id?subject=${subject}&body=${body}`;
      setStatus("Aplikasi email dibuka untuk mengirim pesanmu.");
    }
    setForm({name:"",email:"",subject:"",message:""}); setLoading(false);
  }
  return <section className="page-section container contact-page">
    <div className="page-intro"><span className="eyebrow">LET'S TALK</span><h1>Ada cerita untuk <em>dibagikan?</em></h1><p>Hubungi kami untuk pertanyaan, masukan, atau informasi pendaftaran properti kos.</p></div>
    <div className="contact-grid">
      <div className="contact-info glass"><span className="eyebrow">GET IN TOUCH</span><h2>Kami senang mendengar darimu.</h2><p>Ceritakan apa yang kamu butuhkan. Kami akan berusaha membantu sebaik mungkin.</p>
        <div className="contact-line"><span><Mail/></span><div><small>Email</small><b>halo@kamaspace.id</b></div></div>
        <div className="contact-line"><span><MapPin/></span><div><small>Lokasi</small><b>Surakarta, Jawa Tengah</b></div></div>
        <div className="contact-line"><span><Instagram/></span><div><small>Instagram</small><b>@kamaspace</b></div></div>
      </div>
      <form className="contact-form glass" onSubmit={submit}>
        <label>Nama lengkap<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nama kamu" required/></label>
        <label>Email<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="nama@email.com" required/></label>
        <label>Subjek<input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="Tentang apa pesanmu?"/></label>
        <label>Pesan<textarea rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tulis pesanmu di sini..." required/></label>
        {status&&<p className="form-status"><CheckCircle2 size={16}/>{status}</p>}
        <button className="btn btn-primary full-btn" disabled={loading}>{loading?"Mengirim...":"Kirim pesan"} <Send size={16}/></button>
      </form>
    </div>
  </section>;
}
