import { MapPin } from 'lucide-react';
import usina from '../assets/projetos/obra-usina-grande.jpeg';
import SectionHeader from '../components/SectionHeader';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { addressLines, contacts, mapsUrl, whatsappUrl } from '../lib/contact';

const principles = [
  { title: 'Missão', text: 'Gerar a maior economia possível para nossos clientes.' },
  { title: 'Visão', text: 'Ser referência em energia solar, unindo excelência, economia e valores cristãos.' },
  { title: 'Valores', text: 'Pontualidade, eficiência, foco no cliente, aprendizado contínuo dentro de uma ética cristã conservadora.' },
];

export default function AboutUs() {
  return (
    <section id="quem-somos" className="section bg-white">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader label="Sobre nós" title="Excelência e Valores" />
            <div className="mt-6 space-y-5 text-lg leading-relaxed">
              <p>
                Somos uma empresa integradora de sistemas de energia solar fotovoltaica, fundamentada em valores cristãos que norteiam nossas ações com ética, transparência e respeito ao próximo. Nosso objetivo é proporcionar a maior economia possível na conta de energia para nossos clientes.
              </p>
              <p>
                Fazemos isso por meio de um serviço de excelência, utilizando apenas equipamentos de alta qualidade disponíveis no mercado e contando com uma equipe técnica altamente treinada e capacitada.
              </p>
              <p>
                Com esse compromisso, estamos aptos a entregar o melhor custo-benefício do mercado quando o assunto é a instalação de sistemas fotovoltaicos.
              </p>
            </div>
            <a href={whatsappUrl(contacts[0].number)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-8">
              <WhatsAppIcon size={22} />
              Fale no WhatsApp
            </a>
          </div>

          <div>
            <img
              src={usina}
              alt="Usina solar de solo instalada pela MT Solar, vista de cima"
              width={1600}
              height={900}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-5 flex gap-3 hover:text-primary">
              <MapPin size={22} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <span>{addressLines.map((line) => <span key={line} className="block">{line}</span>)}</span>
            </a>
          </div>
        </div>

        <dl className="mt-14 grid gap-8 border-t border-line pt-10 md:mt-20 md:grid-cols-3 md:gap-12">
          {principles.map((item) => (
            <div key={item.title}>
              <dt className="text-xl font-bold text-primary">{item.title}</dt>
              <dd className="mt-2 leading-relaxed">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
