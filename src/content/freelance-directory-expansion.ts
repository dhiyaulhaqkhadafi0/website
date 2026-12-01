import type { FreelancePlatform } from "./freelance-directory";
import candidates from "./freelance-directory-platforms.json";

const board = {
  type: "General Job Board",
  model: "Lowongan & aplikasi",
  workflow: ["Cari peran remote", "Periksa syarat kerja", "Lamar ke perusahaan"],
  opportunityTypes: ["Full-time", "Contract"],
  howItWorks: "Mulai dari pencarian remote, baca persyaratan lokasi, lalu periksa apakah posisi masih terbuka di kanal perusahaan.",
  paymentNote: "Gaji atau honor mengikuti kontrak dengan pemberi kerja. Papan lowongan membantu menemukan posisi.",
  alternatives: ["linkedin-jobs", "dynamite-jobs"],
};

const marketplace = {
  type: "Freelance Platform",
  model: "Proyek & profil freelance",
  workflow: ["Siapkan profil", "Pilih proyek", "Sepakati pembayaran"],
  opportunityTypes: ["Freelance", "Contract"],
  howItWorks: "Tampilkan contoh kerja yang relevan, pilih brief dengan lingkup jelas, dan sepakati deliverable serta pembayarannya.",
  paymentNote: "Bayaran mengikuti kesepakatan proyek. Periksa apakah pembayaran dikelola platform atau ditagihkan langsung ke klien.",
  alternatives: ["upwork", "contra"],
};

const models = {
  board,
  remote: { ...board, type: "Remote Job Board", alternatives: ["himalayas", "we-work-remotely"] },
  marketplace,
  contest: {
    ...marketplace,
    model: "Kontes & proyek",
    workflow: ["Baca brief", "Periksa aturan hadiah", "Kirim karya"],
    howItWorks: "Pilih brief yang sesuai dengan portofoliomu, lalu baca kriteria pemenang dan pengalihan hak karya sebelum mengirim desain.",
    paymentNote: "Bayaran kontes mengikuti aturan hadiah dan pemilihan karya. Untuk proyek langsung, sepakati pembayaran sebelum mulai.",
    alternatives: ["99designs", "contra"],
  },
  network: {
    type: "Talent Network",
    model: "Seleksi & pencocokan",
    workflow: ["Kirim profil", "Ikuti seleksi", "Sepakati kontrak"],
    opportunityTypes: ["Contract", "Freelance"],
    howItWorks: "Ajukan profil dan contoh pekerjaan. Seleksi bisa mencakup asesmen atau wawancara sebelum dicocokkan dengan kebutuhan klien.",
    paymentNote: "Kontrak menentukan tarif, pihak pembayar, dan jadwal pembayaran. Peluang berbayar bergantung pada penerimaan dan kecocokan proyek.",
    alternatives: ["arc", "toptal"],
  },
  task: {
    type: "Task & Research Platform",
    model: "Seleksi & penugasan",
    workflow: ["Pilih peluang", "Penuhi kualifikasi", "Selesaikan penugasan"],
    opportunityTypes: ["Freelance"],
    howItWorks: "Periksa persyaratan bahasa, pengalaman, atau perangkat. Ikuti kualifikasi dan periksa kompensasi sebelum menerima penugasan.",
    paymentNote: "Bayaran mengikuti tarif proyek atau insentif studi dan syarat penyelesaian. Volume tugas dapat berubah.",
    alternatives: ["upwork", "contra"],
  },
  tutor: {
    type: "Teaching Platform",
    model: "Profil & kelas online",
    workflow: ["Ajukan profil pengajar", "Periksa ketentuan kelas", "Mulai mengajar"],
    opportunityTypes: ["Freelance", "Part-time"],
    howItWorks: "Jelaskan materi dan bahasa yang kamu ajarkan di profil, atur jadwal kelas, dan periksa ketentuan menerima murid.",
    paymentNote: "Pendapatan mengikuti sesi atau tarif yang disepakati. Cek potongan, aturan kelas percobaan, pembatalan, dan pencairan.",
    alternatives: ["preply", "italki", "superprof-id"],
  },
};

const alternativesByField: Record<string, string[]> = {
  "AI Training": ["micro1", "outlier", "oneforma"],
  "QA & Testing": ["utest", "test-io", "testlio"],
  "UX Research": ["usertesting", "user-interviews", "respondent"],
  Translation: ["proz", "gengo", "smartcat"],
  Transcription: ["gotranscript", "rev", "oneforma"],
  "Audio & Video": ["soundbetter", "voices", "voice123"],
};

const paymentOverrides: Record<string, string> = {
  "projects-co-id": "Pemilik proyek membayar melalui Projects.co.id. Pencairan mengikuti persetujuan hasil, fee, dan pengaturan rekening.",
  "fastwork-id": "Pembayaran diproses lewat pesanan Fastwork. Cek potongan dan ketentuan pencairan akun freelancer.",
  sribu: "Pembayaran proyek mengikuti alur pesanan dan pencairan Sribu. Cek ketentuan terbaru sebelum menyepakati harga.",
  "hubstaff-talent": "Klien dan freelancer menentukan kontrak serta membayar langsung. Hubstaff Talent berfungsi sebagai direktori.",
  guru: "Guru menyediakan SafePay. Periksa pendanaan sebelum mulai dan konfirmasi jadwal pelepasan dana.",
  proz: "Pengiklan umumnya menyepakati invoice dan membayar penerjemah langsung. Gunakan riwayat klien untuk menilai pengiklan.",
  translatorscafe: "Kontrak dan administrasi pembayaran disepakati langsung dengan pemberi kerja atau agensi.",
  "superprof-id": "Siswa membayar sesuai kesepakatan kelas. Tinjau pilihan pembayaran yang tersedia untuk akun lokal.",
};

export const additionalPlatforms: FreelancePlatform[] = candidates.map(candidate => {
  const { kind, source, caution, ...data } = candidate;
  const model = models[kind as keyof typeof models];
  const related = kind === "tutor" ? model.alternatives : alternativesByField[data.categories[0]] ?? model.alternatives;
  const pricing = data.pricing as FreelancePlatform["pricing"];
  return {
    ...data,
    pricing,
    type: model.type,
    model: model.model,
    workflow: model.workflow as FreelancePlatform["workflow"],
    opportunityMethod: model.workflow.join(" → "),
    opportunityTypes: model.opportunityTypes,
    experienceLevels: [kind === "network" ? "Berpengalaman" : "Beragam"],
    paymentNote: paymentOverrides[data.slug] ?? model.paymentNote,
    pricingNote: pricing === "Gratis"
      ? "Akses untuk melihat peluang atau memulai pendaftaran tersedia tanpa langganan wajib. Periksa biaya transaksi bila ada."
      : "Periksa paket, potongan, serta metode pembayaran yang berlaku untuk akun dan negara sebelum membuat komitmen.",
    longDescription: "",
    howItWorks: model.howItWorks,
    workingNotes: "",
    forWhom: `Pencari peluang di bidang ${data.categories.join(", ")} yang memenuhi persyaratan pada halaman resmi.`,
    pros: [],
    considerations: [caution],
    indonesiaNotes: data.regions.includes("Indonesia")
      ? ["Periksa domisili yang dibutuhkan dan apakah kontrak mengizinkan kerja jarak jauh penuh dari lokasi kamu."]
      : ["Periksa apakah Indonesia termasuk negara yang diterima dan konfirmasi zona waktu serta opsi pencairan sebelum menerima kontrak."],
    startSteps: model.workflow,
    tips: [],
    alternativePlatformSlugs: [...new Set([...related, ...model.alternatives])].filter(slug => slug !== data.slug).slice(0, 2),
    personallyTested: false,
    status: "Belum dicoba",
    lastCheckedAt: "2026-12-01",
    notes: "Kurasi berdasarkan halaman resmi dan ketentuan yang tersedia untuk publik. Kelayakan, ketersediaan kerja, dan pencairan bergantung pada peluang serta negara.",
    sources: [
      { label: "Kanal resmi kandidat", url: data.website },
      ...(source ? [{ label: "Ketentuan resmi platform", url: source }] : []),
    ],
    affiliate: { status: "none", disclosureRequired: false },
  };
});
