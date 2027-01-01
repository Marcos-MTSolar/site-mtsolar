import { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import type { Post } from '../content/posts';
import CoverArt from './CoverArt';

function VideoDialog({ post, onClose }: { post: Post; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={post.title}
      onCancel={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto max-h-none max-w-none bg-transparent backdrop:bg-dark/90"
    >
      <button type="button" onClick={onClose} className="mb-3 ml-auto flex items-center gap-2 rounded-lg px-2 py-1 font-semibold text-white">
        Fechar <X size={22} aria-hidden="true" />
      </button>
      <video
        src={post.video}
        poster={post.poster}
        controls
        autoPlay
        playsInline
        className="aspect-[9/16] h-[min(82dvh,calc((100vw-2.5rem)*16/9))] rounded-xl bg-black"
      />
    </dialog>
  );
}

/** Capa vertical (9:16). Com `post.video` ela toca o vídeo; sem ele, leva ao texto e avisa que o vídeo vem aí. */
export default function VideoCover({ post }: { post: Post }) {
  const [isPlaying, setIsPlaying] = useState(false);
  if (!post.cover) return null;

  const art = (
    <>
      {post.poster ? (
        <img src={post.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <>
          <span className="absolute inset-x-0 top-0 p-[8cqw]">
            <span className="block text-[14cqw] font-extrabold leading-none tracking-tight text-secondary">{post.cover.headline}</span>
            <span className="mt-[4%] block text-[8cqw] font-semibold leading-snug">{post.cover.question}</span>
          </span>
          <span className="absolute inset-x-0 bottom-[22cqw]"><CoverArt art={post.cover.art} /></span>
        </>
      )}
      <span className="absolute inset-x-0 bottom-0 flex items-center gap-[4cqw] bg-dark px-[6cqw] py-[3.5cqw] text-[8cqw] leading-tight font-semibold">
        <span className={`flex h-[15cqw] w-[15cqw] shrink-0 items-center justify-center rounded-full ${post.video ? 'bg-secondary text-dark' : 'border-2 border-white/70 text-white'}`}>
          <Play className="ml-[6%] h-[45%] w-[45%] fill-current" aria-hidden="true" />
        </span>
        {post.video ? 'Assistir ao vídeo' : 'Vídeo em breve'}
      </span>
    </>
  );
  const className = '@container relative block aspect-[9/16] w-full overflow-hidden rounded-xl bg-primary text-left text-white';

  if (!post.video) {
    // O título logo ao lado já leva ao texto; a capa repete o link só para quem clica nela.
    return <a href={`/novidades/${post.slug}`} className={className} tabIndex={-1} aria-hidden="true">{art}</a>;
  }

  return (
    <>
      <button type="button" onClick={() => setIsPlaying(true)} aria-label={`Assistir ao vídeo: ${post.title}`} className={className}>{art}</button>
      {isPlaying && <VideoDialog post={post} onClose={() => setIsPlaying(false)} />}
    </>
  );
}
