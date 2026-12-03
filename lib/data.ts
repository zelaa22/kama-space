export type Kos = {
  id: string; name: string; slug: string; area: string; address: string;
  price_monthly: number; gender: string; room_size: string; description: string;
  facilities: string[]; rules: string[]; images: string[]; phone: string;
  distance_campus: string; is_published?: boolean;
};

export const demoKos: Kos[] = [
  {
    id: "demo-1", name: "Kama Green Residence", slug: "kama-green-residence",
    area: "Jebres", address: "Jebres, Surakarta, Jawa Tengah",
    price_monthly: 1250000, gender: "Putri", room_size: "3 × 3 m",
    description: "Hunian nyaman dengan suasana tenang dan area bersama yang asri. Cocok untuk mahasiswa maupun pekerja yang menginginkan ruang istirahat yang rapi dan praktis.",
    facilities: ["Kasur", "Lemari", "Meja belajar", "Wi-Fi", "Kamar mandi dalam", "Dapur bersama", "Area parkir"],
    rules: ["Maksimal 1 penghuni per kamar", "Menjaga kebersihan bersama", "Tidak membawa hewan peliharaan"],
    images: ["https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200", "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=1200"],
    phone: "6281234567890", distance_campus: "± 8 menit ke UNS"
  },
  {
    id: "demo-2", name: "Ruang Teduh Coliving", slug: "ruang-teduh-coliving",
    area: "Laweyan", address: "Laweyan, Surakarta, Jawa Tengah",
    price_monthly: 950000, gender: "Campur", room_size: "3 × 3 m",
    description: "Kamar fungsional dengan akses mudah ke pusat aktivitas kota. Dirancang sederhana agar penghuni bisa beristirahat dan tetap produktif.",
    facilities: ["Kasur", "Lemari", "Wi-Fi", "Kamar mandi luar", "Dapur bersama", "Parkir motor"],
    rules: ["Jam bertamu sampai 21.00", "Dilarang merokok di dalam kamar"],
    images: ["https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200"],
    phone: "6281234567890", distance_campus: "± 10 menit ke kampus"
  },
  {
    id: "demo-3", name: "Nawasena Kost", slug: "nawasena-kost",
    area: "Banjarsari", address: "Banjarsari, Surakarta, Jawa Tengah",
    price_monthly: 1500000, gender: "Putra", room_size: "3 × 3,5 m",
    description: "Pilihan kamar dengan fasilitas penunjang aktivitas harian, lingkungan yang tertata, dan akses yang praktis.",
    facilities: ["AC", "Kasur", "Lemari", "Meja belajar", "Kamar mandi dalam", "Wi-Fi", "Parkir mobil"],
    rules: ["Tidak boleh menginap tanpa izin", "Menjaga ketenangan lingkungan"],
    images: ["https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200"],
    phone: "6281234567890", distance_campus: "± 12 menit ke pusat kota"
  }
];

export const rupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
