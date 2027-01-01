export const contacts = [
  { name: 'Atendimento Principal', number: '5581997003260', label: '(81) 99700-3260' },
  { name: 'Atendimento Comercial', number: '5581986349054', label: '(81) 98634-9054' },
];

export const email = 'mtsolar.energia@gmail.com';
export const instagram = 'https://instagram.com/mtsolar_';
// Link das avaliações no Google. Vazio = o botão não aparece.
export const googleReviewsUrl: string = '';
export const mapsUrl =
  'https://maps.google.com/?q=Rua+Rossini+Roosevelt+de+Albuquerque,+10,+Sala+103,+Piedade,+Jaboatão+dos+Guararapes,+PE';
export const addressLines = [
  'Rua Rossini Roosevelt de Albuquerque, 10, Sala 103',
  'Piedade, Jaboatão dos Guararapes - PE',
  'CEP: 54410-310',
];

const defaultMessage = 'Olá! Vim pelo site mtsolarpe.com.br e gostaria de solicitar um orçamento de energia solar.';

export function whatsappUrl(number: string, message = defaultMessage) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
