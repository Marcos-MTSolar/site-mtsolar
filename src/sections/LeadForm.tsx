import { useState, type FormEvent, type ReactNode } from 'react';
import { CheckCircle, Mail, MapPin } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { addressLines, contacts, email, mapsUrl, whatsappUrl } from '../lib/contact';

const emptyForm = {
  name: '',
  whatsapp: '',
  location: '',
  type: 'Residencial',
  consumption: '',
  message: '',
};

export default function LeadForm() {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const set = (field: keyof typeof emptyForm) => (e: { target: { value: string } }) =>
    setFormData({ ...formData, [field]: e.target.value });

  const validate = () => {
    const newErrors = {
      name: !formData.name,
      whatsapp: !formData.whatsapp,
      location: !formData.location,
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const handleWhatsAppRedirect = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const { name, whatsapp, location, type, consumption, message: messageExtra } = formData;

    const mensagem = `🌞 *Novo Lead - MT Solar*\n\n👤 *Nome:* ${name}\n📱 *WhatsApp:* ${whatsapp}\n📍 *Cidade/UF:* ${location}\n🏠 *Tipo:* ${type}\n⚡ *Consumo:* ${consumption || '0'} kWh/mês\n💬 ${messageExtra || 'Sem mensagem'}\n---\n_Enviado pelo site mtsolarpe.com.br_`;

    // Abrir direto no clique: com atraso, o iPhone bloqueia a nova aba.
    window.open(whatsappUrl(contacts[1].number, mensagem), '_blank');
    setSent(true);
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setSent(false);
  };

  const fieldClass = (field: string) => `field ${errors[field] ? 'border-red-600' : ''}`;

  return (
    <section id="contato" className="section bg-primary text-white">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <h2 className="section-title text-white">Solicite seu orçamento gratuito</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#DCE3F1]">
            Nossa equipe responde em até <strong className="text-secondary">2 horas</strong>, de segunda a sexta, em horário comercial.
          </p>

          <ul className="mt-10 space-y-6">
            {contacts.map((c) => (
              <li key={c.number} className="flex gap-4">
                <span className="mt-1 text-secondary"><WhatsAppIcon size={22} /></span>
                <a href={whatsappUrl(c.number)} target="_blank" rel="noopener noreferrer" className="group">
                  <span className="block text-[#C3CCDF]">{c.name}</span>
                  <span className="block text-xl font-semibold group-hover:underline">{c.label}</span>
                </a>
              </li>
            ))}
            <li className="flex gap-4">
              <Mail size={22} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" />
              <a href={`mailto:${email}`} className="hover:underline">{email}</a>
            </li>
            <li className="flex gap-4">
              <MapPin size={22} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" />
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {addressLines.map((line) => <span key={line} className="block">{line}</span>)}
              </a>
            </li>
          </ul>
        </div>

        <div className="rounded-xl bg-white p-6 text-body md:p-9">
          {sent ? (
            <div role="status" className="flex h-full flex-col items-start justify-center">
              <CheckCircle size={48} className="text-[#128C4A]" aria-hidden="true" />
              <h3 className="mt-5 text-2xl font-bold text-primary">Falta só enviar no WhatsApp</h3>
              <p className="mt-3 text-lg leading-relaxed">
                Obrigado, <strong className="text-primary">{formData.name}</strong>! Abrimos o WhatsApp com a sua mensagem pronta: toque em enviar para recebermos o pedido. Se não abriu, <a className="text-link" href="https://wa.me/5581986349054" target="_blank" rel="noopener noreferrer">fale com a gente por aqui</a>.
              </p>
              <button type="button" onClick={resetForm} className="btn mt-8 bg-primary text-white hover:bg-dark">
                Fazer nova simulação
              </button>
            </div>
          ) : (
            <form onSubmit={handleWhatsAppRedirect} className="grid gap-5 sm:grid-cols-2">
              <Field id="lead-nome" label="Nome Completo *" wide>
                <input id="lead-nome" type="text" autoComplete="name" required placeholder="Ex: João da Silva" value={formData.name} onChange={set('name')} className={fieldClass('name')} />
              </Field>
              <Field id="lead-whatsapp" label="WhatsApp *">
                <input id="lead-whatsapp" type="tel" autoComplete="tel" required placeholder="(81) 99999-9999" value={formData.whatsapp} onChange={set('whatsapp')} className={fieldClass('whatsapp')} />
              </Field>
              <Field id="lead-cidade" label="Cidade / Estado *">
                <input id="lead-cidade" type="text" required placeholder="Ex: Recife/PE" value={formData.location} onChange={set('location')} className={fieldClass('location')} />
              </Field>
              <Field id="lead-tipo" label="Tipo de Instalação">
                <select id="lead-tipo" value={formData.type} onChange={set('type')} className="field">
                  <option>Residencial</option>
                  <option>Comercial</option>
                  <option>Industrial</option>
                  <option>Escola</option>
                  <option>Usina de Solo</option>
                </select>
              </Field>
              <Field id="lead-consumo" label="Consumo (kWh/mês)">
                <input id="lead-consumo" type="number" placeholder="Ex: 500" value={formData.consumption} onChange={set('consumption')} className="field" />
              </Field>
              <Field id="lead-mensagem" label="Mensagem (Opcional)" wide>
                <textarea id="lead-mensagem" rows={4} placeholder="Como podemos te ajudar?" value={formData.message} onChange={set('message')} className="field resize-none" />
              </Field>
              <button type="submit" className="btn-primary text-lg sm:col-span-2">Solicitar Orçamento Gratuito</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, wide, children }: { id: string; label: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={wide ? 'sm:col-span-2' : undefined}>
      <label htmlFor={id} className="mb-2 block font-semibold text-primary">{label}</label>
      {children}
    </div>
  );
}
