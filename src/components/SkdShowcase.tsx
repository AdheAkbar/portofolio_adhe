import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { SKD } from '../data/portfolioData';
import { asset } from '../lib/asset';
import { Dialog } from './Dialog';

const screens = SKD.screens;
const shot = (id: string, phone = false) => asset(`assets/skd-${phone ? 'hp-' : ''}${id}.png`);

export function SkdShowcase() {
  const [index, setIndex] = useState(0);
  const [phone, setPhone] = useState(false);
  const [local, setLocal] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const screen = screens[index];
  const step = (delta: number) => setIndex(i => (i + screens.length + delta) % screens.length);

  useEffect(() => {
    if (import.meta.env.DEV && ['127.0.0.1', 'localhost'].includes(location.hostname)) setLocal(true);
  }, []);

  function enlarge(mobile: boolean) {
    setPhone(mobile);
    dialog.current?.showModal();
  }

  return (
    <section id="belajar-skd" aria-labelledby="skd-title" className="skd sec">
      <div className="wrap">
        <div className="skd-copy">
          <p className="eyebrow">Proyek unggulan / Aplikasi web</p>
          <h2 id="skd-title">Belajar SKD <span>CPNS</span></h2>
          <p>Saya membuat situs ini agar peserta CPNS bisa menentukan materi yang perlu diulang, berlatih dengan batas waktu, dan membandingkan formasi.</p>
          <div className="skd-tools">Next.js · TypeScript · PostgreSQL · Drizzle ORM</div>
          <div className="flex flex-wrap items-center gap-3">
            <a className="btn" href={SKD.site} target="_blank" rel="noreferrer">Buka situs CPNS <ArrowUpRight size={18} aria-hidden="true" /></a>
            {local && <a className="link" href="http://localhost:3001/demo" target="_blank" rel="noreferrer">Demo lokal <ArrowUpRight aria-hidden="true" /></a>}
          </div>
          <p className="skd-note">Pilih fitur dalam tur untuk melihat tampilan desktop dan ponsel tanpa masuk.</p>
          <details className="fold">
            <summary>Di balik aplikasi <span aria-hidden="true">+</span></summary>
            <p>Setiap percobaan menyimpan versi soal dan aturan penilaian yang dipakai. Jika soal diperbarui, hasil lama masih bisa ditelusuri.</p>
            <p>Admin meninjau draf soal berbantuan AI sebelum menerbitkannya. Peserta baru melihat kunci dan pembahasan setelah selesai mengerjakan soal.</p>
          </details>
        </div>
        <div className="skd-tour">
          <div className="skd-stage">
            <button type="button" className="skd-screen" onClick={() => enlarge(false)} aria-label={`Perbesar tampilan desktop ${screen.label}`}>
              <img key={screen.id} src={shot(screen.id)} alt={screen.label} width="1440" height="920" loading="lazy" />
              <Maximize2 size={18} aria-hidden="true" />
            </button>
            <button type="button" className="skd-phone" onClick={() => enlarge(true)} aria-label={`Perbesar tampilan ponsel ${screen.label}`}>
              <img key={screen.id} src={shot(screen.id, true)} alt="" width="390" height="844" loading="lazy" />
            </button>
          </div>
          <div role="group" aria-label="Tur aplikasi CPNS" className="tour-tabs">
            {screens.map((item, i) => (
              <button key={item.id} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>{item.label}</button>
            ))}
          </div>
          <div className="tour-description" aria-live="polite">
            <span>0{index + 1} / 0{screens.length}</span>
            <p>{screen.detail}</p>
          </div>
        </div>
      </div>
      <Dialog ref={dialog} className="tour-dialog" titleId="screen-name" title={`Belajar SKD · ${screen.label}`} onStep={step}>
        <div className="min-h-0 overflow-auto bg-canvas" tabIndex={0} role="group" aria-label="Tampilan aplikasi">
          <img key={screen.id} src={shot(screen.id, phone)} alt={`${screen.label} pada ${phone ? 'ponsel' : 'desktop'}`} loading="lazy" className={phone ? 'mx-auto max-h-[70dvh] object-contain' : 'w-full min-w-[52rem]'} />
        </div>
        <div className="tour-controls">
          <button type="button" aria-label="Layar sebelumnya" onClick={() => step(-1)}><ChevronLeft /></button>
          <button type="button" onClick={() => setPhone(v => !v)}>{phone ? 'Lihat desktop' : 'Lihat ponsel'}</button>
          <button type="button" aria-label="Layar berikutnya" onClick={() => step(1)}><ChevronRight /></button>
        </div>
      </Dialog>
    </section>
  );
}
