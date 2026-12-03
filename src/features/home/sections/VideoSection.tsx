import IntroVideoPlayer from "@/features/intro-video/IntroVideoPlayer";
import type { HomeContent } from "../content";

/** Vídeo de presentación (90 s). Reutiliza el reproductor existente: carga diferida y reproducción al verse. */
export default function VideoSection({ content }: { content: HomeContent }) {
  const { video } = content;
  return (
    <section className="hm-section hm-section--tight bg-white" id="video" aria-labelledby="intro-video-title">
      <div className="container">
        <div className="hm-video__head hm-rv">
          <h2 id="intro-video-title" className="hm-h2">
            {video.title}
          </h2>
          <p className="hm-lead">{video.lead}</p>
        </div>
        <IntroVideoPlayer content={video.player} />
      </div>
    </section>
  );
}
