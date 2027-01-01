import usinaBg from '../assets/Usina.jpg';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { contacts, whatsappUrl } from '../lib/contact';
import { goToSection } from '../lib/goToSection';

const facts = [
  { title: '+5 anos', text: 'de experiência da equipe' },
  { title: 'Todo tipo de projeto', text: 'residenciais, comerciais e industriais' },
  { title: 'Até 2 horas', text: 'para responder, de segunda a sexta, em horário comercial' },
];

export default function Hero() {
  return (
    <section id="hero" className="bg-dark pt-[4.5rem] text-white">
      <div className="relative isolate flex items-center overflow-hidden lg:min-h-[min(40rem,calc(100svh-11rem))]">
        <img src={usinaBg} alt="" width={1920} height={1080} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        {/* Escurece só o lado do texto, para a usina continuar visível */}
        <div className="absolute inset-0 -z-10 bg-dark/80 lg:bg-transparent lg:bg-linear-to-r lg:from-dark lg:from-25% lg:via-dark/80 lg:via-55% lg:to-dark/10" />

        <div className="wrap py-14 md:py-16 lg:py-12">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.5rem]">
              Energia Solar para sua casa, empresa ou escola em <span className="text-secondary">Pernambuco, Alagoas e Paraíba</span>
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-[#DCE3F1] md:text-xl">
              Reduza sua conta de luz com sistemas fotovoltaicos instalados por especialistas. Atendimento completo do projeto à homologação, com simulação que já considera as regras de 2027.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <a
                href="#calculadora"
                onClick={(e) => { e.preventDefault(); goToSection('calculadora'); }}
                className="btn-primary px-7 py-4 text-lg"
              >
                Simule seu sistema
              </a>
              <a href={whatsappUrl(contacts[1].number)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-7 py-4 text-lg">
                <WhatsAppIcon size={22} />
                Fale no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 bg-primary">
        <dl className="wrap grid divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {facts.map((fact) => (
            <div key={fact.title} className="py-5 md:px-8 md:py-5 md:first:pl-0">
              <dt className="text-xl font-semibold">{fact.title}</dt>
              <dd className="mt-1 text-[#C3CCDF]">{fact.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
