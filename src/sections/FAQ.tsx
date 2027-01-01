import { useState } from 'react';
import { Plus } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

// Lista de perguntas e respostas para a seção de Dúvidas Frequentes (FAQ)
const faqItems = [
  {
    question: "Quanto tempo leva a instalação?",
    answer: "Em média 2 a 3 dias úteis para sistemas residenciais, após aprovação da concessionária."
  },
  {
    question: "O sistema funciona em dias nublados?",
    answer: "Sim. Os painéis geram energia com luz difusa, com redução de cerca de 20 a 30% da produção em dias nublados."
  },
  {
    question: "Qual a vida útil dos painéis solares?",
    answer: "Os painéis possuem garantia de performance de 25 anos, com degradação inferior a 0,5% ao ano."
  },
  {
    question: "Preciso de manutenção constante?",
    answer: "Não. A manutenção é simples: limpeza periódica dos painéis a cada 6 meses é suficiente na maioria dos casos."
  },
  {
    question: "Como é feito o financiamento?",
    answer: "Trabalhamos com as principais linhas de crédito do mercado, incluindo financiamento em bancos parceiros, com parcelas que cabem no seu bolso."
  },
  {
    question: "A MT Solar atende minha cidade?",
    answer: "Atendemos toda a região Nordeste, com foco em Pernambuco, Alagoas e Paraíba."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section bg-white">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <SectionHeader title="Dúvidas Frequentes" />

        <div className="border-t border-line">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${index}`}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-primary"
                  >
                    {item.question}
                    <Plus size={22} aria-hidden="true" className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                  </button>
                </h3>
                <div
                  id={`faq-${index}`}
                  className={`grid transition-all duration-300 ${isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-prose pb-6 text-lg leading-relaxed">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
