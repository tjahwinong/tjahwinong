import type { IconName } from "../components/Icon";

export type CategoryId = "coding" | "productivity" | "fun" | "roadmap";

export type Status = "Live" | "Beta" | "Completed" | "Planned" | "Progress";

export type Accent = "sage" | "peach" | "butter" | "sky" | "lilac" | "rose";

export type CategoryFilter = "all" | CategoryId | "saved";

export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  category: CategoryId;
  status: Status;
  icon: IconName;
  accent: Accent;
  tags: string[];
  highlights: string[];
  year: string;
  featured?: boolean;
  url?: string;
}

export interface Category {
  id: CategoryId;
  label: string;
  navLabel: string;
  description: string;
  accent: Accent;
  icon: IconName;
}

export const categories: Category[] = [
  {
    id: "coding",
    label: "Edukasi IT",
    navLabel: "Edukasi IT",
    description: "Catatan belajar, eksperimen kode, dan panduan yang semoga berguna.",
    accent: "sage",
    icon: "code",
  },
  {
    id: "productivity",
    label: "Office & Skill",
    navLabel: "Office & Skill",
    description: "Alat kecil untuk melatih skill kerja yang dipakai setiap hari.",
    accent: "peach",
    icon: "briefcase",
  },
  {
    id: "fun",
    label: "Fun & Hiburan",
    navLabel: "Fun & Hiburan",
    description: "Project iseng yang dibuat karena penasaran dan senang-senang.",
    accent: "lilac",
    icon: "sparkles",
  },
  {
    id: "roadmap",
    label: "Roadmap",
    navLabel: "Roadmap",
    description: "Rencana yang sedang disusun. Doakan segera selesai, ya.",
    accent: "sky",
    icon: "compass",
  },
];

export const projects: Project[] = [
  {
    id: "livejs",
    name: "LiveJS",
    description:
      "Playground JavaScript interaktif. Tulis kode, jalankan, dan lihat hasilnya langsung di browser tanpa setup.",
    longDescription:
      "LiveJS adalah ruang latihan JavaScript yang ringan dan langsung pakai. Cocok untuk mencoba potongan kode, memahami output, atau sekadar iseng bereksperimen dengan DOM. Semua berjalan di browser, tanpa perlu install apa pun.",
    category: "coding",
    status: "Beta",
    icon: "code",
    accent: "butter",
    tags: ["JavaScript", "Playground", "Interaktif", "Latihan"],
    highlights: [
      "Editor kode dengan highlight sederhana",
      "Preview hasil real-time",
      "Kumpulan snippet untuk mulai cepat",
    ],
    year: "2025",
    url: "https://livejs.kaderjenengan.xyz",
  },
  {
    id: "html-css-guide",
    name: "html-css-guide",
    description:
      "Panduan lengkap HTML & CSS untuk pemula. Dijelaskan bertahap dengan contoh kode yang mudah dicoba.",
    longDescription:
      "Kumpulan catatan dan referensi HTML & CSS yang saya rapikan dari proses belajar. Disusun dari konsep paling dasar sampai layout yang sering dipakai, lengkap dengan contoh yang bisa langsung dicoba di browser.",
    category: "coding",
    status: "Progress",
    icon: "book",
    accent: "peach",
    tags: ["HTML", "CSS", "Pemula", "Belajar"],
    highlights: [
      "Materi dasar HTML & CSS yang runtut",
      "Contoh kode siap pakai",
      "Catatan layout flexbox dan grid",
    ],
    year: "2024",
    url: "https://html-css-guide.kaderjenengan.xyz",
  },
  {
    id: "html-css-crash-course",
    name: "html-css-crash-course",
    description:
      "Kelas kilat membuat website pertama dari nol. Materi padat, terstruktur, dan ramah untuk pemula.",
    longDescription:
      "Crash course yang saya susun untuk siapa saja yang ingin segera membuat halaman web pertamanya. Setiap sesi pendek dan fokus, dengan studi kasus membangun satu halaman landing sederhana dari awal.",
    category: "coding",
    status: "Beta",
    icon: "play",
    accent: "rose",
    tags: ["Course","HTML", "CSS", "Belajar"],
    highlights: [
      "Alur belajar terstruktur per sesi",
      "Studi kasus landing page",
      "Latihan kecil di setiap materi",
    ],
    year: "2025",
    url: "https://htmlcss.kaderjenengan.xyz",
  },
  {
    id: "linux-command",
    name: "linux-command",
    description:
      "Kamus perintah Linux harian yang praktis, lengkap dengan contoh perintah dan penjelasan singkat.",
    longDescription:
      "Referensi perintah Linux yang saya gunakan sehari-hari. Dibuat supaya mudah dicari, mudah dipahami, dan tidak perlu menghafal manual yang panjang. Setiap perintah dilengkapi contoh nyata dan catatan penting.",
    category: "coding",
    status: "Beta",
    icon: "terminal",
    accent: "sage",
    tags: ["Linux", "CLI", "Referensi", "Terminal"],
    highlights: [
      "Perintah dasar sampai lanjutan",
      "Contoh pemakaian nyata",
      "Struktur navigasi yang cepat",
    ],
    year: "2024",
    url: "https://linux-command.kaderjenengan.xyz",
  },
  {
    id: "sql",
    name: "Sql",
    description:
      "Latihan query SQL dari SELECT dasar sampai JOIN, memakai studi kasus data yang dekat sehari-hari.",
    longDescription:
      "Ruang latihan SQL dengan studi kasus yang dibuat senyata mungkin. Mulai dari mengambil data sederhana, memfilter, mengelompokkan, sampai menggabungkan tabel. Cocok untuk menemani belajar analisis data atau persiapan interview.",
    category: "coding",
    status: "Planned",
    icon: "database",
    accent: "sky",
    tags: ["Database", "SQL", "Latihan", "Belajar"],
    highlights: [
      "Studi kasus data toko dan sekolah",
      "Query bertingkat dari mudah ke sulit",
      "Hasil query yang bisa dicek",
    ],
    year: "2025",
  },
  {
    id: "latihan-ngetik",
    name: "Latihan Ngetik",
    description:
      "Uji kecepatan dan akurasi mengetik dengan teks bahasa Indonesia. Sederhana, cepat, dan bikin nagih.",
    longDescription:
      "Typing test kecil yang memakai kutipan dan teks bahasa Indonesia. Lihat kecepatan, akurasi, serta progres dari sesi ke sesi. Dibuat karena saya sendiri butuh tempat latihan yang tidak bertele-tele.",
    category: "productivity",
    status: "Beta",
    icon: "keyboard",
    accent: "rose",
    tags: ["Typing", "WPM", "Latihan", "Belajar"],
    highlights: [
      "Hitungan WPM dan akurasi akurat",
      "Teks bahasa Indonesia pilihan",
      "Riwayat skor terbaik tersimpan",
    ],
    year: "2025",
    url: "https://ngetik.kaderjenengan.xyz",
  },

  {
    id: "bojo",
    name: "Bojo",
    description:
      "Game tebak-tebakan receh untuk mengisi waktu luang. Cocok dimainkan sambil ngobrol bareng teman.",
    longDescription:
      "Bojo lahir dari keisengan di sore hari: sebuah game kecil berisi tebak-tebakan ringan yang bisa dimainkan siapa saja. Tidak ada install, tidak ada login, cukup buka dan mulai bermain.",
    category: "fun",
    status: "Beta",
    icon: "heart",
    accent: "peach",
    tags: ["Game", "Seru", "Hiburan", "Iseng"],
    highlights: [
      "Pertanyaan receh yang selalu ganti",
      "Tampilan ringan di ponsel",
      "Bisa dimainkan tanpa akun",
    ],
    year: "2025",
    url: "https://bojo.kaderjenengan.xyz",
  },
  {
    id: "orkestra",
    name: "Orkestra",
    description:
      "Fraktal warna interaktif yang berubah mengikuti gerakan kursor dan klik mouse. Murni iseng visual yang memuaskan.",
    longDescription:
      "Orkestra adalah eksperimen visual kecil: fraktal warna yang hidup dan bereaksi saat kamu menggeser kursor atau mengeklik. Tidak ada fungsi produktif, tidak ada palet yang disimpan — hanya pola warna yang mengalir dan berubah, menciptakan suasana yang menenangkan dan menyenangkan untuk ditonton.",
    category: "fun",
    status: "Beta",
    icon: "palette",
    accent: "lilac",
    tags: ["Fraktal", "Warna", "Game", "Iseng"],
    highlights: [
      "Fraktal warna responsif ke kursor",
      "Efek visual berubah saat klik",
      "Ringan, tanpa setup, buat iseng",
    ],
    year: "2026",
    featured: false,
    url: "https://orkestra.kaderjenengan.xyz",
  },
  {
    id: "lupa",
    name: "Lupa",
    description:
      "Game sederhana untuk menguji ingatan dan fokus. Cocok buat iseng sambil melatih otak.",
    longDescription:
      "Lupa adalah game memori ringan yang dibuat untuk mengisi waktu luang sambil melatih konsentrasi. Aturannya sederhana, tapi bisa bikin nagih. Dibuat karena penasaran dan iseng.",
    category: "fun",
    status: "Beta",
    icon: "game",
    accent: "peach",
    tags: ["Game", "Memori", "Hiburan", "Iseng"],
    highlights: [
      "Tingkat kesulitan yang bertambah",
      "Tampilan minimalis dan responsif",
      "Bisa dimainkan tanpa akun",
    ],
    year: "2026",
    url: "https://lupa.kaderjenengan.xyz",
  },
  {
    id: "tantangan-excel",
    name: "Tantangan Excel",
    description:
      "Bank soal tantangan Excel bertingkat, dari rumus dasar sampai pivot table. Fokus pada pemecahan masalah nyata di dunia kerja.",
    longDescription:
      "Kumpulan soal latihan Excel bertingkat yang bisa dikerjakan siapa saja. Fokusnya pada pemecahan masalah nyata di dunia kerja, bukan sekadar menghafal rumus. Disertai file latihan dan pembahasan langkah demi langkah.",
    category: "productivity",
    status: "Beta",
    icon: "clipboard",
    accent: "butter",
    tags: ["Excel", "Tantangan", "Latihan", "Belajar"],
    highlights: [
      "Soal bertingkat dengan file latihan",
      "Pembahasan langkah demi langkah",
      "Papan progres dan pencapaian",
    ],
    year: "2026",
    featured: true,
    url: "https://tantangan-excel.kaderjenengan.xyz",
  },
  {
    id: "tantangan-word",
    name: "Tantangan Word",
    description:
      "Tantangan format dokumen Word untuk melatih ketelitian, dari styling sampai mail merge. Segera dikerjakan.",
    longDescription:
      "Lanjutan dari ide tantangan Excel, kali ini untuk Microsoft Word. Isinya studi kasus merapikan dokumen: style, daftar isi otomatis, tabel, sampai mail merge. Rencananya dirilis bertahap dengan pembahasan tiap tantangan.",
    category: "roadmap",
    status: "Planned",
    icon: "file",
    accent: "rose",
    tags: ["Word", "Tantangan", "Rencana"],
    highlights: [
      "Studi kasus dokumen nyata",
      "Kunci dan pembahasan",
      "Tingkat kesulitan bertahap",
    ],
    year: "2026",
  },
];

export const statusStyles: Record<
  Status,
  { className: string; dot: string }
> = {
  Live: {
    className: "border-sage bg-sage/30 text-sage-deep",
    dot: "bg-sage-deep",
  },
  Beta: {
    className: "border-butter bg-butter/30 text-butter-deep",
    dot: "bg-butter-deep",
  },
  Completed: {
    className: "border-sky bg-sky/30 text-sky-deep",
    dot: "bg-sky-deep",
  },
  Planned: {
    className: "border-lilac bg-lilac/30 text-lilac-deep",
    dot: "bg-lilac-deep",
  },
  Progress: {
    className: "border-peach bg-peach/30 text-peach-deep",
    dot: "bg-peach-deep",
  },
};

export const accentStyles: Record<
  Accent,
  { tile: string; text: string; soft: string; dot: string; ring: string }
> = {
  sage: {
    tile: "bg-sage border-sage",
    text: "text-sage-deep",
    soft: "bg-sage/30",
    dot: "bg-sage-deep",
    ring: "ring-sage-deep/35",
  },
  peach: {
    tile: "bg-peach border-peach",
    text: "text-peach-deep",
    soft: "bg-peach/30",
    dot: "bg-peach-deep",
    ring: "ring-peach-deep/35",
  },
  butter: {
    tile: "bg-butter border-butter",
    text: "text-butter-deep",
    soft: "bg-butter/30",
    dot: "bg-butter-deep",
    ring: "ring-butter-deep/35",
  },
  sky: {
    tile: "bg-sky border-sky",
    text: "text-sky-deep",
    soft: "bg-sky/30",
    dot: "bg-sky-deep",
    ring: "ring-sky-deep/35",
  },
  lilac: {
    tile: "bg-lilac border-lilac",
    text: "text-lilac-deep",
    soft: "bg-lilac/30",
    dot: "bg-lilac-deep",
    ring: "ring-lilac-deep/35",
  },
  rose: {
    tile: "bg-rose border-rose",
    text: "text-rose-deep",
    soft: "bg-rose/30",
    dot: "bg-rose-deep",
    ring: "ring-rose-deep/35",
  },
};

export const categoryById = (id: CategoryId): Category =>
  categories.find((category) => category.id === id) ?? categories[0];
