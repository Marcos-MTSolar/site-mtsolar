import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { posts, type Post } from '../content/posts';
import VideoCover from '../components/VideoCover';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { contacts, whatsappUrl } from '../lib/contact';

export default function PostPage({ post }: { post: Post }) {
  useEffect(() => {
    document.title = `${post.title} | MT Solar`;
  }, [post]);

  const message = `Olá! Vim pelo site mtsolarpe.com.br, li sobre "${post.title}" e gostaria de tirar uma dúvida.`;
  const others = posts.filter((p) => p.slug !== post.slug);

  return (
    <article className="bg-white pt-[4.5rem]">
      <header className="bg-primary py-12 text-white md:py-16">
        <div className="wrap">
          <a href="/#novidades" className="inline-flex items-center gap-2 font-medium text-[#DCE3F1] hover:text-white">
            <ArrowLeft size={18} aria-hidden="true" /> Voltar para Novidades
          </a>
          <h1 className="mt-6 max-w-4xl text-3xl font-bold leading-[1.15] tracking-tight md:text-5xl">{post.title}</h1>
          <p className="mt-5 text-[#C3CCDF]">{post.tag}, {post.date}</p>
        </div>
      </header>

      <div className="wrap grid gap-14 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-20">
        <div className="max-w-[43rem] text-lg leading-relaxed">
          {post.video && <div className="mb-10 max-w-64 lg:hidden"><VideoCover post={post} /></div>}

          {post.body.map((block, i) => {
            if (block.type === 'h') return <h2 key={i} className="mb-3 mt-10 text-2xl font-bold tracking-tight text-primary">{block.text}</h2>;
            if (block.type === 'ul') {
              return (
                <ul key={i} className="mb-5 list-disc space-y-2 pl-6 marker:text-secondary">
                  {block.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              );
            }
            return <p key={i} className="mb-5">{block.text}</p>;
          })}

          <a href={whatsappUrl(contacts[0].number, message)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6">
            <WhatsAppIcon size={22} />
            Tirar dúvida no WhatsApp
          </a>

          <p className="mt-12 border-t border-line pt-6 text-base">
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
        </div>

        <aside>
          {/* Nesta página a capa só aparece quando há vídeo para tocar */}
          {post.video && <div className="mb-10 hidden lg:block"><VideoCover post={post} /></div>}
          <h2 className="text-lg font-bold text-primary">Leia também</h2>
          <ul className="mt-3 border-t border-line">
            {others.map((p) => (
              <li key={p.slug} className="border-b border-line">
                <a href={`/novidades/${p.slug}`} className="block py-4 font-medium leading-snug text-primary hover:underline">{p.title}</a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}
