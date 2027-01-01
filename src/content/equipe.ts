// FOTOS E VÍDEOS DA EQUIPE
// Basta colocar os arquivos em src/assets/equipe/ (jpg, png, webp ou mp4). Eles aparecem
// sozinhos em "Nossos Serviços", em ordem alfabética: comece o nome com 01-, 02-, 03-...
// Com a pasta vazia, o bloco não aparece no site.
const files = import.meta.glob<string>('../assets/equipe/*.{jpg,jpeg,png,webp,mp4,JPG,JPEG,PNG,MP4}', {
  eager: true,
  query: '?url',
  import: 'default',
});

// Legendas opcionais, pelo nome do arquivo. Ex.: '01-montagem.jpg': 'Montagem dos painéis em Caruaru',
const captions: Record<string, string> = {};

export const teamMedia = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => {
    const name = path.split('/').pop()!;
    return { src, isVideo: /\.mp4$/i.test(name), caption: captions[name] };
  });
