interface Props {
  label?: string;
  title: string;
  text?: string;
}

export default function SectionHeader({ label, title, text }: Props) {
  return (
    <div className="max-w-2xl">
      {label && <p className="mb-2 font-medium text-body">{label}</p>}
      <h2 className="section-title">{title}</h2>
      {text && <p className="mt-4 text-lg leading-relaxed">{text}</p>}
    </div>
  );
}
