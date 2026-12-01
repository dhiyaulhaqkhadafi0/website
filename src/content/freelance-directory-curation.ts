// Editorial priority for visitors in Indonesia. Affiliate availability never changes this order.
export const directoryOrder = `
projects-co-id upwork fastwork-id sribu contra fiverr glints jobstreet himalayas
dynamite-jobs dealls we-work-remotely linkedin-jobs remote-com-jobs micro1 remotive remote-ok preply
indeed-indonesia arc freelancer wellfound working-nomads jobspresso nodesk remote-rocketship jobgether
peopleperhour flexjobs remote-co problogger gotranscript italki superprof-id utest test-io
telus-ai-community rws-trainai welo-data oneforma outlier crowdgen dataforce proz gengo
smartcat codeable turing braintrust andela toptal lemon-io gun-io a-team
yc-work-at-a-startup wordpress-jobs hubstaff-talent guru workana truelancer x-team testlio python-job-board
ruby-on-remote golang-cafe dribbble behance-jobs reedsy freelancewriting-com support-driven 99designs artstation-jobs
designcrowd designhill soundbetter voices voice123 creativepool blend amazingtalker cambly
usertesting respondent user-interviews climatebase idealist efinancialcareers yunojuno the-dots productionhub
mediabistro tech-jobs-for-good robert-half dice built-in lawjobs healthcarejobsite rev prolific dataannotation
`.trim().split(/\s+/);

export const affiliatePrograms: Record<string, { url: string; trigger: string }> = {
  "projects-co-id": {
    url: "https://projects.co.id/public/pages/aturan_affiliate",
    trigger: "Transaksi selesai oleh pengguna yang dirujuk.",
  },
  "remotive": {
    url: "https://remotive.com/affiliate-program",
    trigger: "Pembayaran pertama pelanggan yang dirujuk.",
  },
  "flexjobs": {
    url: "https://www.flexjobs.com/affiliate-program",
    trigger: "Pendaftaran berbayar pencari kerja yang memenuhi ketentuan.",
  },
  "upwork": {
    url: "https://www.upwork.com/affiliates",
    trigger: "Klien baru yang memenuhi ketentuan.",
  },
  "fiverr": {
    url: "https://www.fiverr.com/partnerships/affiliates",
    trigger: "Pembelian pertama pelanggan yang dirujuk.",
  },
  "freelancer": {
    url: "https://www.freelancer.com/page.php?p=info%2Faffiliate_program",
    trigger: "Pengguna baru yang melakukan aktivitas berbayar sesuai ketentuan.",
  },
  "99designs": {
    url: "https://99designs.com/affiliates",
    trigger: "Klien meluncurkan kontes atau proyek yang memenuhi syarat.",
  },
  "designcrowd": {
    url: "https://www.designcrowd.com/affiliate",
    trigger: "Pelanggan rujukan meluncurkan proyek.",
  },
  "designhill": {
    url: "https://www.designhill.com/affiliate-program",
    trigger: "Penjualan yang memenuhi syarat dari pembeli yang dirujuk.",
  },
  "codeable": {
    url: "https://www.codeable.io/affiliate-program/",
    trigger: "Klien rujukan membeli proyek WordPress.",
  },
  "preply": {
    url: "https://lp.preply.com/affiliate/",
    trigger: "Pelajar rujukan membeli pelajaran pertama.",
  },
  "italki": {
    url: "https://ui.awin.com/merchant-profile-terms/32301",
    trigger: "Pembelian oleh pelanggan baru melalui program Awin wilayah yang sesuai.",
  },
  "amazingtalker": {
    url: "https://ca.amazingtalker.com/affiliates",
    trigger: "Pembelian dari siswa yang memenuhi ketentuan program.",
  },
  "cambly": {
    url: "https://www.cambly.com/english/ambassador?lang=en",
    trigger: "Pelanggan baru berlangganan dan memenuhi belanja minimum.",
  },
};
