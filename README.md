# lucianohrq.dev

Portfólio pessoal de **Luciano Henrique** — Engenharia de Software (UNDB), Engenharia de IA, Cloud AWS, Automação e Desenvolvimento de Jogos.

## Recursos

- Visual minimalista com destaque em **verde esmeralda**
- **Modo Claro e Modo Escuro** com preferência salva no navegador
- **Bilíngue (PT / EN)** com troca instantânea
- Links diretos para **Currículo em PT e EN** (`public/assets/cv-pt.pdf` e `public/assets/cv-en.pdf`)
- Layout responsivo para celular (bio do Instagram) e desktop (perfil do GitHub)

## Rodar localmente (Windows PowerShell)

```powershell
npm install
npm run dev
```

Para gerar o build de produção:

```powershell
npm run build
npm run preview
```

## Como atualizar seu conteúdo

Todo o texto, projetos, certificados, linha do tempo e links ficam centralizados em:

- `src/data/portfolio.js`

Para atualizar os currículos em PDF, substitua os arquivos em:

- `public/assets/cv-pt.pdf`
- `public/assets/cv-en.pdf`

## Deploy gratuito na Vercel

1. Crie um repositório no GitHub (ex.: `lucianohrq-dev`) e envie esta pasta.
2. Acesse [vercel.com](https://vercel.com), entre com sua conta do GitHub e clique em **Add New → Project**.
3. Selecione o repositório `lucianohrq-dev`. A Vercel detecta **Vite** automaticamente (`npm run build` e pasta de saída `dist`).
4. Clique em **Deploy**. Em menos de 1 minuto seu link `.vercel.app` estará no ar, com atualização automática a cada `git push`.
