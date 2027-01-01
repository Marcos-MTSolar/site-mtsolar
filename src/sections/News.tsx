import SectionHeader from '../components/SectionHeader';
import VideoCover from '../components/VideoCover';
import { posts } from '../content/posts';

export default function News() {
  const videoPosts = posts.filter((post) => post.cover);
  const notices = posts.filter((post) => !post.cover);

  return (
    <section id="novidades" className="section bg-white">
      <div className="wrap">
        <SectionHeader label="Novidades" title="Fique por dentro" text="O que mudou na conta de luz e na energia solar em Pernambuco." />

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12">
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {videoPosts.map((post) => (
              <article key={post.slug} className="grid grid-cols-[10rem_1fr] gap-5 md:block">
                <VideoCover post={post} />
                <div className="md:mt-5">
                  <h3 className="text-lg font-bold leading-snug text-primary">
                    <a href={`/novidades/${post.slug}`} className="hover:underline">{post.title}</a>
                  </h3>
                  <p className="mt-2 hidden leading-relaxed sm:block">{post.summary}</p>
                  <a href={`/novidades/${post.slug}`} className="text-link mt-3 inline-block" aria-label={`Ler o texto: ${post.title}`}>Ler o texto</a>
                </div>
              </article>
            ))}
          </div>

          {notices.map((post) => (
            <article key={post.slug} className="self-start rounded-xl bg-primary p-7 text-white">
              <StreetLight />
              <p className="mt-6 font-medium text-secondary">{post.tag}</p>
              <h3 className="mt-2 text-xl font-bold leading-snug">
                <a href={`/novidades/${post.slug}`} className="hover:underline">{post.title}</a>
              </h3>
              <p className="mt-3 leading-relaxed text-[#DCE3F1]">{post.summary}</p>
              <a href={`/novidades/${post.slug}`} className="btn-primary mt-6" aria-label={`Ler o comunicado: ${post.title}`}>Ler o comunicado</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StreetLight() {
  return (
    <svg viewBox="0 0 250 120" aria-hidden="true" className="block w-full max-w-72">
      <path d="M95 34 30 112h130z" fill="#F5A623" opacity=".28" />
      <path d="M0 112h250" stroke="#8FA6DA" strokeWidth="3" />
      <path d="M200 112V26c0-10-6-14-16-14h-68" fill="none" stroke="#C9D4EE" strokeWidth="6" strokeLinecap="round" />
      <path d="M72 30c2-12 12-20 26-20h20v20z" fill="#C9D4EE" />
      <rect x="76" y="29" width="38" height="7" rx="3.5" fill="#F5A623" />
    </svg>
  );
}
