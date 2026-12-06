import type { IconName } from "../components/Icon";

export type CategoryId = "coding" | "productivity" | "fun" | "roadmap";

export type Status = "Live" | "Beta" | "Completed" | "Planned";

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
    tags: ["JavaScript", "Playground", "Interaktif"],
    highlights: [
      "Editor kode dengan highlight sederhana",
      "Preview hasil real-time",
      "Kumpulan snippet untuk mulai cepat",
    ],
    year: "2025",
  },
  {
    id: "html-css-guide",
    name: "html-css-guide",
    description:
      "Panduan ringkas HTML & CSS untuk pemula. Dijelaskan bertahap dengan contoh kode yang mudah dicoba.",
    longDescription:
      "Kumpulan catatan dan referensi HTML & CSS yang saya rapikan dari proses belajar. Disusun dari konsep paling dasar sampai layout yang sering dipakai, lengkap dengan contoh yang bisa langsung dicoba di browser.",
    category: "coding",
    status: "Beta",
    icon: "book",
    accent: "peach",
    tags: ["HTML", "CSS", "Pemula"],
    highlights: [
      "Materi dasar HTML & CSS yang runtut",
      "Contoh kode siap pakai",
      "Catatan layout flexbox dan grid",
    ],
    year: "2024",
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
    tags: ["Course", "CSS", "Project"],
    highlights: [
      "Alur belajar terstruktur per sesi",
      "Studi kasus landing page",
      "Latihan kecil di setiap materi",
    ],
    year: "2025",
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
    tags: ["Linux", "CLI", "Referensi"],
    highlights: [
      "Perintah dasar sampai lanjutan",
      "Contoh pemakaian nyata",
      "Struktur navigasi yang cepat",
    ],
    year: "2024",
  },
  {
    id: "sql",
    name: "Sql",
    description:
      "Latihan query SQL dari SELECT dasar sampai JOIN, memakai studi kasus data yang dekat sehari-hari.",
    longDescription:
      "Ruang latihan SQL dengan studi kasus yang dibuat senyata mungkin. Mulai dari mengambil data sederhana, memfilter, mengelompokkan, sampai menggabungkan tabel. Cocok untuk menemani belajar analisis data atau persiapan interview.",
    category: "coding",
    status: "Beta",
    icon: "database",
    accent: "sky",
    tags: ["Database", "SQL", "Latihan"],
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
    tags: ["Typing", "WPM", "Latihan"],
    highlights: [
      "Hitungan WPM dan akurasi akurat",
      "Teks bahasa Indonesia pilihan",
      "Riwayat skor terbaik tersimpan",
    ],
    year: "2025",
  },
  {
    id: "word-excel",
    name: "Word-Excel",
    description:
      "Kumpulan tutorial praktis Microsoft Word & Excel untuk kebutuhan kerja dan tugas sehari-hari.",
    longDescription:
      "Catatan tutorial Word dan Excel yang sering saya ajarkan: merapikan dokumen, membuat rumus, sampai menyusun laporan sederhana. Ditulis dengan langkah yang pendek dan jelas agar mudah diikuti.",
    category: "productivity",
    status: "Planned",
    icon: "table",
    accent: "sage",
    tags: ["Office", "Tutorial", "Rumus"],
    highlights: [
      "Langkah tutorial dengan gambar",
      "Rumus Excel siap salin",
      "Tips merapikan dokumen Word",
    ],
    year: "2024",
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
    tags: ["Game", "Seru", "Hiburan"],
    highlights: [
      "Pertanyaan receh yang selalu ganti",
      "Tampilan ringan di ponsel",
      "Bisa dimainkan tanpa akun",
    ],
    year: "2025",
  },
  {
    id: "orkestra",
    name: "Orkestra",
    description:
      "Mainkan alat musik virtual dan susun nada sederhana langsung dari browser. Murni untuk bersenang-senang.",
    longDescription:
      "Orkestra adalah mainan musik di browser. Sentuh atau tekan untuk memainkan nada dari beberapa instrumen, lalu susun ritme kecil milik sendiri. Dibuat untuk memuaskan rasa penasaran sekaligus menghibur.",
    category: "fun",
    status: "Beta",
    icon: "music",
    accent: "lilac",
    tags: ["Musik", "Interaktif", "Kreatif"],
    highlights: [
      "Beberapa instrumen virtual",
      "Papan nada yang responsif",
      "Rekam komposisi kecilmu",
    ],
    year: "2026",
    featured: true,
  },
  {
    id: "tantangan-excel",
    name: "Tantangan Excel",
    description:
      "Bank soal tantangan Excel bertingkat, dari rumus dasar sampai pivot table. Masih dalam tahap perencanaan.",
    longDescription:
      "Rencana project berisi soal latihan Excel bertingkat yang bisa dikerjakan siapa saja. Fokusnya pada pemecahan masalah nyata di dunia kerja, bukan sekadar menghafal rumus. Saat ini saya sedang menyusun kurikulum dan kumpulan datanya.",
    category: "roadmap",
    status: "Planned",
    icon: "clipboard",
    accent: "butter",
    tags: ["Excel", "Tantangan", "Rencana"],
    highlights: [
      "Soal bertingkat dengan file latihan",
      "Pembahasan langkah demi langkah",
      "Papan progres dan pencapaian",
    ],
    year: "2026",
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
    className: "border-[#cfe3cd] bg-[#e6f1e2] text-[#4b7352]",
    dot: "bg-[#6da277]",
  },
  Beta: {
    className: "border-[#efe2b6] bg-[#fbf3d8] text-[#8d7027]",
    dot: "bg-[#d0a83f]",
  },
  Completed: {
    className: "border-[#cfdfec] bg-[#e6f0f8] text-[#426f93]",
    dot: "bg-[#6f9ebe]",
  },
  Planned: {
    className: "border-[#ddd5ef] bg-[#f0ecfa] text-[#6d5e9c]",
    dot: "bg-[#9b8ac4]",
  },
};

export const accentStyles: Record<
  Accent,
  { tile: string; text: string; soft: string; dot: string; ring: string }
> = {
  sage: {
    tile: "bg-[#e6f0e2] border-[#d4e5cf]",
    text: "text-[#54755a]",
    soft: "bg-[#eef5eb]",
    dot: "bg-[#8aae8c]",
    ring: "ring-[#8aae8c]/35",
  },
  peach: {
    tile: "bg-[#fbe9dd] border-[#f4dccc]",
    text: "text-[#a36844]",
    soft: "bg-[#fdf2ea]",
    dot: "bg-[#dda77f]",
    ring: "ring-[#dda77f]/35",
  },
  butter: {
    tile: "bg-[#fbf2d6] border-[#f2e6bd]",
    text: "text-[#8e7429]",
    soft: "bg-[#fdf8e7]",
    dot: "bg-[#d9bb63]",
    ring: "ring-[#d9bb63]/35",
  },
  sky: {
    tile: "bg-[#e4eef7] border-[#d3e3f0]",
    text: "text-[#456f91]",
    soft: "bg-[#eff5fa]",
    dot: "bg-[#8bb4d2]",
    ring: "ring-[#8bb4d2]/35",
  },
  lilac: {
    tile: "bg-[#eae5f6] border-[#ddd5ee]",
    text: "text-[#6a5b96]",
    soft: "bg-[#f4f0fb]",
    dot: "bg-[#a596cb]",
    ring: "ring-[#a596cb]/35",
  },
  rose: {
    tile: "bg-[#f9e4e5] border-[#f2d5d8]",
    text: "text-[#a05d66]",
    soft: "bg-[#fcf0f0]",
    dot: "bg-[#d59aa1]",
    ring: "ring-[#d59aa1]/35",
  },
};

export const categoryById = (id: CategoryId): Category =>
  categories.find((category) => category.id === id) ?? categories[0];
