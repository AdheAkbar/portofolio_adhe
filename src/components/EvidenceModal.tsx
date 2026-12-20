import { useEffect, useState, type Ref } from 'react';
import { ArrowUpRight, ZoomIn, ZoomOut } from 'lucide-react';
import { CLAIMS, EVIDENCE, DOCUMENTS, type Evidence } from '../data/portfolioData';
import { asset } from '../lib/asset';
import { Dialog } from './Dialog';
import { Img } from './Img';

const archive = [...new Map([...Object.values(EVIDENCE), ...DOCUMENTS.map(d => d.evidence)]
  .map(item => [item.id, item])).values()];

export function EvidenceModal({ ref, evidence, onChange }: { onChange: (e: Evidence) => void; ref: Ref<HTMLDialogElement>; evidence: Evidence | null }) {
  const [zoom, setZoom] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setZoom(false);
    setFailed(false);
  }, [evidence]);

  const index = archive.findIndex(item => item.id === evidence?.id);
  const step = (delta: number) => onChange(archive[(index + delta + archive.length) % archive.length]);

  return (
    <Dialog ref={ref} onStep={step} titleId="judul-bukti" title={evidence?.title ?? 'Bukti'}>
      {evidence && (
        <>
          <div className="min-h-0 flex-1 overflow-auto bg-canvas p-3 sm:p-5" tabIndex={0} role="group" aria-label="Gambar bukti">
            {failed ? (
              <p role="alert" className="mx-auto max-w-[46ch] py-16 text-center">
                Gambar “{evidence.title}” gagal dimuat. Coba buka berkas aslinya lewat tautan di bawah.
              </p>
            ) : (
              <div onErrorCapture={() => setFailed(true)} className={zoom ? 'w-max' : 'flex justify-center'}>
                <Img
                  key={evidence.id}
                  photo={evidence.photo}
                  eager
                  sizes="(min-width: 64rem) 60rem, 94vw"
                  className={zoom ? 'h-auto w-[max(90rem,180vw)] max-w-none' : 'h-auto max-h-[66dvh] w-auto max-w-full object-contain'}
                />
              </div>
            )}
          </div>
          <div className="max-h-[42dvh] shrink-0 overflow-auto border-t border-hair px-5 py-3">
            <div className="flex flex-wrap items-center gap-x-4">
              <button className="link" type="button" onClick={() => step(-1)}>Sebelumnya</button>
              <span className="meta">{index + 1} / {archive.length}</span>
              <button className="link" type="button" onClick={() => step(1)}>Berikutnya</button>
            </div>
            <p className="meta max-w-[72ch]">
              {evidence.caption} {evidence.status}
              {evidence.claimIds.length > 0 && <> Mendukung: {evidence.claimIds.map((id) => CLAIMS[id].text).join('; ')}.</>}
            </p>
            <div className="flex flex-wrap gap-x-6">
              {!failed && (
                <button type="button" className="link" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
                  {zoom ? 'Sesuaikan layar' : 'Perbesar'} {zoom ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}
                </button>
              )}
              <a className="link" href={asset(`assets/${evidence.source}`)} target="_blank" rel="noreferrer">
                Buka berkas asli <ArrowUpRight aria-hidden="true" /><span className="sr-only">(tab baru)</span>
              </a>
            </div>
          </div>
        </>
      )}
    </Dialog>
  );
}
