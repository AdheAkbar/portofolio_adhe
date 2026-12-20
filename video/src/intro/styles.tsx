import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadAnton } from '@remotion/google-fonts/Anton';
import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';
import { SENTENCE, STYLES, type StyleKey } from './config';

export const FONTS = {
  sans: loadInter('normal', { weights: ['400', '600', '800'], subsets: ['latin'] }).fontFamily,
  punch: loadAnton('normal', { weights: ['400'], subsets: ['latin'] }).fontFamily,
  serif: loadPlayfair('normal', { weights: ['400', '600'], subsets: ['latin'] }).fontFamily,
  mono: loadMono('normal', { weights: ['400', '700'], subsets: ['latin'] }).fontFamily,
};

export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const outExpo = Easing.bezier(0.16, 1, 0.3, 1);

/** Waktu lokal (detik) di dalam Sequence, plus offset untuk cuplikan. */
const useSec = (offsetSec: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps + offsetSec;
};

// ---------- 1. CLEAN: masuk pelan, lalu diam supaya terbaca ----------
export const CleanDemo = ({ offsetSec = 0 }: { offsetSec?: number }) => {
  const s = STYLES.clean;
  const t = useSec(offsetSec) - s.startSec;
  return (
    <AbsoluteFill style={{ backgroundColor: s.bg, justifyContent: 'center', alignItems: 'center' }}>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontWeight: 600,
          fontSize: 120,
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          color: s.fg,
          textAlign: 'center',
          opacity: interpolate(t, [0, s.enterSec], [0, 1], { ...clamp, easing: outExpo }),
          translate: `0px ${interpolate(t, [0, s.enterSec], [s.risePx, 0], { ...clamp, easing: outExpo })}px`,
        }}
      >
        {SENTENCE.lead}
        <br />
        <span style={{ color: s.accent }}>{SENTENCE.name}</span>
      </div>
      <div
        style={{
          marginTop: 48,
          height: 4,
          borderRadius: 2,
          backgroundColor: s.accent,
          width: interpolate(t, [s.enterSec * 0.7, s.enterSec + 0.8], [0, 260], { ...clamp, easing: outExpo }),
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- 2. ENERGETIC: per kata, mengikuti ketukan ----------
export const EnergeticDemo = ({ offsetSec = 0 }: { offsetSec?: number }) => {
  const s = STYLES.energetic;
  const raw = useSec(offsetSec) - s.startSec;
  const t = raw < 0 ? raw : raw % s.loopSec;
  const beat = 60 / s.bpm;
  const words = [SENTENCE.lead, ...SENTENCE.name.split(' ')];
  return (
    <AbsoluteFill style={{ backgroundColor: s.bg, justifyContent: 'center', alignItems: 'center', gap: 6 }}>
      {words.map((w, i) => {
        const hit = t - i * beat;
        return (
          <div
            key={i}
            style={{
              position: 'relative',
              fontFamily: FONTS.punch,
              fontSize: i === words.length - 1 ? 260 : 190,
              lineHeight: 0.95,
              textTransform: 'uppercase',
              color: i === words.length - 1 ? s.fg : '#FFFFFF',
              opacity: hit >= 0 ? 1 : 0,
              scale: interpolate(hit, [0, 0.14], [1.7, 1], { ...clamp, easing: Easing.out(Easing.back(2)) }),
              rotate: `${i % 2 === 0 ? -3 : 2.5}deg`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: '18% -24px 12% -24px',
                backgroundColor: s.accent,
                zIndex: -1,
                scale: `${interpolate(hit, [0, 0.1], [0, 1], clamp)} 1`,
                transformOrigin: 'left center',
              }}
            />
            {w}
          </div>
        );
      })}
      {/* indikator ketukan */}
      <div style={{ position: 'absolute', bottom: 520, display: 'flex', gap: 18 }}>
        {words.map((_, i) => (
          <div
            key={i}
            style={{
              width: 22,
              height: 22,
              borderRadius: 11,
              backgroundColor: t >= i * beat ? s.fg : 'rgba(255,255,255,0.18)',
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3. CINEMATIC: tahan, baru nama muncul ----------
export const CinematicDemo = ({
  offsetSec = 0,
  startSec = STYLES.cinematic.startSec,
  nameDelaySec = STYLES.cinematic.nameDelaySec,
}: {
  offsetSec?: number;
  startSec?: number;
  nameDelaySec?: number;
}) => {
  const s = STYLES.cinematic;
  const t = useSec(offsetSec) - startSec;
  const n = t - nameDelaySec;
  return (
    <AbsoluteFill style={{ backgroundColor: s.bg, justifyContent: 'center', alignItems: 'center' }}>
      <div
        style={{
          textAlign: 'center',
          color: s.fg,
          fontFamily: FONTS.serif,
          scale: interpolate(t, [0, nameDelaySec + s.nameFadeSec + 3], [1, s.pushIn], clamp),
        }}
      >
        <div
          style={{
            fontSize: 64,
            letterSpacing: '0.42em',
            marginRight: '-0.42em',
            textTransform: 'uppercase',
            opacity: interpolate(t, [0, 0.9], [0, 0.85], clamp),
          }}
        >
          {SENTENCE.lead}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 150,
            fontStyle: 'italic',
            fontWeight: 400,
            opacity: interpolate(n, [0, s.nameFadeSec], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }),
            filter: `blur(${interpolate(n, [0, s.nameFadeSec], [14, 0], clamp)}px)`,
            translate: `0px ${interpolate(n, [0, s.nameFadeSec], [16, 0], { ...clamp, easing: outExpo })}px`,
          }}
        >
          {SENTENCE.name}
        </div>
        <div
          style={{
            margin: '40px auto 0',
            height: 2,
            backgroundColor: s.accent,
            width: interpolate(n, [s.nameFadeSec * 0.5, s.nameFadeSec + 0.8], [0, 220], { ...clamp, easing: outExpo }),
          }}
        />
      </div>
      {/* letterbox */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 400, backgroundColor: '#000' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 400, backgroundColor: '#000' }} />
    </AbsoluteFill>
  );
};

export const DEMOS = { clean: CleanDemo, energetic: EnergeticDemo, cinematic: CinematicDemo };

/** Label "1 Clean" / "2 Energetic" / "3 Cinematic" di kiri atas. */
export const StyleLabel = ({ styleKey, instant = false }: { styleKey: StyleKey; instant?: boolean }) => {
  const s = STYLES[styleKey];
  const t = useSec(0);
  const p = instant ? 1 : interpolate(t, [0, 0.35], [0, 1], { ...clamp, easing: outExpo });
  const dark = styleKey !== 'clean';
  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 80,
        display: 'flex',
        alignItems: 'center',
        gap: 22,
        opacity: p,
        translate: `${(1 - p) * -40}px 0px`,
      }}
    >
      <div
        style={{
          width: 112,
          height: 112,
          borderRadius: 56,
          backgroundColor: s.accent,
          color: dark ? '#000' : '#fff',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: FONTS.sans,
          fontWeight: 800,
          fontSize: 64,
        }}
      >
        {s.number}
      </div>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontWeight: 800,
          fontSize: 52,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: dark ? '#fff' : s.fg,
        }}
      >
        {s.label}
      </div>
    </div>
  );
};
