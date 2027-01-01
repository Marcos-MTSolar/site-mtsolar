import { useEffect } from 'react';
import type { Post } from '../content/posts';

export default function PostPage({ post }: { post: Post }) {
  useEffect(() => {
    document.title = `${post.title} | MT Solar`;
  }, [post]);

  const message = `Olá! Vim pelo site mtsolarpe.com.br, li sobre "${post.title}" e gostaria de tirar uma dúvida.`;

  return (
    <article className="bg-white pt-36 pb-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <a href="/#novidades" className="font-bold text-primary hover:text-secondary">← Voltar para Novidades</a>

        <span className="block mt-10 text-xs font-black tracking-widest text-secondary uppercase">{post.tag} · {post.date}</span>
        <h1 className="text-3xl md:text-5xl font-black text-primary leading-tight mt-4 mb-10">{post.title}</h1>

        {post.body.map((block, i) => {
          if (block.type === 'h') return <h2 key={i} className="text-2xl font-black text-primary mt-10 mb-4">{block.text}</h2>;
          if (block.type === 'ul') {
            return (
              <ul key={i} className="list-disc pl-6 space-y-2 text-gray-600 text-lg mb-6 marker:text-secondary">
                {block.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            );
          }
          return <p key={i} className="text-gray-600 text-lg leading-relaxed mb-6">{block.text}</p>;
        })}

        <p className="text-sm text-gray-400 mt-10">
          Fontes:{' '}
          {post.sources.map((source, i) => (
            <span key={source.label}>
              {i > 0 && ', '}
              {source.url
                ? <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">{source.label}</a>
                : source.label}
            </span>
          ))}
          . Regras sujeitas a mudanças pela ANEEL e pelos municípios.
        </p>

        <a
          href={`https://wa.me/5581997003260?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex bg-[#25D366] text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-[#128C7E] transition-all"
        >
          Tirar dúvida no WhatsApp
        </a>
      </div>
    </article>
  );
}
