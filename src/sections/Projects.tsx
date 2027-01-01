import SectionHeader from '../components/SectionHeader';
import { cn } from '../lib/utils';

// Importando as imagens reais
import obraArte from '../assets/projetos/obra-arte-do-saber.jpeg';
import obraFazenda1 from '../assets/projetos/obra-fazenda-solo-1.jpeg';
import obraFazenda2 from '../assets/projetos/obra-fazenda-solo-2.jpeg';
import obraResidencial from '../assets/projetos/obra-residencial-recife.jpeg';
import obraRuy1 from '../assets/projetos/obra-ruy-barbosa-1.jpeg';
import obraRuy2 from '../assets/projetos/obra-ruy-barbosa-2.jpeg';
import obraSubestacao from '../assets/projetos/obra-subestacao.jpeg';
import obraUsinaGrande from '../assets/projetos/obra-usina-grande.jpeg';

// `power` (ex.: '75 kWp') e a cidade em `location` aparecem na foto. Preencher só com dado confirmado.
const projectsData: { id: number; title: string; location: string; power?: string; image: string; tag: string; size?: string }[] = [
  { id: 1, title: 'Arte do Saber', location: 'Escola - Pernambuco', image: obraArte, tag: 'Educação' },
  { id: 2, title: 'Fazenda Solar I', location: 'Usinas - Nordeste', image: obraFazenda1, tag: 'Agronegócio', size: 'col-span-2 row-span-2' },
  { id: 3, title: 'Fazenda Solar II', location: 'Usinas - Nordeste', image: obraFazenda2, tag: 'Agronegócio' },
  { id: 4, title: 'Residencial Recife', location: 'Recife - PE', image: obraResidencial, tag: 'Residencial' },
  { id: 5, title: 'Escola Ruy Barbosa I', location: 'Recife - PE', image: obraRuy1, tag: 'Educação' },
  { id: 6, title: 'Escola Ruy Barbosa II', location: 'Recife - PE', image: obraRuy2, tag: 'Educação' },
  { id: 7, title: 'Subestação Elétrica', location: 'Infraestrutura', image: obraSubestacao, tag: 'Indústria' },
  { id: 8, title: 'Usina Industrial', location: 'Grande Escala', image: obraUsinaGrande, tag: 'Usinas', size: 'col-span-2' },
];

export default function Projects() {
  return (
    <section id="projetos" className="section bg-white">
      <div className="wrap">
        <SectionHeader
          label="Portfólio"
          title="Projetos Realizados"
          text="Energia solar de verdade no Nordeste. Conheça algumas de nossas instalações de alta performance."
        />

        <div className="mt-12 grid auto-rows-[11.5rem] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[14rem] md:gap-4 lg:grid-cols-4">
          {projectsData.map((project) => (
            <figure key={project.id} className={cn('relative isolate overflow-hidden rounded-xl bg-primary', project.size)}>
              <img src={project.image} alt={project.title} loading="lazy" className="h-full w-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-dark via-dark/80 to-transparent px-4 pb-4 pt-14 text-white">
                <h3 className="font-bold leading-snug md:text-lg">{project.title}</h3>
                <p className="mt-0.5 text-sm text-[#DCE3F1]">{project.tag}<span className="hidden sm:inline">, {project.location}</span>{project.power && ` · ${project.power}`}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
