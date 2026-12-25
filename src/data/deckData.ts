import type { AssetKey } from '../assets'

export type TransitionKind = 'fade' | 'push' | 'zoom' | 'cube' | 'wipe'

export interface SlideMeta {
  number: number
  id: string
  chapter: string
  title: string
  steps: number
  transition: TransitionKind
  notes: string[]
}

export const COVER_DATA = {
  university: 'Program Studi Informatika · UPN “Veteran” Jawa Timur',
  place: 'Surabaya · 2026',
  intro: 'Penerapan Transfer Learning Xception dan Particle Swarm Optimization untuk',
  titleMain: 'Klasifikasi Lesi Kulit',
  end: 'Menggunakan Subspace KNN-Ensemble serta Visualisasi Grad-CAM',
  image: 'lesi' as AssetKey,
  logo: 'logo' as AssetKey,
} as const

export const TEAM_DATA = {
  advisor: 'Dosen Pembimbing: Yisti Vita Via, S.ST., M.Kom.',
  members: [
    { photo: 'eagan' as AssetKey, name: 'EAGAN RAINMAHASIN ALMA’QUSHAI', short: 'EAGAN', npm: '24081010139', lime: true },
    { photo: 'daffa' as AssetKey, name: 'M DAFFA ARRAFI', short: 'M DAFFA', npm: '24081010035', lime: false },
    { photo: 'farid' as AssetKey, name: 'AKHMAD BURHAN MUNFARIDDIN', short: 'AKHMAD', npm: '24081010146', lime: true },
    { photo: 'najwan' as AssetKey, name: 'DAFFA NAJWAN FADHILLAH', short: 'DAFFA N.', npm: '24081010172', lime: false },
    { photo: 'dicky' as AssetKey, name: 'MOCH. DICKY FERDYANSYAH', short: 'DICKY', npm: '24081010121', lime: true },
  ],
} as const

export const CONTENTS_DATA = {
  stages: [
    { num: '01', title: 'Latar Belakang', desc: 'Masalah manual, rumusan, dan celah riset', pages: 'Halaman 4–7' },
    { num: '02', title: 'Data & Metode', desc: 'Pipeline, dataset, Xception, dan PSO', pages: 'Halaman 8–14' },
    { num: '03', title: 'Hasil Pengujian', desc: 'Ensemble, validasi silang, ISIC, dan HAM10000', pages: 'Halaman 15–19' },
    { num: '04', title: 'Evaluasi & Kesimpulan', desc: 'Grad-CAM, perbandingan, keterbatasan, dan simpulan', pages: 'Halaman 20–25' },
  ],
} as const

export const MANUAL_DATA = {
  stat: '±9 Juta',
  statDesc: 'kematian akibat seluruh jenis kanker per tahun termasuk kanker kulit (IARC, 2018)',
  barriers: [
    { title: 'Subjektif', detail: 'Penilaian visual antar tenaga medis dapat berbeda.' },
    { title: 'Lama', detail: 'Pemeriksaan manual membutuhkan waktu observasi lebih panjang.' },
    { title: 'Butuh Ahli', detail: 'Memerlukan keahlian khusus dermatologi untuk akurasi tinggi.' },
  ],
  takeaway: 'AI berbasis citra membantu dermatolog sebagai alat bantu keputusan.',
} as const

export const QUESTIONS_DATA = {
  pairs: [
    {
      question: 'Bagaimana membedakan lesi jinak dan ganas?',
      goal: 'Integrasikan Xception, PSO, dan Subspace KNN-Ensemble',
    },
    {
      question: 'Area mana yang paling memengaruhi skor CNN?',
      goal: 'Visualisasikan aktivasi model menggunakan Grad-CAM',
    },
  ],
} as const

export const GAP_DATA = {
  columns: ['Seleksi Fitur', 'Grad-CAM / XAI', 'Holdout Lintas Data'] as const,
  studies: [
    { name: 'Shah et al. (2024)', flags: [true, true, true] as const, isOurs: false },
    { name: 'Akilandasowmya et al.', flags: [true, false, false] as const, isOurs: false },
    { name: 'Al-Rasheed et al.', flags: [false, false, false] as const, isOurs: false },
    { name: 'Raju et al. / Ali et al.', flags: [false, false, false] as const, isOurs: false },
    { name: 'Ahmad et al. / Saha et al.', flags: [false, false, false] as const, isOurs: false },
    { name: 'Penelitian Ini', flags: [true, true, true] as const, isOurs: true },
  ],
} as const

export const PIPELINE_DATA = {
  sources: {
    isic: { name: 'ISIC 2018', role: 'Latih & Uji' },
    ham: { name: 'HAM10000', role: 'Hanya Uji' },
  },
  stages: [
    { id: 1, name: 'Augmentasi', metric: '', unit: '' },
    { id: 2, name: 'Xception', metric: '1.024', unit: 'fitur' },
    { id: 3, name: 'PSO', metric: '497', unit: 'fitur' },
    { id: 4, name: 'SK-Ensemble', metric: 'Jinak / Ganas', unit: '' },
  ],
  gradcam: {
    label: 'Grad-CAM',
    detail: 'Peta aktivasi',
    leftInput: 'Skor CNN',
    rightInput: 'Kelas target',
  },
} as const

export const DATASETS_DATA = {
  isic: { total: 3297, benign: 1800, malignant: 1497 },
  ham: {
    total: 10015,
    benign: 8061,
    malignant: 1954,
    classes: [
      { code: 'nv', count: 6705, malignant: false },
      { code: 'mel', count: 1113, malignant: true },
      { code: 'bkl', count: 1099, malignant: false },
      { code: 'bcc', count: 514, malignant: true },
      { code: 'akiec', count: 327, malignant: true },
      { code: 'vasc', count: 142, malignant: false },
      { code: 'df', count: 115, malignant: false },
    ] as const,
  },
} as const

export const SPLIT_DATA = {
  total: 3297,
  branches: [
    { name: 'Data Latih', orig: 1845, augmented: 7380, factor: 4 },
    { name: 'Validasi PSO', orig: 396, augmented: 1584, factor: 4 },
    { name: 'Validasi SK', orig: 396, augmented: 396, factor: 1 },
    { name: 'Data Uji ISIC', orig: 660, augmented: 660, factor: 1 },
  ] as const,
} as const

export const XCEPTION_DATA = {
  flow: [
    { name: 'Entry Flow', detail: 'Resolusi turun' },
    { name: 'Middle Flow', detail: '8 blok berulang' },
    { name: 'Exit Flow', detail: 'Fitur tingkat tinggi' },
    { name: 'Global Pooling', detail: '2.048 nilai' },
    { name: 'Dense', detail: '1.024 fitur' },
  ] as const,
  stats: [
    { value: '36', label: 'lapisan konvolusi' },
    { value: '2.100.226', label: 'parameter dilatih' },
    { value: '0,5', label: 'dropout' },
  ] as const,
} as const

export const TRAINING_DATA = {
  trainAcc: [78.47, 88.4] as const,
  valAcc: [84.09, 85.23] as const,
  trainLoss: [0.4498, 0.2645] as const,
  valLoss: [0.3531, 0.3107] as const,
} as const

export const PSO_DATA = {
  particles: 30,
  iterations: 100,
  k: 5,
  initial: 0.8636,
  final: 0.8725,
  featuresInitial: 1024,
  featuresSelected: 497,
  reductionPct: 51.46,
  stepSeries: [
    [0, 0.8636],
    [2, 0.8636],
    [2, 0.8643],
    [3, 0.8643],
    [3, 0.8681],
    [28, 0.8681],
    [28, 0.8687],
    [39, 0.8687],
    [39, 0.8693],
    [74, 0.8693],
    [74, 0.8718],
    [86, 0.8718],
    [86, 0.8725],
    [100, 0.8725],
  ] as readonly (readonly [number, number])[],
  checkpoints: [
    { iter: 10, val: 0.8681 },
    { iter: 30, val: 0.8687 },
    { iter: 50, val: 0.8693 },
    { iter: 80, val: 0.8718 },
    { iter: 100, val: 0.8725 },
  ] as const,
  caveat: 'Penurunan dipicu inisialisasi acak; manfaat PSO pada akurasi akhir belum terbukti.',
  flowchart: [
    { id: 1, title: 'Inisialisasi', sub: '30 partikel acak' },
    { id: 2, title: 'Pilih Fitur', sub: 'Latih KNN' },
    { id: 3, title: 'Hitung Fitness', sub: 'Akurasi validasi' },
    { id: 4, title: 'Perbarui Best', sub: 'pbest & gbest' },
    { id: 5, title: '100 Iterasi?', sub: '' },
    { id: 6, title: 'Update Kecepatan', sub: 'Inersia & velocity' },
    { id: 7, title: 'Binerisasi', sub: 'Sigmoid posisi' },
  ] as const,
} as const

export const PSO_MANUAL_DATA = {
  bits: ['F1', 'F2', 'F3', 'F4', 'F5'] as const,
  initialX2: [0, 1, 1, 0, 1] as const,
  gbest: [1, 0, 1, 1, 0] as const,
  velocity: [0.6224, -0.4336, -0.0944, 1.2832, -1.472] as const,
  sigmoid: [0.6508, 0.3933, 0.4764, 0.783, 0.1866] as const,
  randVals: [0.55, 0.6, 0.3, 0.7, 0.4] as const,
  nextX2: [1, 0, 1, 1, 0] as const,
} as const

export const IMPLEMENTATION_DATA = {
  environment: [
    { title: 'Kaggle Notebook', detail: 'GPU NVIDIA Tesla T4' },
    { title: 'Python 3.13.16', detail: 'TensorFlow/Keras · scikit-learn' },
    { title: 'Seed 42', detail: 'Satu kali percobaan acak terkontrol' },
  ] as const,
  config: [
    { label: 'Ukuran Input', value: '224×224 → 299×299 px', accent: false },
    { label: 'Pelatihan CNN', value: 'Adam · lr 0,0001 · batch 16 · 5 epoch', accent: false },
    { label: 'Waktu Latih CNN', value: '± 5,3 menit', accent: true },
    { label: 'Konfigurasi PSO', value: '30 partikel · 100 iterasi · w 0,95 → 0,35', accent: false },
  ] as const,
} as const

export const ENSEMBLE_DATA = {
  learners: 21,
  featuresPerLearner: 50,
  k: 3,
  gridCombos: 48,
  chosenF1: 85.63,
  baseF1: 82.66,
  gainF1: 2.97,
} as const

export const CROSSVAL_DATA = {
  mean: 88.52,
  folds: [90.38, 86.65, 87.8, 89.63, 88.14] as const,
  caveat: 'Cenderung optimistis karena CNN dan PSO memakai citra dari lipatan yang sama.',
} as const

export const ISIC_DATA = {
  total: 660,
  correct: 571,
  wrong: 89,
  accuracy: 86.52,
  metrics: [
    { label: 'Presisi', value: 85.52 },
    { label: 'Recall', value: 84.67 },
    { label: 'Spesifisitas', value: 88.06 },
    { label: 'F1-Score', value: 85.09 },
  ] as const,
  matrix: [
    { code: 'TN', count: 317, cls: 'Jinak', caption: 'Benar', isError: false, isLime: false },
    { code: 'TP', count: 254, cls: 'Ganas', caption: 'Benar', isError: false, isLime: true },
    { code: 'FP', count: 43, cls: 'Jinak', caption: 'Dikira ganas', isError: true, isLime: false },
    { code: 'FN', count: 46, cls: 'Ganas', caption: 'Terlewat', isError: true, isLime: true },
  ] as const,
  fnWarning: '46 lesi ganas terlewat',
} as const

export const GENERALIZATION_DATA = {
  metrics: [
    { label: 'Akurasi', isic: 86.52, ham: 78.23 },
    { label: 'Presisi', isic: 85.52, ham: 46.58 },
    { label: 'Recall', isic: 84.67, ham: 78.86 },
    { label: 'Spesifisitas', isic: 88.06, ham: 78.08 },
    { label: 'F1-Score', isic: 85.09, ham: 58.57 },
  ] as const,
  precisionDrop: 38.94,
  missedHam: 413,
} as const

export const GRADCAM_DATA = {
  examples: [
    { cls: 'Jinak', note: 'Aktivasi di kulit sekitar lesi', orig: 'cama' as AssetKey, heat: 'camb' as AssetKey, onLesion: false },
    { cls: 'Jinak', note: 'Cincin aktivasi di tepi lesi', orig: 'camc' as AssetKey, heat: 'camd' as AssetKey, onLesion: false },
    { cls: 'Ganas', note: 'Aktivasi tersebar di sudut citra', orig: 'came' as AssetKey, heat: 'camf' as AssetKey, onLesion: false },
    { cls: 'Ganas', note: 'Aktivasi tepat pada area lesi', orig: 'camg' as AssetKey, heat: 'camh' as AssetKey, onLesion: true },
  ] as const,
} as const

export const COMPARISON_DATA = {
  rows: [
    { label: 'Akurasi ISIC', shah: 98.5 as number | null, ours: 86.52 },
    { label: 'Akurasi HAM', shah: 86.1 as number | null, ours: 78.23 },
    { label: 'Sensitivitas HAM', shah: 91.42 as number | null, ours: 78.86 },
    { label: 'Spesifisitas HAM', shah: 64.31 as number | null, ours: 78.08 },
    { label: 'Presisi HAM', shah: null as number | null, ours: 46.58 },
  ],
  note: 'Protokol evaluasi dan pembagian data berbeda; perbandingan tidak setara langsung.',
} as const

export const LIMITS_DATA = {
  groups: [
    { title: 'Eksperimen', items: ['Satu percobaan dengan seed 42', 'Tanpa uji signifikansi statistik'] },
    { title: 'Model', items: ['Tanpa ablasi pembanding tiap komponen', 'Backbone beku, hanya 5 epoch'] },
    { title: 'Validasi', items: ['Validasi SK dipakai memilih parameter', 'CNN dan PSO tidak diulang tiap lipatan'] },
    { title: 'Data & XAI', items: ['Overlap ISIC dan HAM belum diperiksa', 'Grad-CAM hanya dikaji pada 8 citra'] },
  ] as const,
} as const

export const CONCLUSION_DATA = {
  answers: [
    {
      label: 'Klasifikasi',
      text: 'Integrasi Xception, PSO, dan SK-Ensemble mencapai akurasi 86,52% di ISIC dan 78,23% di HAM10000.',
    },
    {
      label: 'Interpretabilitas',
      text: 'Grad-CAM memperlihatkan aktivasi CNN yang masih sering jatuh di luar area lesi.',
    },
  ] as const,
  position:
    'Tepat sebagai alat bantu dokter, belum memadai untuk skrining mandiri (15,33% ganas terlewat di ISIC dan 21,14% di HAM10000).',
} as const

export const ALL_SLIDES_META: SlideMeta[] = [
  {
    number: 1,
    id: 'slide-1',
    chapter: 'Pembuka',
    title: 'Klasifikasi Lesi Kulit',
    steps: 1,
    transition: 'fade',
    notes: ['Perkenalan judul Final Project Informatika UPN Veteran Jawa Timur 2026.'],
  },
  {
    number: 2,
    id: 'slide-2',
    chapter: 'Pembuka',
    title: 'Meet Our Team',
    steps: 1,
    transition: 'fade',
    notes: ['Perkenalan 5 anggota tim beserta NPM dan dosen pembimbing Ibu Yisti Vita Via.'],
  },
  {
    number: 3,
    id: 'slide-3',
    chapter: 'Pembuka',
    title: 'Alur Presentasi',
    steps: 1,
    transition: 'push',
    notes: ['Empat bagian presentasi: Latar Belakang (4-7), Data & Metode (8-14), Hasil Pengujian (15-19), Evaluasi & Kesimpulan (20-25).'],
  },
  {
    number: 4,
    id: 'slide-4',
    chapter: 'Latar Belakang',
    title: 'Bagian 01 · Latar Belakang',
    steps: 1,
    transition: 'cube',
    notes: ['Pembuka Bagian 01: Latar Belakang (Halaman 4 sampai 7).'],
  },
  {
    number: 5,
    id: 'slide-5',
    chapter: 'Latar Belakang',
    title: 'Pemeriksaan Manual Tak Cukup',
    steps: 1,
    transition: 'push',
    notes: ['IARC 2018 mencatat sekitar 9 juta kematian akibat seluruh jenis kanker termasuk kanker kulit. Tiga hambatan utama: subjektif, lama, dan butuh ahli dermatologi.'],
  },
  {
    number: 6,
    id: 'slide-6',
    chapter: 'Latar Belakang',
    title: 'Rumusan Masalah dan Tujuan',
    steps: 1,
    transition: 'push',
    notes: ['Dua rumusan masalah dipasangkan langsung dengan dua tujuan: klasifikasi tiga tahap dan visualisasi Grad-CAM.'],
  },
  {
    number: 7,
    id: 'slide-7',
    chapter: 'Latar Belakang',
    title: 'Celah Penelitian Terdahulu',
    steps: 1,
    transition: 'push',
    notes: ['Sebagian besar studi sebelumnya belum menggabungkan seleksi fitur, XAI Grad-CAM, dan holdout lintas dataset sekaligus.'],
  },
  {
    number: 8,
    id: 'slide-8',
    chapter: 'Data & Metode',
    title: 'Bagian 02 · Data & Metode',
    steps: 1,
    transition: 'cube',
    notes: ['Pembuka Bagian 02: Data & Metode (Halaman 8 sampai 14). Lingkungan eksperimen: Kaggle Notebook, NVIDIA Tesla T4, Python, TensorFlow/Keras, scikit-learn, seed 42.'],
  },
  {
    number: 9,
    id: 'slide-9',
    chapter: 'Data & Metode',
    title: 'Satu Pipeline Klasifikasi dan Penjelasan',
    steps: 1,
    transition: 'push',
    notes: [
      'Detail teknis: ISIC 2018 (3.297 citra). Augmentasi blur, rotasi, sharpening. Xception backbone ImageNet beku (1.024 fitur). PSO 30 partikel 100 iterasi (497 fitur). SK-Ensemble 21 learner k = 3. HAM10000 hanya untuk uji. Grad-CAM memadukan skor CNN dan kelas target KNN.',
    ],
  },
  {
    number: 10,
    id: 'slide-10',
    chapter: 'Data & Metode',
    title: 'Dua Dataset: ISIC 2018 dan HAM10000',
    steps: 1,
    transition: 'push',
    notes: ['ISIC 2018: 3.297 citra (1.800 jinak, 1.497 ganas). HAM10000: 10.015 citra dari 7 kelas (nv 6.705, mel 1.113, bkl 1.099, bcc 514, akiec 327, vasc 142, df 115) dipetakan menjadi 2 kelas (8.061 jinak, 1.954 ganas).'],
  },
  {
    number: 11,
    id: 'slide-11',
    chapter: 'Data & Metode',
    title: 'Bagi Dulu, Lalu Perbanyak',
    steps: 1,
    transition: 'push',
    notes: ['Pembagian dilakukan sebelum augmentasi (Tabel 4.2) agar bebas kebocoran data. Hanya Data Latih (1.845 -> 7.380) dan Validasi PSO (396 -> 1.584) yang diaugmentasi x4.'],
  },
  {
    number: 12,
    id: 'slide-12',
    chapter: 'Data & Metode',
    title: 'Ekstraksi 1.024 Fitur dengan Xception',
    steps: 1,
    transition: 'zoom',
    notes: ['Bobot ImageNet dibekukan (36 lapisan konvolusi), hanya kepala klasifikasi (2.100.226 parameter, dropout 0,5) yang dilatih untuk menghasilkan 1.024 fitur.'],
  },
  {
    number: 13,
    id: 'slide-13',
    chapter: 'Data & Metode',
    title: 'Pelatihan Kepala Xception 5 Epoch',
    steps: 1,
    transition: 'push',
    notes: ['Adam lr 0,0001, batch 16, sekitar 5,3 menit di Tesla T4. Akurasi latih naik 78,47% ke 88,40%; validasi naik 84,09% ke 85,23%.'],
  },
  {
    number: 14,
    id: 'slide-14',
    chapter: 'Data & Metode',
    title: 'Konvergensi dan Alur PSO',
    steps: 11,
    transition: 'zoom',
    notes: [
      'Step 1 (Grafik otomatis): 30 partikel, 100 iterasi, fitness akurasi KNN k = 5. Kurva tangga 0,8636 ke 0,8725 (sumbu Y dipotong 0,862-0,874). Reduksi 1.024 ke 497 fitur dipicu inisialisasi acak; manfaat PSO belum terbukti.',
      'Step 2-11 (Flowchart interaktif keyboard): Sorot 7 node dari inisialisasi biner, pilih fitur & latih KNN, hitung fitness, update pbest/gbest, cek 100 iterasi, loop update inersia & sigmoid kembali ke node 2, hingga keluaran Ya gbest 497 fitur.',
    ],
  },
  {
    number: 15,
    id: 'slide-15',
    chapter: 'Data & Metode',
    title: 'Contoh Perhitungan Manual PSO',
    steps: 1,
    transition: 'push',
    notes: [
      'Bagian 3.8 laporan: x1 = [1,0,1,1,0] (gbest, fitness 0,82), x2 = [0,1,1,0,1], v2 awal = [-0,4, 0,6, -0,1, 0,3, -0,5]. Pada t=1, w = 0,95 - (0,95-0,35)*1/100 = 0,944. Kecepatan baru v2 = [0,6224, -0,4336, -0,0944, 1,2832, -1,472]. Sigmoid S(v2) = [0,6508, 0,3933, 0,4764, 0,7830, 0,1866]. Dibanding acak r = [0,55, 0,60, 0,30, 0,70, 0,40] menghasilkan posisi baru x2 = [1,0,1,1,0].',
    ],
  },
  {
    number: 16,
    id: 'slide-16',
    chapter: 'Data & Metode',
    title: 'Implementasi dan Lingkungan Program',
    steps: 1,
    transition: 'push',
    notes: [
      'Bagian 4.1 Tabel 4.1: Kaggle Notebook dengan GPU NVIDIA Tesla T4, Python 3.13.16, TensorFlow/Keras, scikit-learn, seed 42, input 224x224 ke 299x299 px, Adam lr 0,0001 batch 16 selama 5 epoch (±5,3 menit), PSO 30 partikel 100 iterasi c1=c2=2,5 Vmax=7 w=0,95->0,35.',
    ],
  },
  {
    number: 17,
    id: 'slide-17',
    chapter: 'Hasil Pengujian',
    title: 'Bagian 03 · Hasil Pengujian',
    steps: 1,
    transition: 'cube',
    notes: ['Pembuka Bagian 03: Hasil Pengujian.'],
  },
  {
    number: 18,
    id: 'slide-18',
    chapter: 'Hasil Pengujian',
    title: 'Subspace KNN-Ensemble 21 Learner',
    steps: 1,
    transition: 'push',
    notes: ['Terpilih dari 48 kombinasi grid search: k = 3, 21 learner, 50 fitur acak per learner. F1 validasi SK naik dari 82,66% ke 85,63% (+2,97 pp).'],
  },
  {
    number: 19,
    id: 'slide-19',
    chapter: 'Hasil Pengujian',
    title: 'Validasi Silang 5 Lipatan',
    steps: 1,
    transition: 'push',
    notes: ['Rata-rata 88,52% (rentang 86,65% sampai 90,38%). Cenderung optimistis karena CNN dan PSO memakai citra dari lipatan yang sama.'],
  },
  {
    number: 20,
    id: 'slide-20',
    chapter: 'Hasil Pengujian',
    title: 'Akurasi 86,52% pada Uji ISIC 2018',
    steps: 1,
    transition: 'wipe',
    notes: [
      '571 dari 660 citra uji ISIC benar (86,52%), 89 salah. Presisi 85,52%, Recall 84,67%, Spesifisitas 88,06%, F1-Score 85,09%. Confusion matrix: 317 TN, 254 TP, 43 FP, 46 FN (15,33% ganas terlewat).',
    ],
  },
  {
    number: 21,
    id: 'slide-21',
    chapter: 'Hasil Pengujian',
    title: 'Generalisasi HAM10000: Presisi Turun Tajam',
    steps: 1,
    transition: 'push',
    notes: ['Presisi turun 38,94 poin persentase dari 85,52% ke 46,58%. Mayoritas prediksi ganas merupakan false positive, dan 413 lesi ganas terlewat di HAM10000 (21,14% FN).'],
  },
  {
    number: 22,
    id: 'slide-22',
    chapter: 'Evaluasi & Kesimpulan',
    title: 'Bagian 04 · Evaluasi & Kesimpulan',
    steps: 1,
    transition: 'cube',
    notes: ['Pembuka Bagian 04: Evaluasi & Kesimpulan.'],
  },
  {
    number: 23,
    id: 'slide-23',
    chapter: 'Evaluasi & Kesimpulan',
    title: 'Grad-CAM: Aktivasi Sering di Luar Lesi',
    steps: 1,
    transition: 'push',
    notes: ['Dari 4 contoh ISIC yang diprediksi benar, hanya 1 citra ganas yang aktivasinya tepat di area lesi; 3 lainnya di kulit sekitar, tepi, atau sudut citra.'],
  },
  {
    number: 24,
    id: 'slide-24',
    chapter: 'Evaluasi & Kesimpulan',
    title: 'Perbandingan dengan Shah et al. (2024)',
    steps: 1,
    transition: 'push',
    notes: ['Akurasi lebih rendah di ISIC (86,52% vs 98,50%) dan HAM10000 (78,23% vs 86,10%), namun spesifisitas HAM10000 kita lebih tinggi (78,08% vs 64,31%). Presisi HAM Shah et al. tidak dilaporkan. Protokol evaluasi berbeda.'],
  },
  {
    number: 25,
    id: 'slide-25',
    chapter: 'Evaluasi & Kesimpulan',
    title: 'Delapan Keterbatasan Penelitian',
    steps: 1,
    transition: 'push',
    notes: ['Empat kelompok keterbatasan: Eksperimen, Model, Validasi, serta Data & XAI.'],
  },
  {
    number: 26,
    id: 'slide-26',
    chapter: 'Evaluasi & Kesimpulan',
    title: 'Kesimpulan: Tepat sebagai Alat Bantu Dokter',
    steps: 1,
    transition: 'push',
    notes: ['Menjawab dua rumusan masalah secara jujur dan menegaskan posisi sistem sebagai alat bantu keputusan dokter, bukan skrining mandiri.'],
  },
  {
    number: 27,
    id: 'slide-27',
    chapter: 'Evaluasi & Kesimpulan',
    title: 'Terima Kasih',
    steps: 1,
    transition: 'fade',
    notes: ['Penutup presentasi Final Project Informatika UPN Veteran Jawa Timur 2026.'],
  },
]

export const fmtId = (n: number, decimals = 2) => n.toFixed(decimals).replace('.', ',')
