import { posts } from '../content/posts';

export default function News() {
  return (
    <section id="novidades" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-black tracking-[0.2em] uppercase mb-4 block">Novidades</span>
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-6">Fique por dentro</h2>
          <p className="text-gray-500 text-lg">O que mudou na conta de luz e na energia solar em Pernambuco.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {posts.map((post) => (
            <a
              key={post.slug}
              href={`/novidades/${post.slug}`}
              className="bg-light p-8 rounded-[2rem] border-2 border-transparent hover:border-secondary transition-all flex flex-col"
            >
              <span className="text-xs font-black tracking-widest text-secondary uppercase mb-3">{post.tag}</span>
              <h3 className="text-2xl font-bold text-primary mb-4">{post.title}</h3>
              <p className="text-gray-500 leading-relaxed mb-6">{post.summary}</p>
              <span className="mt-auto font-black text-primary">Ler mais →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
