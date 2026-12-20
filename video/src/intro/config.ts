// ============================================================
// PUSAT PENGATURAN VIDEO "Kenalin, gue Adhe"
// Semua waktu dalam DETIK dari awal video (kecuali yang ditulis "relatif").
// Setelah rekaman masuk: ganti ASSETS.footage, lalu geser angka di
// SCENES, INTRO_CUES, COMPARE, dan SUBTITLES agar pas dengan ucapan asli.
// ============================================================

/** Kalimat yang dipakai ketiga gaya. Jangan dibedakan antar-gaya. */
export const SENTENCE = { lead: 'Kenalin,', name: 'gue Adhe' };

export const ASSETS = {
  /** Rekaman wajah + suara. Taruh file di video/public/, isi namanya di sini (mis. 'adhe-talking.mp4'). null = placeholder. */
  footage: null as string | null,
  /** Potong bagian awal rekaman (detik) kalau ada jeda kosong sebelum mulai ngomong. */
  footageTrimStartSec: 0,
  /** Foto sementara selama rekaman belum ada. */
  placeholderPhoto: 'adhe_portrait.jpg',
  /** Musik latar opsional (taruh di video/public/). */
  music: null as string | null,
  /** Volume musik di bawah suara (0–1). */
  musicVolume: 0.08,
  /** Sound effect transisi opsional (whoosh pendek). */
  whoosh: null as string | null,
  whooshVolume: 0.35,
  claudeLogo: 'claude-code.svg',
};

/** Batas tiap bagian video. */
export const SCENES = {
  /** Cuplikan cepat tiga gaya, tepat setelah "lihat bedanya". */
  hookSnippets: 4.9,
  intro: 6,
  clean: 15,
  energetic: 22.5,
  cinematic: 30,
  process: 38,
  closing: 53,
  end: 60,
};

/** Durasi cuplikan per gaya di hook. */
export const HOOK_SNIPPET_SEC = 0.36;

/** Teks kecil di atas wajah selama hook. Kosongkan ('') untuk menyembunyikan. */
export const HOOK_KICKER = 'Satu kalimat · tiga gaya';

/** Momen demo di bagian kenalan. Selaraskan dengan kata yang diucapkan. */
export const INTRO_CUES = {
  /** Lower-third nama muncul (saat "Gue Adhe Akbar"). */
  nameTagFrom: 6.1,
  nameTagTo: 8.6,
  /** Teks demo muncul TEPAT di kata "kapan teks muncul". */
  kapan: 10.25,
  /** Teks mulai bergerak di "gimana gerakannya". */
  gerakan: 11.75,
  /** Bar durasi mulai di "berapa lama dia bertahan". */
  durasi: 13.1,
  /** Teks hilang. */
  durasiEnd: 14.7,
};

/** Tampilan tiap gaya. Waktu di sini RELATIF terhadap awal bagian gayanya. */
export const STYLES = {
  clean: {
    number: 1,
    label: 'Clean',
    bg: '#F3EFE6',
    fg: '#1C1C1A',
    accent: '#2F6B57',
    /** Teks mulai masuk. */
    startSec: 0.6,
    /** Lama gerakan masuk (pelan). */
    enterSec: 1.3,
    /** Seberapa jauh teks naik saat masuk (px). */
    risePx: 36,
  },
  energetic: {
    number: 2,
    label: 'Energetic',
    bg: '#121212',
    fg: '#FFE04A',
    accent: '#FF3B2F',
    startSec: 0.5,
    /** Tempo ketukan. Tiap kata masuk di satu ketukan. */
    bpm: 128,
    /** Kalimat diputar ulang tiap sekian detik supaya ritmenya terasa. */
    loopSec: 2.4,
  },
  cinematic: {
    number: 3,
    label: 'Cinematic',
    bg: '#060606',
    fg: '#EFE7D6',
    accent: '#C8A46A',
    startSec: 0.6,
    /** JEDA: berapa detik setelah "Kenalin," sebelum nama muncul. */
    nameDelaySec: 1.6,
    /** Lama fade nama. */
    nameFadeSec: 1.4,
    /** Zoom pelan sepanjang klip (1 = tanpa zoom). */
    pushIn: 1.08,
  },
};

export type StyleKey = keyof typeof STYLES;

/** Perbandingan timing: animasi nama sama, beda jeda saja. */
export const COMPARE = {
  runA: 38.5,
  runB: 41.9,
  /** Lama tiap putaran. */
  runSec: 3.4,
  /** Putaran A: nama langsung muncul. */
  nameDelayA: 0,
  /** Putaran B: nama muncul setelah jeda. */
  nameDelayB: 1.6,
  /** Kartu kode Remotion + Claude Code. */
  codeCard: 45.4,
  /** Logo Remotion × Claude Code muncul (saat menyebut "Claude Code"). */
  logos: 47.4,
};

/** Label pilihan di penutup mulai muncul (bertahap). */
export const CLOSING_LABELS_FROM = 54.4;

/** Subtitle. Kalau ucapan asli beda dari naskah, ikuti rekaman. */
export const SUBTITLES: { start: number; end: number; text: string }[] = [
  { start: 0.0, end: 2.6, text: 'Kalau gue ngomong “Kenalin, gue Adhe,”' },
  { start: 2.6, end: 4.2, text: 'hasil editnya bisa punya tiga rasa.' },
  { start: 4.2, end: 4.9, text: 'Nih, lihat bedanya.' },
  { start: 6.0, end: 7.4, text: 'Gue Adhe Akbar.' },
  { start: 7.4, end: 9.4, text: 'Di video ini gue lagi nyoba Remotion,' },
  { start: 9.4, end: 11.7, text: 'jadi gue bisa ngatur kapan teks muncul,' },
  { start: 11.7, end: 13.0, text: 'gimana gerakannya,' },
  { start: 13.0, end: 15.0, text: 'sama berapa lama dia bertahan.' },
  { start: 15.0, end: 16.6, text: 'Satu, clean.' },
  { start: 16.6, end: 19.6, text: 'Teksnya masuk pelan, terus gue kasih waktu buat dibaca.' },
  { start: 22.5, end: 24.0, text: 'Dua, energetic.' },
  { start: 24.0, end: 27.4, text: 'Gue bagi masuknya per kata supaya ritmenya lebih cepat.' },
  { start: 30.0, end: 31.6, text: 'Tiga, cinematic.' },
  { start: 31.6, end: 34.4, text: 'Gue tahan sebentar sebelum namanya muncul.' },
  { start: 38.0, end: 40.4, text: 'Yang paling kerasa buat gue itu jedanya.' },
  { start: 40.4, end: 42.6, text: 'Pas nama muncul lebih telat,' },
  { start: 42.6, end: 44.8, text: 'perhatian kita langsung ke situ.' },
  { start: 44.8, end: 47.4, text: 'Setting-nya gue atur di Remotion,' },
  { start: 47.4, end: 50.8, text: 'dan gue pakai Claude Code buat bantu nulis kodenya.' },
  { start: 53.0, end: 54.6, text: 'Kalau buat intro gue,' },
  { start: 54.6, end: 57.0, text: 'lo pilih satu, dua, atau tiga?' },
];

/** Gaya subtitle (dibaca di layar ponsel). */
export const SUBTITLE_STYLE = {
  fontSize: 58,
  /** Jarak dari bawah layar (px). Sisakan ruang untuk UI Reels/TikTok. */
  bottomPx: 330,
  color: '#FFFFFF',
  boxColor: 'rgba(0,0,0,0.62)',
};
