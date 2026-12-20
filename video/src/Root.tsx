import { Composition, Folder } from 'remotion';
import { IntroVideo } from './intro/IntroVideo';
import { CinematicDemo, CleanDemo, EnergeticDemo } from './intro/styles';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 60 dtk × 30 fps. Kalau SCENES.end di config.ts diubah, ubah juga durasinya di sini. */}
      <Composition id="KenalinGueAdhe" component={IntroVideo} durationInFrames={1800} fps={30} width={1080} height={1920} />
      <Folder name="Gaya">
        <Composition id="Gaya1-Clean" component={CleanDemo} durationInFrames={180} fps={30} width={1080} height={1920} />
        <Composition id="Gaya2-Energetic" component={EnergeticDemo} durationInFrames={180} fps={30} width={1080} height={1920} />
        <Composition id="Gaya3-Cinematic" component={CinematicDemo} durationInFrames={180} fps={30} width={1080} height={1920} />
      </Folder>
    </>
  );
};
