# MT Solar - Site Institucional

Este é o site institucional da MT Solar, construído com React, Vite, TypeScript e Tailwind CSS 4.

## 🚀 Como Executar Localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

## 🎬 Como adicionar vídeos e fotos

- **Vídeos das Novidades:** coloque o `.mp4` vertical (9:16) em `public/videos/` e acrescente `video: '/videos/nome.mp4'` ao post em `src/content/posts.ts`. Sem o campo, o card mostra "Vídeo em breve".
- **Equipe em campo:** coloque fotos (jpg, png, webp) ou vídeos (mp4) em `src/assets/equipe/`. Eles aparecem sozinhos em "Nossos Serviços", em ordem alfabética. Legendas opcionais em `src/content/equipe.ts`. Fotos HEIC do iPhone precisam ser convertidas para JPG.
- **Foto ou vídeo de cada serviço:** `src/content/services.ts`.

## 📦 Instruções de Deploy

### 1. Build de Produção
Gere a pasta `dist/` com o comando:
```bash
npm run build
```

### 2. Deploy na Vercel
1. Faça o push do código para o seu repositório no GitHub.
2. Acesse [vercel.com](https://vercel.com) e importe o repositório.
3. Certifique-se de que o **Framework Preset** está como `Vite`.
4. Clique em **Deploy**.

### 🌐 3. Configuração de Domínio
No painel da Vercel, vá em **Settings > Domains** e adicione:
- `mtsolarpe.com.br`
- `www.mtsolarpe.com.br`

### ⚙️ 4. Configuração DNS (Registro.br)
No painel do Registro.br, configure os seguintes apontamentos:

| Tipo | Nome | Valor |
| :--- | :--- | :--- |
| **A** | `@` | `76.76.21.21` |
| **CNAME** | `www` | `cname.vercel-dns.com` |

*O SSL será gerado automaticamente pela Vercel em aproximadamente 5 minutos após a propagação do DNS.*

---

© 2025 MT Solar — Energia renovável.
