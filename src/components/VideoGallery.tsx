import { asset } from '../lib/asset';
import { idx } from '../lib/ui';

type Clip = { file: string; title: string; text: string; duration: string };

function Feature({ clip, index }: { clip: Clip; index: number }) {
  const { file, title, text } = clip;
  return (
    <figure data-reveal style={idx(index)}>
      <video className="aspect-[9/16] w-full bg-ink object-cover" src={asset(`assets/video/${file}.mp4`)}
        poster={asset(`assets/video/${file}.webp`)} controls playsInline preload="none" aria-label={title} />
      <figcaption>
        <span className="clip-label">Video {String(index + 1).padStart(2, '0')} <time>{clip.duration}</time></span>
        <b>{title}</b>{text}
      </figcaption>
    </figure>
  );
}

export function VideoGallery({ videos }: { videos: Clip[] }) {
  return (
    <>
      <div className="features">
        {videos.slice(0, 3).map((clip, index) => <Feature key={clip.file} clip={clip} index={index} />)}
      </div>
      {videos.length > 3 && (
        <details className="tech" onToggle={event => {
          if (!event.currentTarget.open) event.currentTarget.querySelectorAll('video').forEach(video => video.pause());
        }}>
          <summary>Video lainnya ({videos.length - 3})</summary>
          <div className="features more">
            {videos.slice(3).map((clip, index) => <Feature key={clip.file} clip={clip} index={index + 3} />)}
          </div>
        </details>
      )}
    </>
  );
}
