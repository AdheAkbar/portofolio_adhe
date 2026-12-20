import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Maximize2 } from 'lucide-react';
import { CHAPTERS, type Evidence, type Lens } from '../data/portfolioData';
import { Img } from '../components/Img';

/** Aksi bersama: membuka bukti dan membuka CV. */
export const Ui = createContext<{ openEvidence: (e: Evidence) => void; openCv: () => void }>({
  openEvidence: () => {}, openCv: () => {},
});
export const useUi = () => useContext(Ui);

export const Focus = createContext<{ lens: Lens; select: (lens: Lens) => void }>({ lens: 'all', select: () => {} });
export const useFocus = () => useContext(Focus);

export function Chapter({ id }: { id: string }) {
  return CHAPTERS[id] && (
    <div className="chapter" data-reveal="chapter"><span>{CHAPTERS[id]}</span></div>
  );
}

/** Fakta kunci: hal pertama yang perlu ditangkap pembaca dari sebuah bagian. */
export const Facts = ({ items }: { items: [label: string, value: string][] }) => (
  <dl className="facts" data-reveal="facts">
    {items.map(([label, value], i) => <div key={label} style={idx(i)}><dt>{label}</dt><dd><span>{value}</span></dd></div>)}
  </dl>
);

export function Section({ id, title, lead, facts, tone, split, className = '', children }: {
  id: string; title: ReactNode; lead?: ReactNode; facts?: [string, string][]; tone?: 'canvas' | 'sky'; split?: boolean; className?: string; children: ReactNode;
}) {
  return (
    <section id={id} data-tone={tone} aria-labelledby={`${id}-judul`} className={`sec ${className}`}>
      <div className="wrap">
        <Chapter id={id} />
        <div className={`sec-head ${split ? 'split' : ''}`} data-reveal="mark">
          <h2 id={`${id}-judul`}>{title}</h2>
          {lead && <p>{lead}</p>}
        </div>
        {facts && <Facts items={facts} />}
        {children}
      </div>
    </section>
  );
}

export function EvidenceButton({ evidence, sizes, className = '' }: { evidence: Evidence; sizes: string; className?: string }) {
  const { openEvidence } = useUi();
  return (
    <button type="button" className={`ev ${className}`} aria-label={`Perbesar: ${evidence.title}`} onClick={() => openEvidence(evidence)}>
      <Img photo={evidence.photo} sizes={sizes} />
      <span className="zoom" aria-hidden="true"><Maximize2 size={16} /></span>
    </button>
  );
}

export function EvidenceLink({ evidence, children }: { evidence: Evidence; children: ReactNode }) {
  const { openEvidence } = useUi();
  return <button type="button" className="link" onClick={() => openEvidence(evidence)}>{children} <Maximize2 aria-hidden="true" /></button>;
}

export const GoLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className="link" href={href}>{children} <ArrowRight aria-hidden="true" /></a>
);

export const OutLink = ({ href, children, label }: { href: string; children: ReactNode; label?: string }) => (
  <a className="link" href={href} target="_blank" rel="noreferrer" aria-label={label && `${label} (tab baru)`}>
    {children} <ArrowUpRight aria-hidden="true" />{!label && <span className="sr-only">(tab baru)</span>}
  </a>
);

/** Rincian untuk pembaca teknis; pembaca umum boleh melewatinya. */
export const Tech = ({ label = 'Rincian teknis', children }: { label?: string; children: ReactNode }) => (
  <details className="tech">
    <summary>{label} <ChevronDown size={18} aria-hidden="true" /></summary>
    <div className="mt-2 max-w-[70ch]">{children}</div>
  </details>
);

export const idx = (i: number) => ({ '--i': i }) as CSSProperties;

/** Memutar ulang animasi sekali jalan pada elemen data-reveal. */
export function replay(el: HTMLElement) {
  el.removeAttribute('data-shown');
  void el.offsetWidth; // paksa peramban mencatat keadaan awal
  requestAnimationFrame(() => el.setAttribute('data-shown', ''));
}
