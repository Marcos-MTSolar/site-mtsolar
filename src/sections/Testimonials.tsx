import { Star } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { googleReviewsUrl } from '../lib/contact';

// Dados dos depoimentos dos clientes
const testimonials = [
  {
    name: "Carlos Mendonça",
    location: "Recife, PE",
    text: "Reduzi minha conta de luz em mais de 90% no primeiro mês. O atendimento da MT Solar foi impecável do início ao fim."
  },
  {
    name: "Fernanda Lins",
    location: "Caruaru, PE",
    text: "Processo simples, rápido e sem dor de cabeça. A equipe explicou tudo com clareza e a instalação foi feita em 2 dias."
  },
  {
    name: "Marcelo Souza",
    location: "Maceió, AL",
    text: "Investimento que se paga sozinho. Já no terceiro mês eu sentia a diferença na conta de energia."
  }
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="section bg-light">
      <div className="wrap">
        <SectionHeader title="O que nossos clientes dizem" />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-xl border border-line bg-white p-7">
              <div className="flex gap-1" aria-hidden="true">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} className="fill-secondary text-secondary" />)}
              </div>
              <blockquote className="mt-5 text-lg leading-relaxed text-primary">“{t.text}”</blockquote>
              <figcaption className="mt-auto pt-6">
                <span className="block font-bold text-primary">{t.name}</span>
                <span className="block">{t.location}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {googleReviewsUrl && (
          <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 inline-flex px-7 py-4">
            Ver avaliações no Google
          </a>
        )}
      </div>
    </section>
  );
}
