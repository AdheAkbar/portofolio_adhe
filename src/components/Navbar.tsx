import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { SECTIONS } from '../data/portfolioData';
import { useUi } from '../lib/ui';

const MAIN = SECTIONS.filter((s) => s.main);

function useActiveSection() {
  const progress = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('hero');
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = 'hero';
      let nearest = -Infinity;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (!el || !el.getClientRects().length) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= line && top >= nearest) {
          nearest = top;
          current = id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'kontak';
      const range = document.documentElement.scrollHeight - innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / (range || 1)))})`;
      setActive(current);
    };
    let frame = 0;
    const queue = () => { frame ||= requestAnimationFrame(() => { frame = 0; update(); }); };
    const header = progress.current!.parentElement!;
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
      queue();
    });
    observer.observe(header);
    observer.observe(document.body);
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--header-height');
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);
  return { active, progress };
}

export function Navbar() {
  const { openCv } = useUi();
  const { active, progress } = useActiveSection();
  const tocRef = useRef<HTMLElement>(null);
  // Section pendamping menyalakan menu utama terdekat di atasnya.
  const activeIndex = SECTIONS.findIndex((s) => s.id === active);
  const activeMain = ['kontak', 'cv-lengkap'].includes(active) ? active : [...SECTIONS.slice(0, activeIndex + 1)].reverse().find((s) => s.main)?.id;

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a href="#hero" className="inline-flex min-h-11 items-center text-[1.0625rem] font-extrabold tracking-tight whitespace-nowrap"><span className="brand-monogram" aria-hidden="true">A</span><span className="max-sm:sr-only">M. Adhe Akbar</span></a>

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex flex-wrap">
            {MAIN.map(({ id, nav }) => (
              <li key={id}><a href={`#${id}`} className="nav-link" aria-current={activeMain === id ? 'location' : undefined}>{nav}</a></li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" className="btn min-h-11 bg-sun px-4 py-2 text-ink hover:bg-ink hover:text-white" onClick={openCv}>Lihat CV</button>
          <a href="#kontak" className="btn btn-ink" aria-current={active === 'kontak' ? 'location' : undefined}>Kontak</a>
          <button type="button" popoverTarget="daftar-isi" className="btn btn-line min-h-11 px-3 py-2"><Menu size={20} aria-hidden="true" /> <span className="sr-only">Isi</span><span className="sr-only"> halaman</span></button>
        </div>
      </div>

      <nav ref={tocRef} id="daftar-isi" popover="auto" className="toc" aria-label="Daftar isi halaman">
        <ul>
          {SECTIONS.map(({ id, nav }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => tocRef.current?.hidePopover()}>
                {nav}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="progress" aria-hidden="true" ref={progress} />
    </header>
  );
}
