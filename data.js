// ============================================
// LINTAS WARGA — DATA ARTIKEL
// ============================================
// Tambah artikel baru di array ARTICLES. Format sama.

const IMG = "https://res.cloudinary.com/sws0jcdp/image/upload/f_auto,q_auto/210310";

const ARTICLES = [
  { id:1, slug:"program-bantuan-baru", title:"Pemerintah Umumkan Program Baru untuk Masyarakat Berpenghasilan Rendah", category:"Nasional", excerpt:"Program baru menyasar lebih dari 2 juta keluarga di seluruh Indonesia.", content:"Pemerintah resmi mengumumkan program bantuan baru yang menyasar masyarakat berpenghasilan rendah.\n\nMenteri terkait menyatakan program akan mulai berjalan pada kuartal pertama tahun depan.\n\nSejumlah organisasi masyarakat sipil meminta transparansi data penerima manfaat.", image:IMG, imageAlt:"Program bantuan", author:"Redaksi Lintas Warga", publishedAt:"2026-12-20T08:00:00", featured:true, popular:true, tags:["program","bantuan"] },
  { id:2, slug:"harga-emas-naik", title:"Harga Emas Melonjak di Awal Tahun, Investor Pindah ke Aset Aman", category:"Ekonomi", excerpt:"Investor berbondong-bondong pindah ke aset aman.", content:"Harga emas dunia mengalami lonjakan signifikan di awal tahun.\n\nAnalis memperkirakan tren berlanjut hingga kuartal kedua.\n\nMasyarakat diminta bijak berinvestasi.", image:IMG, imageAlt:"Harga emas", author:"Redaksi Ekonomi", publishedAt:"2026-12-19T10:00:00", featured:true, popular:true, tags:["emas","investasi"] },
  { id:3, slug:"timnas-menang", title:"Timnas Indonesia Raih Kemenangan di Laga Persahabatan", category:"Olahraga", excerpt:"Dua gol dicetak di babak kedua.", content:"Timnas Indonesia meraih kemenangan meyakinkan di GBK.\n\nPelatih kepala menyatakan kepuasan atas performa tim.\n\nLaga berikutnya digelar pekan depan.", image:IMG, imageAlt:"Timnas", author:"Redaksi Olahraga", publishedAt:"2026-12-18T20:00:00", featured:true, popular:true, tags:["timnas","sepakbola"] },
  { id:4, slug:"startup-pendanaan", title:"Startup Lokal Raih Pendanaan Seri A Jutaan Dolar", category:"Teknologi", excerpt:"Pendanaan dari investor global.", content:"Startup teknologi lokal meraih pendanaan Seri A.\n\nDana untuk mengembangkan produk dan memperluas pasar.\n\nFokus tahun depan pada ekosistem berkelanjutan.", image:IMG, imageAlt:"Startup", author:"Redaksi Tekno", publishedAt:"2026-12-17T14:00:00", featured:false, popular:true, tags:["startup","ai"] },
  { id:5, slug:"bmkg-cuaca", title:"BMKG Peringatkan Cuaca Ekstrem di Sejumlah Wilayah", category:"Nasional", excerpt:"Hujan deras disertai angin kencang.", content:"BMKG keluarkan peringatan dini cuaca ekstrem.\n\nMasyarakat diimbau waspada banjir dan longsor.\n\nPemerintah daerah diminta menyiapkan posko siaga.", image:IMG, imageAlt:"Cuaca", author:"Redaksi Nasional", publishedAt:"2026-12-16T07:00:00", featured:false, popular:true, tags:["cuaca","bmkg"] },
  { id:6, slug:"festival-kuliner", title:"Festival Kuliner Lokal Tarik Ribuan Pengunjung", category:"Hiburan", excerpt:"Berbagai hidangan khas daerah ditampilkan.", content:"Festival kuliner lokal digelar tiga hari.\n\nLebih dari 10 ribu pengunjung hadir.\n\nPanitia berencana menjadikannya agenda tahunan.", image:IMG, imageAlt:"Kuliner", author:"Redaksi Hiburan", publishedAt:"2026-12-15T18:00:00", featured:false, popular:false, tags:["kuliner","festival"] },
  { id:7, slug:"harga-bahan-pokok", title:"Harga Bahan Pokok Naik Jelang Akhir Bulan", category:"Ekonomi", excerpt:"Cabai, bawang merah, dan telur paling terdampak.", content:"Harga bahan pokok di pasar tradisional naik.\n\nPemerintah daerah berjanji operasi pasar.\n\nPedagang mengeluhkan pasokan tersendat.", image:IMG, imageAlt:"Bahan pokok", author:"Redaksi Ekonomi", publishedAt:"2026-12-14T09:00:00", featured:false, popular:false, tags:["harga","pasar"] },
  { id:8, slug:"ai-kesehatan", title:"AI Semakin Diterapkan di Sektor Kesehatan", category:"Teknologi", excerpt:"Untuk diagnosis dini dan analisis pencitraan.", content:"AI digunakan untuk diagnosis dini.\n\nPara ahli ingatkan tata kelola data.\n\nRegulator siapkan kerangka pengawasan.", image:IMG, imageAlt:"AI Kesehatan", author:"Redaksi Tekno", publishedAt:"2026-12-13T11:00:00", featured:false, popular:false, tags:["ai","kesehatan"] },
  { id:9, slug:"libur-nataru", title:"Libur Nataru, Masyarakat Dimbau Hati-hati di Jalan", category:"Nasional", excerpt:"Lonjakan kendaraan di ruas tol utama.", content:"Kepolisian imbau masyarakat hati-hati.\n\nPosko keamanan disiapkan.\n\nPengendara diminta memastikan kendaraan prima.", image:IMG, imageAlt:"Libur Nataru", author:"Redaksi Nasional", publishedAt:"2026-12-12T15:00:00", featured:false, popular:false, tags:["nataru","libur"] },
  { id:10, slug:"pelatih-baru", title:"Klub Sepak Bola Lokal Umumkan Pelatih Baru", category:"Olahraga", excerpt:"Pelatih bawa pengalaman internasional.", content:"Klub umumkan pelatih baru.\n\nManajemen berharap prestasi lebih baik.\n\nPelatih langsung pimpin latihan perdana.", image:IMG, imageAlt:"Pelatih", author:"Redaksi Olahraga", publishedAt:"2026-12-11T16:00:00", featured:false, popular:false, tags:["sepakbola","pelatih"] }
];

const CATS = ["Nasional","Daerah","Politik","Ekonomi","Teknologi","Olahraga","Hiburan","Lifestyle","Pendidikan","Dunia"];

for (let i = 11; i <= 30; i++) {
  ARTICLES.push({
    id: i,
    slug: `artikel-demo-${i}`,
    title: `Artikel Simulasi ${i}`,
    category: CATS[i % CATS.length],
    excerpt: `Ringkasan artikel simulasi ${i} untuk portal Lintas Warga.`,
    content: `Paragraf pertama artikel simulasi ${i}.\n\nParagraf kedua artikel simulasi ${i}.\n\nParagraf ketiga artikel simulasi ${i}.`,
    image: IMG,
    imageAlt: `Ilustrasi artikel ${i}`,
    author: "Redaksi Lintas Warga",
    publishedAt: `2026-12-${String(30 - i).padStart(2,'0')}T10:00:00`,
    featured: false,
    popular: i % 5 === 0,
    tags: ["demo","simulasi"]
  });
}

window.ARTICLES = ARTICLES;
window.CATEGORIES = CATS;
