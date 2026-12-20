import { ArrowUpRight, Copy, Download } from 'lucide-react';
import { DOCUMENTS, EXPERIENCES, LENSES } from '../data/portfolioData';
import { useCopy } from '../hooks/useCopy';
import { asset } from '../lib/asset';
import { EvidenceLink, Section, useFocus, useUi } from '../lib/ui';

const PDF = asset('assets/CV_M_Adhe_Akbar_ATS.pdf');
const certificates = DOCUMENTS.filter(d => d.kind === 'kompetensi' && d.evidence.id !== 'certBnsp');

export function CvOverviewSection() {
  const { openCv } = useUi();
  const { lens } = useFocus();
  const { statement, skills, priority, label } = LENSES[lens];
  const { state, copy } = useCopy();
  const intro = 'M. Adhe Akbar, S.Kom. | Bandar Lampung';
  const education = 'S1 Informatika, Universitas Teknokrat Indonesia. IPK 3,59/4,00 (Cum Laude).';
  const summary = [intro, statement, skills + '.', education].join('\n');
  const rank = (id: string) => {
    const index = priority.findIndex(item => item === id);
    return index < 0 ? priority.length : index;
  };
  const jobs = [...EXPERIENCES].sort((a, b) => rank(a.id) - rank(b.id));

  return (
    <Section id="cv-lengkap" tone="canvas" split title="Ringkasan CV" lead={intro}>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-ink" onClick={openCv}>Pratinjau CV Penuh</button>
        <a className="btn btn-line" href={PDF} download><Download size={18} aria-hidden="true" /> Unduh PDF</a>
        <button type="button" className="btn btn-line" onClick={() => copy(lens, summary)}><Copy size={18} aria-hidden="true" /> Salin Ringkasan Profil</button>
        <a className="btn" href={PDF} target="_blank" rel="noreferrer">Buka di tab baru <ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
      <p className="min-h-10 pt-2" role="status">{state?.key === lens && (state.ok ? 'Ringkasan profil tersalin.' : 'Gagal menyalin. Pilih teks profil secara manual.')}</p>
      <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
        <div className="dossier">
          <h3>{label}</h3>
          <p>{statement}</p>
          <h3>Kompetensi inti</h3>
          <p>{skills}.</p>
          <h3>Pendidikan</h3>
          <p>{education}</p>
          <h3>Sertifikat kompetensi</h3>
          {certificates.map(({ evidence }) => <div key={evidence.id}><EvidenceLink evidence={evidence}>{evidence.title}</EvidenceLink></div>)}
        </div>
        <div>
          <h3>Pengalaman terkait</h3>
          <ol>
            {jobs.map(({ id, period, headline, org, role, result, href }) => (
              <li key={id} id={id} data-reveal>
                <a href={href} className="job">
                  <strong>{org}</strong>
                  <span>{headline}</span>
                  <span className="meta">{role}, {period}</span>
                  <b>{result}</b>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
