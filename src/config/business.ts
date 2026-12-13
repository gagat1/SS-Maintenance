export const BUSINESS_CONFIG = {
  brandName: 'SS MAINTENANCE',
  tagline: 'Jaga Performa. Maksimalkan Kualitas.',
  descriptor: 'Layanan Perawatan dan Perbaikan Mesin Espresso.',
  location: 'Wonosobo, Jawa Tengah, Indonesia',
  instagramHandle: '@ssmaintenance',
  instagramUrl: 'https://instagram.com/ssmaintenance',
  whatsappNumberRaw: '6281214739475',
  whatsappDisplay: '+62 812-1473-9475',
  whatsappFooterDisplay: '+62 812-1473-9475',
  defaultWhatsappMessage:
    'Halo SS Maintenance, saya ingin berkonsultasi mengenai perawatan atau perbaikan mesin espresso.',
} as const;

export function buildWhatsAppUrl(message: string = BUSINESS_CONFIG.defaultWhatsappMessage): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumberRaw}?text=${encodeURIComponent(message)}`;
}

export const BRAND_LOGO = '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.56.59__1__4c4e2483.jpeg';
export const HERO_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.56.56_e58e07d4.jpeg';
export const ABOUT_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.56.57__1__2a76d328.jpeg';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  serviceOptionValue: string;
  description: string;
  scope: string[];
  iconName: 'wrench' | 'gauge' | 'cpu' | 'layers' | 'droplets' | 'compass';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'preventive-maintenance',
    number: '01',
    title: 'Perawatan Berkala (Preventive Maintenance)',
    serviceOptionValue: 'Perawatan Berkala',
    description:
      'Perawatan rutin untuk menjaga kebersihan, kestabilan, dan performa mesin espresso agar tetap bekerja secara optimal.',
    scope: [
      'Pembersihan grouphead, gasket, dan shower screen',
      'Pemeriksaan tekanan dan suhu seduhan',
      'Pengecekan kerak air dan aliran seduhan',
    ],
    iconName: 'wrench',
  },
  {
    id: 'corrective-maintenance',
    number: '02',
    title: 'Perbaikan Kerusakan (Corrective Maintenance)',
    serviceOptionValue: 'Perbaikan Kerusakan',
    description:
      'Penanganan berbagai kerusakan pada sistem mekanis, hidrolik, pemanas, dan kelistrikan mesin espresso.',
    scope: [
      'Penanganan gangguan elemen pemanas',
      'Perbaikan katup, seal, dan kebocoran',
      'Isolasi kerusakan dan pemulihan fungsi',
    ],
    iconName: 'gauge',
  },
  {
    id: 'electrical-pcb-repair',
    number: '03',
    title: 'Perbaikan Elektrikal & PCB',
    serviceOptionValue: 'Perbaikan Elektrikal dan PCB',
    description:
      'Pemeriksaan dan penanganan masalah pada rangkaian elektronik, control board, sensor, relay, SSR, dan komponen kelistrikan lainnya.',
    scope: [
      'Pemeriksaan jalur dan modul PCB',
      'Pengujian relay, kontaktor, dan SSR',
      'Pengecekan sensor suhu dan kabel harness',
    ],
    iconName: 'cpu',
  },
  {
    id: 'overhaul-restoration',
    number: '04',
    title: 'Perbaikan Menyeluruh (Overhaul)',
    serviceOptionValue: 'Overhaul',
    description:
      'Pembongkaran sesuai kebutuhan, pembersihan, pemeriksaan komponen, serta pemulihan kondisi mesin.',
    scope: [
      'Descaling boiler dan jalur pipa tembaga',
      'Pembersihan menyeluruh komponen internal',
      'Evaluasi komponen aus dan perakitan ulang',
    ],
    iconName: 'layers',
  },
  {
    id: 'hydraulic-system-service',
    number: '05',
    title: 'Perawatan Sistem Hidrolik',
    serviceOptionValue: 'Troubleshooting dan Diagnosis',
    description:
      'Pemeriksaan dan penanganan masalah pada pompa, valve, tekanan, aliran air, serta komponen sistem hidrolik.',
    scope: [
      'Pemeriksaan dan kalibrasi rotary pump',
      'Penanganan solenoid valve dan OPV',
      'Pengecekan flowmeter dan jalur distribusi air',
    ],
    iconName: 'droplets',
  },
  {
    id: 'installation-consultation',
    number: '06',
    title: 'Instalasi & Konsultasi Teknis',
    serviceOptionValue: 'Instalasi dan Konsultasi',
    description:
      'Pemasangan mesin, pemeriksaan kebutuhan kelistrikan, pengaturan awal, serta konsultasi teknis sesuai kebutuhan pelanggan.',
    scope: [
      'Pengecekan daya listrik dan grounding',
      'Penataan jalur air masuk, filter, dan drainase',
      'Pengaturan awal dan uji fungsi operasional',
    ],
    iconName: 'compass',
  },
];

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export const ABOUT_PRINCIPLES: PrincipleItem[] = [
  {
    number: '01',
    title: 'Diagnosis yang Akurat',
    description: 'Mengidentifikasi sumber permasalahan melalui pemeriksaan sistematis.',
  },
  {
    number: '02',
    title: 'Transparansi Pekerjaan',
    description:
      'Memberikan informasi mengenai kondisi mesin, rekomendasi perbaikan, dan estimasi biaya.',
  },
  {
    number: '03',
    title: 'Perawatan Preventif',
    description: 'Membantu mencegah kerusakan melalui perawatan dan pemeriksaan berkala.',
  },
  {
    number: '04',
    title: 'Fokus pada Performa',
    description: 'Mengutamakan fungsi, keandalan, dan kestabilan mesin.',
  },
];

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
}

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Pendekatan Teknis',
    description: 'Pemeriksaan dilakukan secara sistematis untuk mengidentifikasi sumber permasalahan.',
  },
  {
    number: '02',
    title: 'Proses Transparan',
    description:
      'Pelanggan mendapatkan informasi mengenai kondisi mesin dan rekomendasi tindakan perbaikan.',
  },
  {
    number: '03',
    title: 'Teliti dan Terukur',
    description: 'Memperhatikan setiap komponen mekanis, hidrolik, dan elektrikal.',
  },
  {
    number: '04',
    title: 'Solusi yang Tepat',
    description: 'Mengutamakan tindakan perbaikan sesuai kondisi dan kebutuhan mesin.',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const WORK_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Pengajuan Servis',
    description: 'Pelanggan mengirimkan informasi mesin dan menjelaskan keluhan yang dialami.',
  },
  {
    number: '02',
    title: 'Pemeriksaan dan Diagnosis',
    description: 'Melakukan pemeriksaan untuk menemukan sumber permasalahan.',
  },
  {
    number: '03',
    title: 'Laporan Teknis',
    description: 'Menyampaikan hasil pemeriksaan dan rekomendasi tindakan perbaikan.',
  },
  {
    number: '04',
    title: 'Estimasi Biaya',
    description:
      'Memberikan perkiraan biaya pekerjaan dan kebutuhan komponen untuk mendapatkan persetujuan pelanggan.',
  },
  {
    number: '05',
    title: 'Perbaikan dan Perawatan',
    description: 'Melaksanakan pekerjaan sesuai ruang lingkup yang telah disepakati.',
  },
  {
    number: '06',
    title: 'Pengujian dan Quality Control',
    description: 'Melakukan pengujian fungsi mesin setelah pekerjaan selesai.',
  },
  {
    number: '07',
    title: 'Penyerahan Mesin',
    description: 'Menyerahkan mesin dan memberikan informasi mengenai hasil pekerjaan.',
  },
];

export type PortfolioCategory =
  | 'ALL'
  | 'PERAWATAN MENYELURUH MESIN'
  | 'PERBAIKAN SISTEM HIDROLIK'
  | 'TROUBLESHOOTING KELISTRIKAN'
  | 'DIAGNOSIS DAN PERBAIKAN PCB'
  | 'PREVENTIVE MAINTENANCE'
  | 'INSTALASI DAN PENGATURAN MESIN';

export const PORTFOLIO_CATEGORIES: { id: PortfolioCategory; label: string }[] = [
  { id: 'ALL', label: 'Semua Kategori' },
  { id: 'PERAWATAN MENYELURUH MESIN', label: 'Perawatan Menyeluruh Mesin' },
  { id: 'PERBAIKAN SISTEM HIDROLIK', label: 'Perbaikan Sistem Hidrolik' },
  { id: 'TROUBLESHOOTING KELISTRIKAN', label: 'Troubleshooting Kelistrikan' },
  { id: 'DIAGNOSIS DAN PERBAIKAN PCB', label: 'Diagnosis dan Perbaikan PCB' },
  { id: 'PREVENTIVE MAINTENANCE', label: 'Preventive Maintenance' },
  { id: 'INSTALASI DAN PENGATURAN MESIN', label: 'Instalasi dan Pengaturan Mesin' },
];

export interface PortfolioEntry {
  id: string;
  code: string;
  category: Exclude<PortfolioCategory, 'ALL'>;
  machineModel: string;
  imageUrl: string;
  imagePositionClass?: string;
  initialComplaint: string;
  inspectionResult: string;
  rootCause: string;
  repairAction: string;
  finalResult: string;
}

export const PORTFOLIO_ENTRIES: PortfolioEntry[] = [
  {
    id: 'ref-overhaul',
    code: 'DOK-01',
    category: 'PERAWATAN MENYELURUH MESIN',
    machineModel: 'Mesin Espresso Komersial 2-Group Heat-Exchanger',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.56.58__1__b188768b.jpeg',
    imagePositionClass: 'object-[50%_58%]',
    initialComplaint:
      'Aliran air seduhan melambat dan pemulihan suhu boiler terasa lambat saat jam ramai.',
    inspectionResult:
      'Ditemukan endapan kerak mineral di dalam boiler, saluran heat-exchanger, serta karet grouphead yang sudah mengeras.',
    rootCause:
      'Penumpukan kerak air akibat jeda perawatan menyeluruh yang terlalu lama dan keausan seal grup.',
    repairAction:
      'Pembongkaran boiler dan manifold sesuai kebutuhan, pembersihan kerak terukur, penggantian seal grup, shower screen, dan pemeriksaan safety valve.',
    finalResult:
      'Aliran seduhan kembali seimbang di setiap grup, suhu kerja stabil, dan tidak ditemukan kebocoran saat uji tekan.',
  },
  {
    id: 'ref-hydraulic',
    code: 'DOK-02',
    category: 'PERBAIKAN SISTEM HIDROLIK',
    machineModel: 'Mesin Espresso Komersial Pompa Rotary',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.56.58__3__bff89532.jpeg',
    imagePositionClass: 'object-center',
    initialComplaint:
      'Tekanan ekstraksi tidak stabil (sering turun di bawah 6 bar) disertai suara pompa yang bergetar tidak normal.',
    inspectionResult:
      'Tekanan pompa gagal bertahan saat beban ekstraksi dan katup ekspansi (OPV) mengalami kemacetan mekanis.',
    rootCause:
      'Keausan pada kepala rotary vane pump serta penumpukan kotoran di dudukan pegas OPV.',
    repairAction:
      'Penggantian unit kepala pompa rotary, pembersihan dan penyetelan ulang OPV, pengecekan selang fleksibel, serta pembersihan solenoid valve 3-arah.',
    finalResult:
      'Tekanan seduhan stabil di angka 9 bar selama pengujian ekstraksi simultan dan aliran pembuangan solenoid kembali normal.',
  },
  {
    id: 'ref-pcb',
    code: 'DOK-03',
    category: 'DIAGNOSIS DAN PERBAIKAN PCB',
    machineModel: 'Sistem Kontrol Dual-Boiler PID & Control Board',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.56.57__2__95e75582.jpeg',
    imagePositionClass: 'object-top',
    initialComplaint:
      'Pemanas boiler uap mati mendadak dan tombol volumetrik pada panel depan terkadang tidak merespons setelah mesin panas.',
    inspectionResult:
      'Pengujian di meja kerja menunjukkan switching output pada komponen SSR tidak konsisten dan terdapat titik solder PCB yang melemah akibat panas.',
    rootCause:
      'Penurunan fungsi modul Solid-State Relay (SSR) dan retakan halus pada jalur solder board kontrol.',
    repairAction:
      'Penggantian komponen SSR yang bermasalah, perbaikan titik solder control board, serta pengujian sensor suhu NTC dan tegangan suplai.',
    finalResult:
      'Kontrol suhu PID kembali stabil dan seluruh tombol volumetrik merespons perintah dengan normal.',
  },
  {
    id: 'ref-preventive',
    code: 'DOK-04',
    category: 'PREVENTIVE MAINTENANCE',
    machineModel: 'Mesin Espresso Komersial 2-Group Coffee Shop',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.56.58__2__642e4ffe.jpeg',
    initialComplaint:
      'Jadwal perawatan berkala untuk menjaga kebersihan grup, kestabilan tekanan seduh, dan pemeriksaan komponen aus.',
    inspectionResult:
      'Karet grup mulai kehilangan elastisitas, lubang steam tip sebagian tersumbat kerak susu, dan tekanan pompa sedikit bergeser.',
    rootCause:
      'Pemakaian harian normal yang membutuhkan penggantian komponen habis pakai serta kalibrasi berkala.',
    repairAction:
      'Penggantian gasket grouphead dan shower screen, pembersihan saluran steam wand, pelumasan mekanisme tuas, dan kalibrasi tekanan pompa.',
    finalResult:
      'Mesin kembali bekerja dalam kondisi bersih, tekanan akurat, dan siap menunjang operasional harian kedai kopi.',
  },
  {
    id: 'ref-electrical',
    code: 'DOK-05',
    category: 'TROUBLESHOOTING KELISTRIKAN',
    machineModel: 'Rangkaian Pemanas & Kontaktor Mesin Komersial',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.56.56__1__046511b4.jpeg',
    initialComplaint:
      'MCB utama langsung turun setiap kali elemen pemanas aktif saat proses pemanasan awal.',
    inspectionResult:
      'Pengujian tahanan isolasi mendeteksi kebocoran arus ke ground pada elemen pemanas dan terminal kontaktor yang gosong.',
    rootCause:
      'Kerusakan isolasi internal pada salah satu koil elemen pemanas dan koneksi kabel terminal yang longgar.',
    repairAction:
      'Penggantian elemen pemanas beserta paking baru, pembaruan skun kabel tahan panas, dan penggantian kontaktor yang aus.',
    finalResult:
      'Kebocoran arus ke ground hilang dan beban ampere pada setiap jalur pemanas kembali normal.',
  },
  {
    id: 'ref-installation',
    code: 'DOK-06',
    category: 'INSTALASI DAN PENGATURAN MESIN',
    machineModel: 'Instalasi Bar Espresso & Jalur Filtrasi Air',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.56.58_e250c1f7.jpeg',
    imagePositionClass: 'object-[50%_74%]',
    initialComplaint:
      'Kebutuhan pemasangan mesin baru di area bar termasuk kesiapan daya listrik, jalur filtrasi air, dan kalibrasi awal.',
    inspectionResult:
      'Pemeriksaan lokasi memastikan kestabilan tegangan, ketersediaan MCB khusus, kemiringan saluran pembuangan, dan kualitas air baku.',
    rootCause:
      'Persiapan instalasi membutuhkan penyesuaian jalur air bertekanan dan proteksi kelistrikan sebelum mesin dioperasikan.',
    repairAction:
      'Pemasangan jalur air melalui sistem filtrasi dan katup pengaman, penataan kabel daya, perataan posisi mesin, dan pengaturan awal tekanan.',
    finalResult:
      'Mesin terpasang rapi, aman secara kelistrikan maupun hidrolik, dan siap digunakan untuk produksi kopi.',
  },
];

export interface MaintenancePlan {
  id: string;
  tier: string;
  subtitle: string;
  code: string;
  summary: string;
  features: string[];
  highlighted?: boolean;
}

export const MAINTENANCE_PLANS: MaintenancePlan[] = [
  {
    id: 'basic-care',
    code: 'PAKET 01',
    tier: 'PAKET BASIC CARE',
    subtitle: 'PERAWATAN DASAR',
    summary: 'Pemeriksaan dan pembersihan dasar untuk menjaga fungsi operasional harian mesin.',
    features: [
      'Pemeriksaan kondisi umum mesin.',
      'Pembersihan dasar.',
      'Pemeriksaan kebocoran.',
      'Pemeriksaan fungsi operasional dasar.',
    ],
  },
  {
    id: 'regular-care',
    code: 'PAKET 02',
    tier: 'PAKET REGULAR CARE',
    subtitle: 'PERAWATAN BERKALA',
    summary: 'Pemeriksaan berkala lintas sistem hidrolik, pemanas, dan kelistrikan mesin.',
    highlighted: true,
    features: [
      'Seluruh layanan Basic Care.',
      'Pemeriksaan sistem hidrolik.',
      'Pemeriksaan sistem pemanas.',
      'Pemeriksaan sistem kelistrikan.',
      'Rekomendasi perawatan lanjutan.',
    ],
  },
  {
    id: 'full-maintenance',
    code: 'PAKET 03',
    tier: 'PAKET FULL MAINTENANCE',
    subtitle: 'PERAWATAN MENYELURUH',
    summary: 'Pemeriksaan mendalam, pembongkaran sesuai kebutuhan, hingga pengujian performa akhir.',
    features: [
      'Pemeriksaan menyeluruh.',
      'Pembongkaran jika diperlukan.',
      'Pembersihan dan pemeriksaan komponen.',
      'Pemeriksaan sistem mekanis dan elektrikal.',
      'Rekomendasi perbaikan.',
      'Pengujian performa akhir.',
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-brands',
    question: 'Merek mesin espresso apa saja yang dapat ditangani?',
    answer:
      'Kami menangani berbagai merek mesin espresso komersial. Ketersediaan layanan disesuaikan dengan jenis, model, dan kebutuhan teknis mesin.',
  },
  {
    id: 'faq-onsite',
    question: 'Apakah tersedia layanan servis di lokasi pelanggan?',
    answer:
      'Layanan kunjungan dapat dikonsultasikan berdasarkan lokasi dan jenis pekerjaan yang dibutuhkan.',
  },
  {
    id: 'faq-estimate',
    question: 'Bagaimana cara mengetahui estimasi biaya perbaikan?',
    answer:
      'Pelanggan dapat mengirimkan informasi mesin dan keluhan terlebih dahulu. Estimasi biaya diberikan berdasarkan hasil pemeriksaan dan kebutuhan tindakan perbaikan.',
  },
  {
    id: 'faq-regular',
    question: 'Apakah tersedia layanan perawatan berkala?',
    answer:
      'Ya. Kami menyediakan layanan Preventive Maintenance yang dapat disesuaikan dengan intensitas penggunaan dan kebutuhan operasional mesin.',
  },
  {
    id: 'faq-pcb',
    question: 'Apakah bisa melakukan perbaikan PCB mesin espresso?',
    answer:
      'Kami menyediakan pemeriksaan dan Troubleshooting sistem elektronik, termasuk Control Board dan komponen kelistrikan terkait, sesuai jenis dan kondisi mesin.',
  },
  {
    id: 'faq-request',
    question: 'Bagaimana cara mengajukan servis?',
    answer:
      'Anda dapat menghubungi kami langsung melalui WhatsApp pada bagian Kontak dengan menyertakan informasi mesin dan keluhan yang dialami.',
  },
];
