import { Audio, Video } from '@remotion/media';
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, Track, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ASSETS,
  CLOSING_LABELS_FROM,
  COMPARE,
  HOOK_KICKER,
  HOOK_SNIPPET_SEC,
  INTRO_CUES,
  SCENES,
  SENTENCE,
  STYLES,
  SUBTITLES,
  SUBTITLE_STYLE,
  type StyleKey,
} from './config';
import { CinematicDemo, clamp, DEMOS, FONTS, StyleLabel } from './styles';

const outExpo = Easing.bezier(0.16, 1, 0.3, 1);
const ORDER: StyleKey[] = ['clean', 'energetic', 'cinematic'];

/** Detik absolut di video (Sequence-nya mulai di `fromSec`). */
const useAbsSec = (fromSec = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps + fromSec;
};

// ---------- Wajah: satu rekaman kontinu, berpindah antara layar penuh dan PiP ----------
const FULL = { x: 0, y: 0, w: 1080, h: 1920, r: 0 };
const PIP = { x: 790, y: 130, w: 230, h: 230, r: 115 };

const Face = () => {
  const t = useAbsSec();
  const { fps } = useVideoConfig();
  const keys = [0, SCENES.clean, SCENES.clean + 0.45, SCENES.closing, SCENES.closing + 0.45];
  const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  const at = (k: keyof typeof FULL) => interpolate(t, keys, [FULL[k], FULL[k], PIP[k], PIP[k], FULL[k]], ease);
  const isFull = at('w') > 1000;
  // zoom kecil untuk menekankan "lihat bedanya" dan pertanyaan penutup
  const zoom =
    t < SCENES.intro
      ? interpolate(t, [4.2, SCENES.hookSnippets], [1, 1.08], clamp)
      : interpolate(t, [CLOSING_LABELS_FROM, SCENES.end - 2], [1, 1.06], clamp);
  const media = { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', scale: zoom } as const;
  return (
    <div
      style={{
        position: 'absolute',
        left: at('x'),
        top: at('y'),
        width: at('w'),
        height: at('h'),
        borderRadius: at('r'),
        overflow: 'hidden',
        zIndex: isFull ? 0 : 5,
        boxShadow: isFull ? 'none' : '0 0 0 6px rgba(255,255,255,0.9), 0 12px 40px rgba(0,0,0,0.45)',
        backgroundColor: '#222',
      }}
    >
      {ASSETS.footage ? (
        <Video src={staticFile(ASSETS.footage)} trimBefore={ASSETS.footageTrimStartSec * fps} style={media} />
      ) : (
        <>
          <Img src={staticFile(ASSETS.placeholderPhoto)} style={media} />
          {isFull && (
            <div
              style={{
                position: 'absolute',
                top: 60,
                left: 60,
                right: 60,
                padding: '18px 26px',
                border: '3px dashed rgba(255,255,255,0.85)',
                borderRadius: 18,
                backgroundColor: 'rgba(0,0,0,0.55)',
                color: '#fff',
                fontFamily: FONTS.mono,
                fontSize: 30,
                lineHeight: 1.35,
              }}
            >
              PLACEHOLDER — rekaman wajah belum ada.
              <br />
              Isi ASSETS.footage di src/intro/config.ts
            </div>
          )}
        </>
      )}
    </div>
  );
};

// ---------- Hook ----------
const HookKicker = () => {
  const t = useAbsSec();
  return (
    <AbsoluteFill style={{ alignItems: 'center' }}>
      <div
        style={{
          marginTop: 250,
          padding: '14px 30px',
          borderRadius: 999,
          backgroundColor: 'rgba(0,0,0,0.6)',
          color: '#fff',
          fontFamily: FONTS.sans,
          fontWeight: 600,
          fontSize: 44,
          opacity: interpolate(t, [0.2, 0.6], [0, 1], clamp),
        }}
      >
        {HOOK_KICKER}
      </div>
    </AbsoluteFill>
  );
};

/** Cuplikan cepat: titik paling "kebaca" dari tiap gaya. */
const SNIPPET_OFFSET: Record<StyleKey, number> = { clean: 1.8, energetic: 1.3, cinematic: 3.6 };

const HookSnippet = ({ styleKey }: { styleKey: StyleKey }) => {
  const Demo = DEMOS[styleKey];
  return (
    <AbsoluteFill>
      <Demo offsetSec={SNIPPET_OFFSET[styleKey]} />
      <StyleLabel styleKey={styleKey} instant />
    </AbsoluteFill>
  );
};

// ---------- Kenalan: peragaan kapan / gerakan / durasi ----------
const IntroDemo = () => {
  const t = useAbsSec(SCENES.intro);
  const c = INTRO_CUES;
  const appear = interpolate(t, [c.kapan, c.kapan + 0.25], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const gone = interpolate(t, [c.durasiEnd, c.durasiEnd + 0.25], [1, 0], clamp);
  const holdSec = c.durasiEnd - c.durasi;
  const tag =
    t < c.gerakan ? `muncul @ ${c.kapan.toFixed(2)} dtk` : t < c.durasi ? 'gerakan' : `bertahan ${holdSec.toFixed(1)} dtk`;
  return (
    <AbsoluteFill>
      {/* lower-third nama */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 1120,
          opacity: interpolate(t, [c.nameTagFrom, c.nameTagFrom + 0.3, c.nameTagTo - 0.3, c.nameTagTo], [0, 1, 1, 0], clamp),
          translate: `${interpolate(t, [c.nameTagFrom, c.nameTagFrom + 0.4], [-40, 0], { ...clamp, easing: outExpo })}px 0px`,
        }}
      >
        <div style={{ fontFamily: FONTS.sans, fontWeight: 800, fontSize: 76, color: '#fff', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
          Adhe Akbar
        </div>
        <div style={{ marginTop: 6, height: 6, width: 160, backgroundColor: STYLES.energetic.fg }} />
      </div>

      {/* teks demo */}
      <div
        style={{
          position: 'absolute',
          top: 1040,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: Math.min(appear, gone),
          scale: interpolate(appear, [0, 1], [0.8, 1]),
          translate: `${interpolate(t, [c.gerakan, c.gerakan + 0.45, c.gerakan + 0.95, c.gerakan + 1.3], [0, -200, 200, 0], {
            ...clamp,
            easing: Easing.inOut(Easing.sin),
          })}px ${interpolate(t, [c.gerakan, c.gerakan + 0.65, c.gerakan + 1.3], [0, -60, 0], clamp)}px`,
        }}
      >
        <div
          style={{
            marginBottom: 14,
            padding: '8px 20px',
            borderRadius: 10,
            backgroundColor: STYLES.energetic.fg,
            color: '#111',
            fontFamily: FONTS.mono,
            fontWeight: 700,
            fontSize: 34,
          }}
        >
          {tag}
        </div>
        <div
          style={{
            padding: '22px 44px',
            borderRadius: 22,
            backgroundColor: '#fff',
            color: '#111',
            fontFamily: FONTS.sans,
            fontWeight: 800,
            fontSize: 84,
            boxShadow: '0 16px 50px rgba(0,0,0,0.35)',
          }}
        >
          {SENTENCE.lead} {SENTENCE.name}
        </div>
        {/* bar durasi */}
        <div style={{ marginTop: 18, width: 520, height: 14, borderRadius: 7, backgroundColor: 'rgba(255,255,255,0.35)' }}>
          <div
            style={{
              height: '100%',
              borderRadius: 7,
              backgroundColor: STYLES.energetic.fg,
              width: `${interpolate(t, [c.durasi, c.durasiEnd], [0, 100], clamp)}%`,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Tiga gaya ----------
const StyleScene = ({ styleKey }: { styleKey: StyleKey }) => {
  const Demo = DEMOS[styleKey];
  return (
    <AbsoluteFill>
      <Demo />
      <StyleLabel styleKey={styleKey} />
    </AbsoluteFill>
  );
};

// ---------- Proses: perbandingan jeda + kode ----------
const CompareRun = ({ label, nameDelaySec }: { label: string; nameDelaySec: number }) => {
  const t = useAbsSec();
  const total = COMPARE.runSec;
  const lead = 0.3;
  const pct = (sec: number) => `${((lead + sec) / total) * 100}%`;
  return (
    <AbsoluteFill>
      <CinematicDemo startSec={lead} nameDelaySec={nameDelaySec} />
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 80,
          fontFamily: FONTS.sans,
          fontWeight: 800,
          fontSize: 54,
          color: '#fff',
          opacity: interpolate(t, [0, 0.2], [0, 1], clamp),
        }}
      >
        {label}
      </div>
      {/* timeline: kapan "Kenalin," dan nama muncul */}
      <div style={{ position: 'absolute', top: 1400, left: 160, right: 160, height: 90 }}>
        <div style={{ position: 'absolute', top: 40, left: 0, right: 0, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.25)' }} />
        {[
          { at: 0, text: 'Kenalin,' },
          { at: nameDelaySec, text: 'nama' },
        ].map((m) => (
          <div key={m.text} style={{ position: 'absolute', left: pct(m.at), top: 0, translate: '-50% 0px', textAlign: 'center' }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 26, color: STYLES.cinematic.accent }}>{m.text}</div>
            <div style={{ margin: '6px auto 0', width: 18, height: 18, borderRadius: 9, backgroundColor: STYLES.cinematic.accent }} />
          </div>
        ))}
        <div
          style={{
            position: 'absolute',
            top: 22,
            width: 4,
            height: 46,
            backgroundColor: '#fff',
            left: `${interpolate(t, [0, total], [0, 100], clamp)}%`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const CodeCard = () => {
  const t = useAbsSec(COMPARE.codeCard);
  const typed = t >= COMPARE.codeCard + 1.2;
  const showLogos = interpolate(t, [COMPARE.logos, COMPARE.logos + 0.4], [0, 1], clamp);
  const line = { fontFamily: FONTS.mono, fontSize: 38, lineHeight: 1.6, whiteSpace: 'pre' } as const;
  return (
    <AbsoluteFill style={{ backgroundColor: '#0d0d0f', justifyContent: 'center', alignItems: 'center' }}>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontWeight: 800,
          fontSize: 72,
          color: '#fff',
          marginBottom: 50,
          opacity: interpolate(t, [COMPARE.codeCard, COMPARE.codeCard + 0.4], [0, 1], clamp),
        }}
      >
        Diatur di Remotion
      </div>
      <div
        style={{
          width: 920,
          padding: '36px 44px',
          borderRadius: 24,
          backgroundColor: '#17171b',
          border: '2px solid #2a2a31',
          color: '#d8d8e0',
          scale: interpolate(t, [COMPARE.codeCard, COMPARE.codeCard + 0.5], [0.94, 1], { ...clamp, easing: outExpo }),
        }}
      >
        <div style={{ ...line, color: '#6f6f7d' }}>{'// src/intro/config.ts'}</div>
        <div style={line}>{'cinematic: {'}</div>
        <div style={{ ...line, backgroundColor: typed ? 'rgba(200,164,106,0.18)' : 'transparent', borderRadius: 8 }}>
          {'  nameDelaySec: '}
          <span style={{ color: STYLES.cinematic.accent, fontWeight: 700 }}>
            {typed ? STYLES.cinematic.nameDelaySec : COMPARE.nameDelayA}
          </span>
          {','}
        </div>
        <div style={line}>{`  nameFadeSec: ${STYLES.cinematic.nameFadeSec},`}</div>
        <div style={line}>{`  pushIn: ${STYLES.cinematic.pushIn},`}</div>
        <div style={line}>{'}'}</div>
      </div>
      <div style={{ marginTop: 60, display: 'flex', alignItems: 'center', gap: 28, opacity: showLogos }}>
        <div style={{ fontFamily: FONTS.sans, fontWeight: 800, fontSize: 52, color: '#fff' }}>Remotion</div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 52, color: '#777' }}>×</div>
        <Img src={staticFile(ASSETS.claudeLogo)} style={{ width: 64, height: 64 }} />
        <div style={{ fontFamily: FONTS.sans, fontWeight: 800, fontSize: 52, color: '#fff' }}>Claude Code</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Penutup ----------
const ClosingLabels = () => {
  const t = useAbsSec(SCENES.closing);
  return (
    <AbsoluteFill style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-start', gap: 24, paddingTop: 1060 }}>
      {ORDER.map((k, i) => {
        const s = STYLES[k];
        const p = interpolate(t, [CLOSING_LABELS_FROM + i * 0.25, CLOSING_LABELS_FROM + i * 0.25 + 0.4], [0, 1], {
          ...clamp,
          easing: Easing.out(Easing.back(1.5)),
        });
        const font = k === 'clean' ? FONTS.sans : k === 'energetic' ? FONTS.punch : FONTS.serif;
        return (
          <div
            key={k}
            style={{
              width: 300,
              height: 300,
              borderRadius: 28,
              backgroundColor: s.bg,
              border: `4px solid ${s.accent}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              opacity: p,
              scale: interpolate(p, [0, 1], [0.6, 1]),
              boxShadow: '0 16px 40px rgba(0,0,0,0.4)',
            }}
          >
            <div style={{ fontFamily: FONTS.sans, fontWeight: 800, fontSize: 120, lineHeight: 1, color: s.accent }}>{s.number}</div>
            <div
              style={{
                marginTop: 16,
                fontFamily: font,
                fontSize: 48,
                fontStyle: k === 'cinematic' ? 'italic' : 'normal',
                fontWeight: k === 'clean' ? 600 : 400,
                textTransform: k === 'energetic' ? 'uppercase' : 'none',
                color: k === 'clean' ? s.fg : '#fff',
              }}
            >
              {s.label}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Subtitle ----------
const Subtitles = () => {
  const t = useAbsSec();
  const cur = SUBTITLES.find((s) => t >= s.start && t < s.end);
  if (!cur) return null;
  const st = SUBTITLE_STYLE;
  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: st.bottomPx, zIndex: 10 }}>
      <div
        style={{
          maxWidth: 920,
          padding: '14px 28px',
          borderRadius: 16,
          backgroundColor: st.boxColor,
          color: st.color,
          fontFamily: FONTS.sans,
          fontWeight: 800,
          fontSize: st.fontSize,
          lineHeight: 1.2,
          textAlign: 'center',
          opacity: interpolate(t, [cur.start, cur.start + 0.1], [0, 1], clamp),
          translate: `0px ${interpolate(t, [cur.start, cur.start + 0.15], [12, 0], clamp)}px`,
        }}
      >
        {cur.text}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Komposisi utama ----------
export const IntroVideo = () => {
  const { fps } = useVideoConfig();
  const sec = (s: number) => Math.round(s * fps);
  const span = (a: number, b: number) => ({ from: sec(a), durationInFrames: sec(b) - sec(a) });
  const whooshAt = [SCENES.hookSnippets, SCENES.clean, SCENES.energetic, SCENES.cinematic, SCENES.process, SCENES.closing];
  const snip = (i: number) => SCENES.hookSnippets + i * HOOK_SNIPPET_SEC;

  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Face />

      <Track name="Adegan">
        <Sequence name="Hook: kicker" {...span(0, SCENES.hookSnippets)}>
          {HOOK_KICKER ? <HookKicker /> : null}
        </Sequence>
        <Sequence name="Hook: cuplikan 1" {...span(snip(0), snip(1))}>
          <HookSnippet styleKey="clean" />
        </Sequence>
        <Sequence name="Hook: cuplikan 2" {...span(snip(1), snip(2))}>
          <HookSnippet styleKey="energetic" />
        </Sequence>
        <Sequence name="Hook: cuplikan 3" {...span(snip(2), SCENES.intro)}>
          <HookSnippet styleKey="cinematic" />
        </Sequence>
        <Sequence name="Kenalan + demo timing" {...span(SCENES.intro, SCENES.clean)}>
          <IntroDemo />
        </Sequence>
        <Sequence name="1 Clean" {...span(SCENES.clean, SCENES.energetic)}>
          <StyleScene styleKey="clean" />
        </Sequence>
        <Sequence name="2 Energetic" {...span(SCENES.energetic, SCENES.cinematic)}>
          <StyleScene styleKey="energetic" />
        </Sequence>
        <Sequence name="3 Cinematic" {...span(SCENES.cinematic, SCENES.process)}>
          <StyleScene styleKey="cinematic" />
        </Sequence>
        <Sequence name="Hook proses" {...span(SCENES.process, COMPARE.runA)}>
          <AbsoluteFill style={{ backgroundColor: STYLES.cinematic.bg }} />
        </Sequence>
        <Sequence name="Banding A: langsung" {...span(COMPARE.runA, COMPARE.runB)}>
          <CompareRun label="A · langsung" nameDelaySec={COMPARE.nameDelayA} />
        </Sequence>
        <Sequence name="Banding B: pakai jeda" {...span(COMPARE.runB, COMPARE.codeCard)}>
          <CompareRun label={`B · jeda ${COMPARE.nameDelayB} dtk`} nameDelaySec={COMPARE.nameDelayB} />
        </Sequence>
        <Sequence name="Kode Remotion" {...span(COMPARE.codeCard, SCENES.closing)}>
          <CodeCard />
        </Sequence>
        <Sequence name="Penutup: pilihan" {...span(SCENES.closing, SCENES.end)}>
          <ClosingLabels />
        </Sequence>
      </Track>

      <Subtitles />

      {ASSETS.music ? <Audio src={staticFile(ASSETS.music)} volume={ASSETS.musicVolume} /> : null}
      {ASSETS.whoosh
        ? whooshAt.map((s) => (
            <Sequence key={s} name="SFX whoosh" from={sec(s) - 4} layout="none">
              <Audio src={staticFile(ASSETS.whoosh!)} volume={ASSETS.whooshVolume} />
            </Sequence>
          ))
        : null}
    </AbsoluteFill>
  );
};
