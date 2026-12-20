import { Img } from './Img';
import { Plus } from 'lucide-react';
import { DOCUMENTS, EVIDENCE } from '../data/portfolioData';
import { Chapter, EvidenceLink, useFocus } from '../lib/ui';
import { BappedaExperienceSection } from './BappedaExperienceSection';
import { FieldOperationsSection } from './FieldOperationsSection';
import { LitaGlobalSection } from './LitaGlobalSection';
import { PublicSpeakingBrandingSection } from './PublicSpeakingBrandingSection';

const entries = {
  agency: { title: 'BAPPEDA Provinsi Lampung', result: 'SOP, notulensi dan lebih dari 30 konten publikasi', proof: EVIDENCE.bappedaReel, Content: BappedaExperienceSection },
  service: { title: 'Lita Global', result: '4.892 ulasan pelanggan, rating 5,0', proof: EVIDENCE.litaUlasan, Content: LitaGlobalSection },
  public: { title: 'Komunikasi publik', result: 'Finalis Muli Mekhanai Pesawaran dan Jaya Bakery', proof: EVIDENCE.jaya, Content: PublicSpeakingBrandingSection },
  field: { title: 'PT SMS & Teman Baik Lampung', result: 'Dukungan jaringan dan validasi data lapangan', proof: DOCUMENTS.find(d => d.evidence.id === 'certJaringan')!.evidence, Content: FieldOperationsSection },
};

const order = {
  all: ['agency', 'service', 'public', 'field'],
  service: ['service', 'agency', 'field', 'public'],
  it: ['field', 'service', 'agency', 'public'],
  data: ['field', 'agency', 'service', 'public'],
} as const;

export function ExperienceIndex() {
  const { lens } = useFocus();
  return (
    <section id="pengalaman" className="sec" aria-labelledby="exp-title">
      <div className="wrap">
        <Chapter id="pengalaman" />
        <h2 id="exp-title">Pengalaman kerja dan peran publik</h2>
      </div>
      {order[lens].map(key => {
        const { title, result, proof, Content } = entries[key];
        return (
          <div className="entry" key={key}>
            <details>
              <summary className="wrap">
                <strong><Img photo={{ ...proof.photo, alt: '' }} sizes="5rem" />{title}</strong><span>{result}</span><Plus aria-hidden="true" />
              </summary>
              <Content />
            </details>
            <EvidenceLink evidence={proof}>{key === 'field' ? 'Sertifikat IT' : 'Lihat bukti'}</EvidenceLink>
          </div>
        );
      })}
    </section>
  );
}
