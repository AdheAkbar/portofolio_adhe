import { ArrowUpRight, Cable, FileCheck2, ScrollText, type LucideIcon } from 'lucide-react';
import { EVIDENCE, type Evidence } from '../data/portfolioData';
import { asset } from '../lib/asset';
import { EvidenceButton, Section, useFocus } from '../lib/ui';
import { Img } from './Img';

type Preview = Evidence | string | LucideIcon;
type Collection = {
  id: string;
  label: string;
  title: string;
  text: string;
  photo: Evidence;
  items: [href: string, result: string, detail: string, preview: Preview][];
};

const RESULTS: Collection[] = [
  {
    id: 'publikasi',
    label: 'Komunikasi',
    title: 'Konten dan komunikasi publik',
    text: 'Dari menulis naskah di BAPPEDA Lampung hingga tampil di depan kamera dan melayani pelanggan digital.',
    photo: EVIDENCE.bappedaTim,
    items: [
      ['#bappeda-talent', '6.000+ tayangan Lampung-In', 'Talent dan editor untuk reel PPID BAPPEDA', EVIDENCE.bappedaReel],
      ['#bappeda-publikasi', 'Lebih dari 30 konten publikasi', 'Ide, naskah, dan penyuntingan untuk BAPPEDA Lampung', EVIDENCE.bappedaCanva],
      ['#konten-ai', 'Produksi konten AI', 'Klip kampanye dan video promosi produk', 'video/ai-arcade-launch.webp'],
      ['#konten-video', 'Video dengan Remotion', 'Tiga gaya intro dan video edukasi teknologi', 'video/intro-adhe-v2.webp'],
      ['#lita-global', 'Rating pelanggan 5,0', '4.892 ulasan dari tiga layanan di Lita Global', EVIDENCE.litaUlasan],
    ],
  },
  {
    id: 'aplikasi',
    label: 'Aplikasi & data',
    title: 'Aplikasi, otomasi, dan riset',
    text: 'Saya membuat alat bantu belajar untuk siswa sekolah dasar dan peserta CPNS, serta meneliti ulasan pengguna aplikasi.',
    photo: EVIDENCE.pkmKelas,
    items: [
      ['#belajar-skd', 'Belajar SKD CPNS', 'Modul, latihan, simulasi CAT, dan perbandingan formasi', 'skd-beranda.png'],
      ['#sinta-3-research', '18.869 ulasan diteliti', 'Perbandingan Naive Bayes dan KNN di jurnal BITS 2026', EVIDENCE.jurnal],
      ['#github-showcase', 'Autofill MagangHub', 'Ekstensi Chrome untuk mengisi formulir', EVIDENCE.ekstensiPanel],
      ['#karya-affiliate', 'Penyusun naskah video', 'Dari tautan produk ke naskah dengan pemeriksaan otomatis', ScrollText],
      ['#pkm', 'Jelajah Quiz', 'Gim edukasi untuk 60+ siswa sekolah dasar', EVIDENCE.quizIpa],
    ],
  },
  {
    id: 'operasional',
    label: 'Operasional IT',
    title: 'Administrasi dan dukungan IT',
    text: 'Pekerjaan lapangan saya mencakup pemantauan jaringan, dokumentasi rapat, dan pemeriksaan data penerima bantuan.',
    photo: EVIDENCE.bappedaRapat,
    items: [
      ['#bappeda', 'SOP dan notulensi rapat', 'Peninjauan SOP dan notulensi lintas bidang di BAPPEDA', EVIDENCE.bappedaRapat],
      ['#field-operations', 'Jaringan fiber optik', 'Pemantauan dan penyambungan serat optik di PT SMS', Cable],
      ['#field-operations', 'Validasi data penerima bantuan', 'Survei dan pendataan bersama Teman Baik Lampung', FileCheck2],
    ],
  },
];

function Thumbnail({ preview }: { preview: Preview }) {
  if (typeof preview === 'string') return <img src={asset('assets/' + preview)} alt="" loading="lazy" />;
  if ('photo' in preview) return <Img photo={{ ...preview.photo, alt: '' }} sizes="5rem" />;
  const Icon = preview;
  return <Icon size={26} aria-hidden="true" />;
}

export function QuickSummarySection() {
  const { lens } = useFocus();
  const order = { all: [0, 1, 2], it: [2, 1, 0], data: [1, 2, 0], service: [0, 2, 1] }[lens];
  const priority = lens === 'service' ? '#lita-global' : lens === 'it' ? '#field-operations' : '';
  return (
    <Section id="ringkasan" title={<>Hasil dan <span>karya utama</span></>}>
      <div id="peta-posisi" data-reveal>
        <fieldset key={lens} className="work-index">
          <legend className="sr-only">Bidang karya</legend>
          {order.map((index, position) => {
            const { id, label, items } = RESULTS[index];
            return (
              <label key={id}>
                <input type="radio" name="bidang" value={id} defaultChecked={position === 0}
                  aria-controls={`hasil-${id}`} className="sr-only" />
                {label}<span>{items.length}</span>
              </label>
            );
          })}
          {order.map(index => {
            const { id, title, text, items, photo } = RESULTS[index];
            const ordered = [...items].sort(([a], [b]) => Number(b === priority) - Number(a === priority));
            return (
              <div className="result" id={`hasil-${id}`} key={id}>
                <div className="work-cover">
                  <EvidenceButton evidence={photo} sizes="(min-width: 60rem) 31rem, 90vw" />
                  <div><h3>{title}</h3><p>{text}</p></div>
                </div>
                <ul>
                  {ordered.map(([href, result, detail, preview]) => (
                    <li key={result}>
                      <a href={href}>
                        <span className="work-thumb"><Thumbnail preview={preview} /></span>
                        <span><b>{result}</b><span>{detail}</span></span>
                        <ArrowUpRight size={20} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </fieldset>
      </div>
    </Section>
  );
}
