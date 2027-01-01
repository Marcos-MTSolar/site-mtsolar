import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import logo from '../assets/logo-mtsolar.png';
import { goToSection } from '../lib/goToSection';

const navLinks = [
  { name: 'Quem Somos', id: 'quem-somos' },
  { name: 'Serviços', id: 'servicos' },
  { name: 'Novidades', id: 'novidades' },
  { name: 'Calculadora', id: 'calculadora' },
  { name: 'Projetos', id: 'projetos' },
  { name: 'Contato', id: 'contato' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMenuOpen(false);
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMenuOpen]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    goToSection(id);
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b bg-white transition-shadow duration-300',
        isScrolled ? 'border-transparent shadow-[0_2px_16px_rgba(15,30,61,0.12)]' : 'border-line',
      )}
    >
      <div className="wrap relative z-50 flex h-[4.5rem] items-center justify-between bg-white">
        <a href="/#hero" className="shrink-0">
          <img src={logo} alt="MT Solar, página inicial" width={2832} height={1357} className="h-12 w-auto" />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`/#${link.id}`}
              onClick={(e) => go(e, link.id)}
              className="text-[0.95rem] font-medium text-primary underline-offset-8 decoration-secondary decoration-2 hover:underline"
            >
              {link.name}
            </a>
          ))}
          <a href="/#calculadora" onClick={(e) => go(e, 'calculadora')} className="btn-primary px-5 py-2.5 text-[0.95rem]">
            Simule Grátis
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 rounded-lg p-2 text-primary lg:hidden"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          aria-controls="menu-celular"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <nav
        id="menu-celular"
        aria-label="Menu do celular"
        className={cn(
          'fixed inset-0 z-40 flex flex-col overflow-y-auto bg-white px-5 pb-8 pt-[5.5rem] transition-all duration-200 sm:px-8 lg:hidden',
          isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`/#${link.id}`}
            onClick={(e) => go(e, link.id)}
            className="border-b border-line py-4 text-xl font-semibold text-primary"
          >
            {link.name}
          </a>
        ))}
        <a href="/#calculadora" onClick={(e) => go(e, 'calculadora')} className="btn-primary mt-8 text-lg">
          Simule Grátis
        </a>
      </nav>
    </header>
  );
}
