import { Mail, MapPin, Phone } from 'lucide-react';
import logo from '../assets/logo-mtsolar.png';
import InstagramIcon from './InstagramIcon';
import { addressLines, contacts, email, instagram, mapsUrl } from '../lib/contact';

const services = ['Energia Solar Residencial', 'Energia Solar Comercial', 'Energia Solar Escolar', 'Manutenção Preventiva', 'Consultoria e Projetos'];

export default function Footer() {
  return (
    <footer className="bg-dark text-[#C3CCDF]">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.3fr]">
        <div>
          <a href="/#hero" className="inline-block rounded-lg bg-white px-3 py-2">
            <img src={logo} alt="MT Solar, página inicial" width={2832} height={1357} className="h-14 w-auto" loading="lazy" />
          </a>
          <p className="mt-6 max-w-sm leading-relaxed">
            Líder em soluções de energia fotovoltaica para residências, comércios e escolas em todo o Nordeste brasileiro.
          </p>
        </div>

        <div>
          <h2 className="mb-5 text-lg font-semibold text-white">Nossos Serviços</h2>
          <ul className="space-y-3">
            {services.map((item) => (
              <li key={item}><a href="/#servicos" className="hover:text-secondary">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-lg font-semibold text-white">Fale Conosco</h2>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" />
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-secondary">
                {addressLines.map((line) => <span key={line} className="block">{line}</span>)}
              </a>
            </li>
            {contacts.map((c) => (
              <li key={c.number} className="flex gap-3">
                <Phone size={20} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" />
                <a href={`tel:+${c.number}`} className="font-semibold text-white hover:text-secondary">{c.label}</a>
              </li>
            ))}
            <li className="flex gap-3">
              <Mail size={20} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" />
              <a href={`mailto:${email}`} className="hover:text-secondary">{email}</a>
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 text-secondary"><InstagramIcon /></span>
              <a href={instagram} target="_blank" rel="noopener noreferrer" className="hover:text-secondary">@mtsolar_</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        {/* Espaço à direita para o botão fixo do WhatsApp não cobrir o texto */}
        <p className="wrap py-6 pr-24 text-sm sm:pr-28">
          © {new Date().getFullYear()} MT Solar — Energia renovável. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
