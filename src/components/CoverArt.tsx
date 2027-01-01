// Ilustrações das capas, no mesmo estilo plano dos vídeos e nas cores da marca.
export type Art = 'ecr' | 'fio-b' | 'hora-certa';

const wall = '#F8F9FA';
const blue = '#2E4A8C';
const sun = '#F5A623';

function House({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="14" y="58" width="132" height="76" fill={wall} />
      <path d="M0 62 28 8h104l28 54z" fill="#D98B12" />
      <g fill="#1B2F5E" stroke="#8FA6DA" strokeWidth="1.5">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <path d={`M${39 + i * 21} 15h18l${(i - 1.5) * 2} 18h-20z`} />
            <path d={`M${37 + i * 22} 36h20l${(i - 1.5) * 2} 18h-22z`} />
          </g>
        ))}
      </g>
      <rect x="66" y="88" width="28" height="46" rx="2" fill={blue} />
      <rect x="28" y="80" width="24" height="24" rx="2" fill="#AFC3EE" />
      <rect x="108" y="80" width="24" height="24" rx="2" fill="#AFC3EE" />
    </g>
  );
}

function Ground() {
  return (
    <>
      <path d="M0 236c60-26 120-20 170-8s80 10 100 2v70H0z" fill="#22397180" />
      <path d="M0 262c70-16 170-16 270 0v38H0z" fill="#26407F" />
    </>
  );
}

function Ecr() {
  return (
    <>
      <circle cx="58" cy="62" r="26" fill={sun} />
      <Ground />
      <House x={18} y={132} />
      <g transform="rotate(5 205 140)">
        <path d="M158 56h92v150l-11.5-8-11.5 8-11.5-8-11.5 8-11.5-8-11.5 8-11.5-8-11.5 8z" fill="#fff" />
        <g fill="#B9C5E0">
          <rect x="172" y="74" width="42" height="7" rx="3.5" />
          <rect x="172" y="96" width="38" height="5" rx="2.5" /><rect x="222" y="96" width="14" height="5" rx="2.5" />
          <rect x="172" y="110" width="30" height="5" rx="2.5" /><rect x="222" y="110" width="14" height="5" rx="2.5" />
          <rect x="172" y="172" width="26" height="6" rx="3" /><rect x="214" y="172" width="22" height="6" rx="3" />
        </g>
        <rect x="166" y="126" width="76" height="30" rx="4" fill={sun} />
        <text x="204" y="147" textAnchor="middle" fontSize="17" fontWeight="800" fill="#0F1E3D">ECR</text>
      </g>
    </>
  );
}

function FioB() {
  return (
    <>
      <circle cx="52" cy="66" r="26" fill={sun} />
      <Ground />
      <g stroke="#8FA6DA" strokeWidth="2.5" fill="none">
        <path d="M194 74C160 122 140 144 122 152" />
        <path d="M194 74C225 94 250 92 275 78M238 74c15 10 26 9 37 4" />
      </g>
      <path d="M194 74C160 122 140 144 122 152" stroke={sun} strokeWidth="4" strokeDasharray="1 13" strokeLinecap="round" fill="none" />
      <g fill="#C9D4EE">
        <path d="M211 50h10l3 224h-16z" />
        <rect x="186" y="78" width="60" height="7" rx="2" />
        <rect x="191" y="68" width="6" height="11" rx="2" /><rect x="235" y="68" width="6" height="11" rx="2" />
      </g>
      <rect x="222" y="104" width="22" height="34" rx="5" fill="#7F95C8" />
      <House x={12} y={134} />
    </>
  );
}

function HoraCerta() {
  const marks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <>
      <Ground />
      <circle cx="135" cy="146" r="94" fill="#fff" />
      <circle cx="135" cy="146" r="94" fill="none" stroke={blue} strokeWidth="9" />
      {/* Das 18h às 21h: horário de ponta */}
      <path d="M135 146V226A80 80 0 0 1 55 146z" fill={sun} />
      {marks.map((a) => (
        <rect key={a} x="133" y="66" width="4" height={a % 90 ? 7 : 13} rx="2" fill="#1B2F5E" transform={`rotate(${a} 135 146)`} />
      ))}
      <g stroke="#0F1E3D" strokeLinecap="round">
        <path d="M135 146 100 173" strokeWidth="8" />
        <path d="M135 146V88" strokeWidth="6" />
      </g>
      <circle cx="135" cy="146" r="8" fill="#0F1E3D" />
    </>
  );
}

export default function CoverArt({ art }: { art: Art }) {
  return (
    <svg viewBox="0 0 270 300" aria-hidden="true" className="block w-full">
      {art === 'ecr' && <Ecr />}
      {art === 'fio-b' && <FioB />}
      {art === 'hora-certa' && <HoraCerta />}
    </svg>
  );
}
