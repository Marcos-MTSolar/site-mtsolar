import SectionHeader from '../components/SectionHeader';
import { services } from '../content/services';
import { teamMedia } from '../content/equipe';

export default function Services() {
  return (
    <section id="servicos" className="section bg-light">
      <div className="wrap">
        <SectionHeader label="Especialidades" title="Nossos Serviços" />

        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.title}>
              {service.video ? (
                <video src={service.video} poster={service.image} controls playsInline preload="none" className="aspect-[16/9] w-full rounded-xl bg-dark object-cover" />
              ) : (
                <img src={service.image} alt={service.alt} loading="lazy" style={{ objectPosition: service.position }} className="aspect-[16/9] w-full rounded-xl object-cover" />
              )}
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-primary">{service.title}</h3>
              <p className="mt-2 max-w-prose text-lg leading-relaxed">{service.description}</p>
            </article>
          ))}
        </div>

        {teamMedia.length > 0 && (
          <div className="mt-20">
            <h3 className="text-2xl font-bold tracking-tight text-primary">Nossa equipe em campo</h3>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
              {teamMedia.map((item) => (
                <figure key={item.src}>
                  {item.isVideo ? (
                    <video src={item.src} controls playsInline preload="metadata" aria-label={item.caption ?? 'Vídeo da equipe da MT Solar em campo'} className="aspect-[4/5] w-full rounded-xl bg-dark object-cover" />
                  ) : (
                    <img src={item.src} alt={item.caption ?? 'Equipe da MT Solar em campo'} loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover" />
                  )}
                  {item.caption && <figcaption className="mt-2">{item.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
