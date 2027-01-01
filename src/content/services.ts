import residencial from '../assets/projetos/obra-residencial-recife.jpeg';
import fazenda from '../assets/projetos/obra-fazenda-solo-2.jpeg';
import subestacao from '../assets/projetos/obra-subestacao.jpeg';
import escola from '../assets/projetos/obra-ruy-barbosa-2.jpeg';

export interface Service {
  title: string;
  description: string;
  image: string;
  /** O que a foto mostra de verdade. */
  alt: string;
  /** Opcional: parte da foto que deve aparecer no corte 16:9. */
  position?: string;
  /** Opcional: vídeo curto do serviço; a foto vira a capa. */
  video?: string;
}

// Para trocar a foto de um serviço: coloque o arquivo em src/assets/ e mude o import acima.
export const services: Service[] = [
  {
    title: 'Instalação On-grid e Off-grid',
    description: 'Sistemas conectados à rede ou autônomos para residências, empresas e propriedades rurais.',
    image: residencial,
    alt: 'Painéis solares em telhados residenciais no Recife, vistos de cima',
  },
  {
    title: 'Usinas de Solo',
    description: 'Sistemas fotovoltaicos de alta potência com subestação para indústria e comércio.',
    image: fazenda,
    alt: 'Usina solar de solo com várias fileiras de painéis, vista de cima',
  },
  {
    title: 'Consultoria Técnica e Regulatória',
    description: 'Homologação junto à concessionária, análise de viabilidade e dimensionamento.',
    image: subestacao,
    alt: 'Subestação elétrica com transformador em poste e quadros de medição',
    position: '50% 18%',
  },
  {
    title: 'Monitoramento e Gestão',
    description: 'Acompanhamento profissional da geração de energia do seu sistema.',
    image: escola,
    alt: 'Painéis solares no telhado da Escola Ruy Barbosa, no Recife',
  },
];
