import { VideoGallery } from './VideoGallery';
import { idx, Section } from '../lib/ui';

// Sumber fakta: D:\clipper-project\05_hasil (posting.md) dan Videos\Ai Edit\05_hasil (qc.md, posting.md), Desember 2026.
const VIDEOS = [
  { file: 'ai-arcade-launch', duration: '00:29', title: 'Klip kampanye Arcade: film peluncuran', text: 'Klip 29 detik untuk kampanye clipping berbayar. Brief dianalisis dengan Gemini, lalu edit disusun di Remotion lewat Claude Code dari footage resmi. Tiap teks di layar (satu prompt, build, edit per adegan, ekspor 1080p atau 4K) dicocokkan dulu dengan rekaman aslinya.' },
  { file: 'ai-arcade-ugc', duration: '00:28', title: 'Satu video, dua hook', text: 'Rekaman UGC resmi dipakai utuh, ditambah takarir bertingkat dan B-roll. Dibuat dua versi teks pembuka untuk diuji di platform berbeda, dengan caption terpisah untuk TikTok, Reels, Shorts, dan X.' },
  { file: 'ai-affiliate-polo', duration: '00:15', title: 'Promosi produk: polo knit', text: 'Karakter AI dan kamarnya dibuat di Google Flow, dengan polo hitam bertekstur rib yang harus sama dengan foto penjual. Gambar awal diulang sekali sampai poni dan senyum cocok dengan referensi, lalu klip 7 dan 8 detik disambung jadi 15 detik.' },
  { file: 'ai-affiliate-linen', duration: '00:15', title: 'Promosi produk: kemeja linen', text: 'Gambar awal diulang tiga kali sampai poni, wajah, dan isi kamar cocok dengan referensi. Dua klip 8 detik lalu disambung jadi 15 detik, dan gerak tangan dicek dari frame 4 fps agar tidak ada jari yang janggal.' },
  { file: 'ai-affiliate-slingbag', duration: '00:15', title: 'Promosi produk: sling bag', text: 'Prompt menjaga tas tetap di dada dan tidak disentuh tangan, agar bentuknya tidak berubah dari foto produk. Dua klip, 7 dan 8 detik, dibuat dengan Omni 1.2 Flash lalu disambung jadi 15 detik.' },
];

// Peran tiap AI dikonfirmasi Akbar, 14 Desember 2026.
const TOOLS = [
  ['Gemini', 'Riset produk, ide konten, arahan visual, dan brainstorming.', 'Brief klip Arcade; aplikasi Clipper (cuplikan video otomatis)'],
  ['ChatGPT', 'Riset produk dan konten, ide skrip, naskah, dan caption.', 'Naskah video promosi produk; naskah dan caption publikasi BAPPEDA'],
  ['Hermes Agent', 'Naskah konten otomatis dan analisis saham.', 'Pantauan IHSG; video “AI yang ngabarin duluan”'],
  ['Claude Code', 'Eksekusi akhir: menyatukan hasil, edit video, caption, dan pemeriksaan sebelum unggah.', 'Semua video di bawah, edit Remotion'],
  ['Codex', 'Riset produk tren dan penyusunan naskah.', 'Pemilihan produk untuk video promosi'],
  ['T3 Code', 'Orchestrator yang menyatukan Codex dan Claude dalam satu alur kerja.', 'Alur produksi konten AI'],
  ['Google Flow', 'Narasi dan konten karakter AI untuk video affiliate (Nano Banana Pro, Omni 1.2 Flash).', '8 video promosi produk'],
];

export function AiContentSection() {
  return (
    <Section id="konten-ai" tone="sky" split facts={[['Alat', 'Gemini, ChatGPT, Hermes Agent, Claude, Codex'], ['Orkestrasi', 'T3 Code menyatukan Codex dan Claude']]} title={<>Konten AI: <mark>dari prompt sampai video siap unggah</mark></>} lead="Video promosi produk dan klip kampanye yang saya produksi dengan alat AI generatif. Tiap alat punya tugasnya sendiri, dan saya yang mengarahkan, memeriksa setiap hasil sebelum dipakai, lalu merapikannya sampai siap unggah.">
      <details className="tech mb-8"><summary>Alat dan peran dalam produksi</summary>
        <ul className="my-6 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4" aria-label="AI yang digunakan">
          {TOOLS.map(([name, use, project], i) => (
            <li key={name} data-reveal style={idx(i)}>
              <b className="block text-[1.125rem] text-ink">{name}</b> {use}
              <span className="meta block mt-1">Dipakai di: {project}</span>
            </li>
          ))}
        </ul>
      </details>
      <VideoGallery videos={VIDEOS} />
    </Section>
  );
}
