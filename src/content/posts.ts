import type { Art } from '../components/CoverArt';

// COMO PUBLICAR UM VÍDEO
// 1. Coloque o arquivo vertical (9:16, .mp4) em public/videos/, por exemplo public/videos/fio-b.mp4
// 2. No post, acrescente:  video: '/videos/fio-b.mp4',
// 3. Opcional, para trocar a capa ilustrada por uma imagem 9:16:  poster: '/videos/fio-b.jpg',

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'ul'; items: string[] };

export interface Post {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  date: string;
  body: Block[];
  sources: { label: string; url?: string }[];
  /** Capa do card de vídeo. Posts sem vídeo previsto não têm capa. */
  cover?: { headline: string; question: string; art: Art };
  /** Caminho em public/, ex.: '/videos/fio-b.mp4'. Sem ele, a capa mostra "Vídeo em breve". */
  video?: string;
  poster?: string;
}

export const posts: Post[] = [
  {
    slug: 'ecr-2027',
    cover: { headline: 'ECR', question: 'O que muda na conta em 2027?', art: 'ecr' },
    tag: 'Energia Solar',
    title: 'ECR: o que muda na conta de quem tem energia solar em 2027',
    summary: 'Desde 1º de janeiro de 2027 há um novo encargo sobre a energia compensada. Entenda quem paga e o que fazer.',
    date: '1º de janeiro de 2027',
    body: [
      { type: 'p', text: 'A partir de 1º de janeiro de 2027 entrou em vigor o ECR, o Encargo de Complemento de Recursos. Ele não é um imposto: é um encargo do setor elétrico, regulado pela ANEEL, que reduz parte do benefício dos créditos de energia solar.' },
      { type: 'h', text: 'Quem paga' },
      { type: 'p', text: 'Na área da Neoenergia Pernambuco, paga o ECR quem pediu a conexão do sistema depois de 7 de janeiro de 2023 (os grupos conhecidos como GD II e GD III). Quem está no grupo GD I, com pedido até essa data, não paga.' },
      { type: 'h', text: 'Quanto pesa no bolso' },
      { type: 'p', text: 'Quando a sua usina produz mais do que você usa na hora, a sobra vai para a rede e vira crédito. Depois, esse crédito abate o seu consumo. Com o ECR, o crédito passa a abater um pouco menos.' },
      { type: 'p', text: 'Veja um exemplo de 2027, para cada 100 kWh de crédito usado:' },
      { type: 'ul', items: [
        'Sem energia solar, esses 100 kWh custariam cerca de R$ 113.',
        'Com o crédito, você paga cerca de R$ 21 de Fio B e R$ 21 de ECR.',
        'Ou seja: paga cerca de R$ 42 e ainda economiza cerca de R$ 71.',
      ] },
      { type: 'p', text: 'São valores aproximados e estimados por nós, para uma conta da Neoenergia Pernambuco com ICMS, em quem pediu a conexão depois de 7 de janeiro de 2023. O valor muda com a tarifa e com as decisões da ANEEL, que ainda pode revisar o ECR.' },
      { type: 'h', text: 'O que não paga ECR' },
      { type: 'p', text: 'A energia que você consome no mesmo momento em que o sistema está gerando não passa pela compensação. Por isso, não paga ECR nem Fio B.' },
      { type: 'h', text: 'O que fazer' },
      { type: 'ul', items: [
        'Use os aparelhos que mais consomem durante o dia, enquanto há geração.',
        'Dimensione o sistema para o seu consumo real, sem excesso.',
        'Peça uma simulação que já considere o Fio B e o ECR.',
      ] },
      { type: 'p', text: 'A energia solar continua reduzindo a conta de luz. O que muda é que o cálculo precisa ser feito com mais cuidado para cada perfil de consumo.' },
    ],
    sources: [{ label: 'ANEEL', url: 'https://www.gov.br/aneel/pt-br' }],
  },
  {
    slug: 'fio-b',
    cover: { headline: 'Fio B', question: 'O que é e quem paga?', art: 'fio-b' },
    tag: 'Energia Solar',
    title: 'Fio B em 2027: entenda a cobrança pelo uso da rede',
    summary: 'Em 2027 quem está na regra nova paga 75% do Fio B sobre a energia compensada. Veja o que isso significa.',
    date: '1º de janeiro de 2027',
    body: [
      { type: 'p', text: 'O Fio B é a parte da tarifa que remunera a distribuidora pelo uso e pela manutenção da rede elétrica. Quando o seu sistema solar envia energia para a rede e depois você usa esses créditos, uma parte do Fio B é cobrada. Essa regra vem da Lei 14.300, de 2022.' },
      { type: 'h', text: 'Quanto é cobrado a cada ano' },
      { type: 'ul', items: ['2026: 60% do Fio B', '2027: 75% do Fio B', '2028: 90% do Fio B', '2029 em diante: a regra ainda será definida'] },
      { type: 'h', text: 'Quem paga' },
      { type: 'p', text: 'A cobrança gradual vale para quem pediu a conexão depois de 7 de janeiro de 2023. Quem pediu até essa data mantém a regra anterior até 2045. Sistemas de grande porte em geração remota podem seguir regras diferentes.' },
      { type: 'h', text: 'Como reduzir o impacto' },
      { type: 'p', text: 'O Fio B incide sobre a energia compensada, não sobre a energia consumida na hora em que é gerada. Quanto mais você aproveita a geração durante o dia, menor o efeito na conta.' },
    ],
    sources: [{ label: 'Lei 14.300/2022', url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14300.htm' }],
  },
  {
    slug: 'tarifa-hora-certa',
    cover: { headline: 'Hora Certa', question: 'O preço vai variar com o horário', art: 'hora-certa' },
    tag: 'Conta de Luz',
    title: 'Tarifa Hora Certa: o preço da energia vai variar conforme o horário',
    summary: 'Sistemas solares conectados a partir de 5 de abril de 2027 entram direto na tarifa por horário.',
    date: '1º de janeiro de 2027',
    body: [
      { type: 'p', text: 'A ANEEL criou a Tarifa Hora Certa, em que o preço do quilowatt-hora muda conforme o horário do consumo.' },
      { type: 'h', text: 'Horários em Pernambuco (dias úteis)' },
      { type: 'ul', items: [
        'Ponta (mais cara): das 18h às 20h59',
        'Intermediário: das 16h às 17h59',
        'Fora de ponta (mais barata): das 21h às 15h59',
        'Sábados, domingos e feriados: o dia todo fora de ponta',
      ] },
      { type: 'h', text: 'Quem entra' },
      { type: 'p', text: 'Quem conectar um sistema de geração própria a partir de 5 de abril de 2027 entra direto na tarifa por horário, sem a opção da tarifa plana temporária.' },
      { type: 'p', text: 'Os demais consumidores de baixa tensão entram em etapas, conforme a média de consumo: acima de 1.800 kWh por mês em 2028, acima de 1.000 kWh em 2029 e acima de 500 kWh em 2031. Há regras de transição para quem já tem energia solar.' },
      { type: 'h', text: 'Vale a pena conectar antes de abril?' },
      { type: 'p', text: 'Conectar antes de 5 de abril de 2027 evita a entrada obrigatória imediata na Tarifa Hora Certa. Isso não evita o ECR nem o Fio B. O que conta é a data em que o sistema é conectado, então projeto e homologação precisam começar com antecedência.' },
    ],
    sources: [{ label: 'ANEEL', url: 'https://www.gov.br/aneel/pt-br' }],
  },
  {
    slug: 'iluminacao-publica',
    tag: 'Comunicado',
    title: 'Iluminação pública: mudou o cálculo para quem tem energia solar',
    summary: 'Onde a lei municipal prevê, a contribuição passa a considerar todo o consumo medido, antes do desconto dos créditos.',
    date: '1º de janeiro de 2027',
    body: [
      { type: 'p', text: 'A Contribuição de Iluminação Pública (CIP) é definida por cada município e cobrada na conta de luz. A Neoenergia Pernambuco arrecada o valor e repassa à prefeitura. Isso já acontecia.' },
      { type: 'h', text: 'O que mudou' },
      { type: 'p', text: 'Antes, para quem tem geração própria, a contribuição era calculada sobre o que sobrava na fatura depois do abatimento dos créditos. Agora, conforme a legislação de cada município, ela é calculada sobre todo o consumo da rede, antes do abatimento. Com isso, o valor da iluminação pública pode aumentar.' },
      { type: 'p', text: 'No exemplo divulgado pela Neoenergia: uma casa consome 100 kWh da rede e compensa 70 kWh com a energia da sua usina. Antes, a iluminação pública era calculada sobre 30 kWh. Agora, é calculada sobre 100 kWh.' },
      { type: 'h', text: 'Onde vale' },
      { type: 'p', text: 'Segundo a imprensa local, Recife e Jaboatão dos Guararapes adotam o novo cálculo, e outras cidades de Pernambuco também. A aplicação depende da lei de cada município.' },
      { type: 'h', text: 'Dúvidas sobre o valor' },
      { type: 'p', text: 'As alíquotas e isenções são definidas pela prefeitura. A Neoenergia Pernambuco atende pelo WhatsApp (81) 3217-6990. Se quiser ajuda para entender a sua fatura, fale com a MT Solar.' },
    ],
    sources: [
      { label: 'Comunicado da Neoenergia Pernambuco aos clientes, 16/12/2026' },
      { label: 'Jamildo.com, 17/12/2026', url: 'https://jamildo.com/economia/recife-e-jaboatao-vao-cobrar-mais-pela-iluminacao-publica-de-quem-tem-energia-solar.html' },
      { label: 'Portal Spy, 04/12/2026', url: 'https://www.portalspy.com.br/2026/12/neoenergia-pe-confirma-ajuste-em.html' },
    ],
  },
];
