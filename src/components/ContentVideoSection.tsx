import { VideoGallery } from './VideoGallery';
import { Section } from '../lib/ui';

const VIDEOS = [
  { file: 'intro-adhe-v2', duration: '00:53', title: 'Intro diri dalam tiga gaya', text: 'Satu nama, tiga rasa. Clean memunculkan “Adhe Akbar” dengan halus, Energetic memecah nama mengikuti hentakan musik, dan Cinematic menahannya sampai momen puncak. Penonton lalu diajak memilih versi favorit.' },
  { file: 'hermes-agent', duration: '01:04', title: 'AI yang “ngabarin duluan”', text: 'Memperkenalkan Hermes Agent dengan tiga tugas: memantau IHSG, membuat website, dan mencari lowongan kerja.' },
  { file: 'cleanyourtv', duration: '00:52', title: 'TV Android jadi kayak Apple TV', text: 'Teaser CleanYourTV: rekaman TV asli sebelum dan sesudah, daftar aplikasi bawaan dari log proses, dan ajakan di akhir.' },
  { file: 'cpns-notebooklm', duration: '02:25', title: 'Belajar CPNS lebih efisien dengan NotebookLM', text: 'Materi TIU, TWK, dan TKP diunggah ke NotebookLM lalu dijadikan latihan: soal tanpa kunci, penjelasan yang bisa diminta lebih pelan, dan flashcard untuk TWK. Dibuat dengan Remotion: rekaman layar asli disorot satu per satu, kuis diskon dengan jeda tiga detik, dan takarir mengikuti ucapan.' },
  { file: 'konten-hari01-v2', duration: '00:38', title: 'Konten “Hari 01”', text: 'Modal sudah keluar Rp1.300.000, komisi masih Rp0. Cerita jujur hari pertama membuat konten promosi produk dari orang berlatar IT, lengkap dengan rencana unggah tiap hari, angka raksasa, grafis kardus, dan ajakan ikut memilih barang pertama.' },
];

export function ContentVideoSection() {
  return (
    <Section id="konten-video" tone="canvas" split facts={[['Format', 'Video vertikal 9:16, 38-145 detik'], ['Peran', 'Naskah, talent, dan penyuntingan'], ['Alat', 'CapCut dan Remotion (editing video berbasis kode)']]} title={<>Remotion Edit: <mark>video edukasi teknologi dengan motion graphic</mark></>} lead="Video edukasi teknologi untuk akun media sosial pribadi, dengan takarir, grafis bergerak, dan ajakan di akhir video, disusun agar pesan mudah diikuti di media sosial.">
      <VideoGallery videos={VIDEOS} />
    </Section>
  );
}
