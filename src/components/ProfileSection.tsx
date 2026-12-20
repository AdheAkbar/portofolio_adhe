import { ChevronDown } from 'lucide-react';
import type { Photo } from '../data/portfolioData';
import { idx, Section } from '../lib/ui';
import { Img } from './Img';

const PHOTO: Photo = { name: 'potret-lepas', widths: [420, 560, 720, 960], width: 1024, height: 1536, alt: 'Potret formal M. Adhe Akbar mengenakan jas dan dasi hitam' };

const FACTS = [
  ['Nama lengkap', 'M. Adhe Akbar, S.Kom.'],
  ['Pendidikan', 'S1 Informatika, lulus Juli 2026'],
  ['Domisili', 'Bandar Lampung, Lampung'],
  ['Bahasa', 'Indonesia dan Inggris (menengah)'],
];

const METHOD = [
  ['Analisis kebutuhan', 'Mengidentifikasi pengguna, alur kerja, dan kendala yang dihadapi.'],
  ['Penataan informasi', 'Menyusun data dan prosedur agar terstruktur.'],
  ['Pengembangan solusi', 'Merancang aplikasi, otomasi, atau dokumen panduan.'],
  ['Pemeriksaan hasil', 'Memvalidasi keluaran terhadap sumber dan kebutuhan awal.'],
  ['Serah terima', 'Menyampaikan hasil beserta penjelasan penggunaannya.'],
];

export function ProfileSection() {
  return (
    <Section id="profil" title={<>Dari jaringan komputer ke <mark>aplikasi dan layanan publik</mark></>}>
      <div className="grid items-center gap-x-[min(4rem,4vw)] gap-y-10 lg:grid-cols-12">
        <figure className="profile-portrait lg:col-span-5" data-reveal>
          <Img photo={PHOTO} sizes="(min-width: 64rem) 31rem, calc(100vw - 2.5rem)" className="w-full object-cover object-top" />
        </figure>
        <div className="lg:col-span-7">
          <p className="max-w-[56ch] text-[clamp(1.125rem,1rem+0.6vw,1.4rem)] leading-normal">
            Saya menempuh pendidikan Teknik Komputer dan Jaringan di SMK, kemudian melanjutkan studi S1 Informatika. Di PT SMS saya menangani jaringan, di Lita Global saya melayani pelanggan, dan di BAPPEDA Lampung saya mengurus administrasi serta <b>menulis naskah, menyunting video, dan tampil di depan kamera</b>.
          </p>
          <a href="#belajar-skd" className="link mt-3">Proyek web terbaru saya, Belajar SKD <span aria-hidden="true">↗</span></a>
          <dl className="mt-9 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {FACTS.map(([k, v]) => <div key={k}><dt className="text-fog">{k}</dt><dd className="text-[1.1875rem] leading-snug font-bold">{v}</dd></div>)}
          </dl>
        </div>
      </div>

      <details className="fold mt-10">
        <summary>Metode kerja, dari analisis hingga serah terima <ChevronDown size={20} aria-hidden="true" /></summary>
        <div className="method" data-reveal="method">
          <ol>
            {METHOD.map(([title, text], i) => (
              <li key={title} style={idx(i)}><b>{title}</b><span>{text}</span></li>
            ))}
          </ol>
        </div>
      </details>
    </Section>
  );
}
