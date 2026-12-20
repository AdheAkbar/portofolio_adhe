import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { useFocus } from '../lib/ui';
import { PillSwitch } from './PillSwitch';
import { LENSES, METRICS, type Lens, type Photo } from '../data/portfolioData';
import { asset } from '../lib/asset';
import { Img } from './Img';

const PORTRAIT: Photo = {
  name: 'potret-jas', widths: [480, 680, 960], width: 960, height: 1200,
  alt: 'M. Adhe Akbar mengenakan jas biru tua di taman',
};

const OPTIONS = (Object.keys(LENSES) as Lens[]).map(id => ({ id, label: LENSES[id].label }));

export function HeroSection() {
  const { lens, select } = useFocus();
  const view = LENSES[lens];
  return (
    <section id="hero" aria-labelledby="hero-judul" className="hero">
      <div className="wrap hero-grid">
        <div className="identity">
          <p className="eyebrow"><MapPin size={16} aria-hidden="true" /> Bandar Lampung</p>
          <h1 id="hero-judul">M. Adhe <span>Akbar<svg viewBox="0 0 230 19" aria-hidden="true" preserveAspectRatio="none">
            <path pathLength="1" d="M4 14 Q105 -3 225 10" />
          </svg></span></h1>
          <p className="degree">S.Kom. &nbsp; / &nbsp; Informatika</p>
        </div>
        <figure className="portrait">
          <Img photo={PORTRAIT} sizes="(min-width: 56rem) 27rem, (min-width: 42rem) 34vw, 15rem" eager />
          <a className="project-flag" href="#belajar-skd">
            <img src={asset('assets/skd-beranda.png')} alt="" width="1440" height="920" />
            <span>Project unggulan<b>Belajar SKD CPNS</b></span>
            <ArrowDownRight aria-hidden="true" />
          </a>
        </figure>
        <div className="hero-body">
          <div aria-live="polite">
            <p className="hero-claim" key={lens}>{view.statement}</p>
          </div>
          <PillSwitch label="Fokus profil" options={OPTIONS} value={lens} onChange={select} />
          <div className="hero-cta">
            <a className="btn btn-ink" href={lens === 'all' ? '#belajar-skd' : view.target}>
              {lens === 'all' || lens === 'data' ? 'Project unggulan' : 'Lihat pengalaman'} <ArrowDownRight size={19} aria-hidden="true" />
            </a>
            <a className="btn btn-line" href={asset('assets/CV_M_Adhe_Akbar_ATS.pdf')} download="CV_M_Adhe_Akbar_ATS.pdf"><Download size={18} aria-hidden="true" /> Unduh CV</a>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="proofs" key={lens}>
          {view.metrics.map(id => {
            const [value, label, href] = METRICS[id];
            return <a key={id} href={href}><strong>{value}</strong>{label}</a>;
          })}
        </div>
      </div>
    </section>
  );
}
