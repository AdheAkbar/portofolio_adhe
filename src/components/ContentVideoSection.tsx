import { asset } from '../lib/asset';
import { idx, Section } from '../lib/ui';

const VIDEOS = [
  { file: 'intro-adhe-v2', title: 'Intro diri dalam tiga gaya', text: 'Satu nama, tiga rasa. Clean memunculkan “Adhe Akbar” dengan halus, Energetic memecah nama mengikuti hentakan musik, dan Cinematic menahannya sampai momen puncak. Penonton lalu diajak memilih versi favorit.' },
  { file: 'hermes-agent', title: 'AI yang “ngabarin duluan”', text: 'Memperkenalkan Hermes Agent dengan tiga tugas: memantau IHSG, membuat website, dan mencari lowongan kerja.' },
  { file: 'cleanyourtv', title: 'TV Android jadi kayak Apple TV', text: 'Teaser CleanYourTV: rekaman TV asli sebelum dan sesudah, daftar aplikasi bawaan dari log proses, dan ajakan di akhir.' },
  { file: 'cpns-notebooklm', title: 'Belajar CPNS lebih efisien dengan NotebookLM', text: 'Materi TIU, TWK, dan TKP diunggah ke NotebookLM lalu dijadikan latihan: soal tanpa kunci, penjelasan yang bisa diminta lebih pelan, dan flashcard untuk TWK. Dibuat dengan Remotion: rekaman layar asli disorot satu per satu, kuis diskon dengan jeda tiga detik, dan takarir mengikuti ucapan.' },
  { file: 'konten-hari01-v2', title: 'Konten “Hari 01”', text: 'Modal sudah keluar Rp1.300.000, komisi masih Rp0. Cerita jujur hari pertama membuat konten promosi produk dari orang berlatar IT, lengkap dengan rencana unggah tiap hari, angka raksasa, grafis kardus, dan ajakan ikut memilih barang pertama.' },
];

export function ContentVideoSection() {
  return (
    <Section id="konten-video" tone="canvas" split facts={[['Format', 'Video vertikal 9:16, 38–145 detik'], ['Peran', 'Naskah, talent, dan penyuntingan'], ['Alat', 'CapCut dan Remotion (editing video berbasis kode)']]} title={<>Remotion Edit: <mark>video edukasi teknologi dengan motion graphic</mark></>} lead="Video edukasi teknologi untuk akun media sosial pribadi, dengan takarir, grafis bergerak, dan ajakan di akhir video, disusun agar pesan mudah diikuti di media sosial.">
      <div className="grid gap-x-[min(3.5rem,4vw)] gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
        {VIDEOS.map(({ file, title, text }, i) => (
          <figure key={file} data-reveal style={idx(i)}>
            <video className="aspect-[9/16] w-full rounded-[22px] bg-ink object-cover" src={asset(`assets/video/${file}.mp4`)} poster={asset(`assets/video/${file}.webp`)} controls playsInline preload="none" aria-label={title} />
            <figcaption><b className="block text-[1.125rem] text-ink">{title}</b> {text}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
