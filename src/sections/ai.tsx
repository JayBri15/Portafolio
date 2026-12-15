import { useRef, useState, type ChangeEvent } from "react";
import { aiTools } from "../data/portfolio";
import { Icon } from "../components/icons";

const showcaseItems = [
  {
    type: "image",
    title: "Galería de imágenes",
    src: "/Galer%C3%ADa%20de%20im%C3%A1genes%20ne%C3%B3n%20celeste.png",
  },
  {
    type: "video",
    title: "Video",
    src: "/Ejemplo%20de%20video.mp4",
  },
  {
    type: "audio",
    title: "Voz",
    src: "/Ejemplo_ElevenLabs.mp3",
  },
  {
    type: "gif",
    title: "Recursos animados",
    src: "/Recursos%20animados%20en%20ne%C3%B3n.gif",
  },
] as const;

function formatAudioTime(seconds: number) {
  const safeSeconds = Number.isFinite(seconds) ? Math.floor(seconds) : 0;
  return `${Math.floor(safeSeconds / 60)}:${String(safeSeconds % 60).padStart(2, "0")}`;
}

function AudioPlayer({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    if (audio.ended) audio.currentTime = 0;
    try {
      await audio.play();
      setIsPlaying(true);
      setError("");
    } catch {
      setIsPlaying(false);
      setError("No se pudo reproducir el audio.");
    }
  };

  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => {
    const time = Number(event.currentTarget.value);
    if (audioRef.current) audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="ai-audio-player">
      <audio
        ref={audioRef}
        className="ai-audio-element"
        src={src}
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onEnded={(event) => {
          setIsPlaying(false);
          setCurrentTime(event.currentTarget.duration);
        }}
        onError={() => {
          setIsPlaying(false);
          setError("No se pudo cargar el audio.");
        }}
      />
      <button
        className="ai-audio-play"
        type="button"
        aria-label={isPlaying ? "Pausar voz" : "Reproducir voz"}
        aria-pressed={isPlaying}
        onClick={togglePlayback}
      >
        <Icon name={isPlaying ? "pause" : "play"} />
      </button>
      <div className="ai-audio-controls">
        <span className="ai-audio-title" role="status" aria-live="polite">
          {error || "Voz"}
        </span>
        <div className="ai-audio-timeline">
          <input
            className="ai-audio-progress"
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={currentTime}
            disabled={!duration}
            aria-label="Progreso de la voz"
            aria-valuetext={`${formatAudioTime(currentTime)} de ${formatAudioTime(duration)}`}
            onChange={handleSeek}
            style={{
              background: `linear-gradient(to right, #60a5fa ${progress}%, rgb(148 163 184 / 25%) ${progress}%)`,
            }}
          />
          <span className="ai-audio-time">
            {formatAudioTime(currentTime)} / {formatAudioTime(duration)}
          </span>
        </div>
      </div>
    </div>
  );
}

/** Presenta las herramientas de IA y los formatos que se exploran con ellas. */
export function AI() {
  return (
    <section className="section section-ai" aria-labelledby="ai-title">
      <div className="container ai-grid">
        <div className="ai-copy reveal">
          <p className="eyebrow">03 / Nuevas posibilidades</p>
          <h2 className="section-title" id="ai-title">La IA aporta<br />a la <span>creatividad.</span></h2>
          <p>
            Incorporo herramientas de IA generativa a mi proceso creativo para explorar
            posibilidades visuales, crear recursos audiovisuales y complementar producciones multimedia.
          </p>
          <div className="tool-chips" aria-label="Herramientas de IA utilizadas">
            {aiTools.map((tool) => <span key={tool}>{tool}</span>)}
          </div>
        </div>
        <div className="ai-showcase reveal">
          <div className="ai-showcase-heading"><span>LABORATORIO VISUAL</span><span>EN EXPLORACIÓN</span></div>
          <div className="ai-showcase-grid">
            {showcaseItems.map((item, index) => (
              <div
                className={`ai-placeholder ai-placeholder-${index + 1}`}
                key={item.type}
              >
                {item.type === "image" || item.type === "gif" ? (
                  <img className="ai-media" src={item.src} alt={item.title} loading="lazy" />
                ) : item.type === "video" ? (
                  <video
                    className="ai-media"
                    src={item.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label={`${item.title} (sin audio)`}
                  />
                ) : (
                  <AudioPlayer src={item.src} />
                )}
                {item.type !== "audio" && <span className="ai-media-label">{item.title}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}