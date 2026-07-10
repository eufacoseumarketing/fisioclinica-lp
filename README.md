# Fisioclínica Campinas — Landing Page (Medicina Hiperbárica)

Landing page institucional/comercial da **Fisioclínica Campinas**, focada em conversão para WhatsApp, para o produto de **Câmara Hiperbárica** (medicina hiperbárica, com diferencial de horários exclusivos para pacientes de cirurgia plástica).

Site estático, **HTML + CSS + JS puros, sem frameworks e sem build step**, otimizado para carregar rápido.

## Stack e decisões técnicas

- **Sem frameworks.** Um `index.html`, um `css/style.css`, um `js/main.js`. Nada para instalar, nada para compilar.
- **Fonte self-hosted.** Plus Jakarta Sans (variável, pesos 400–800) em `assets/fonts/*.woff2`, ~49KB no total, sem chamada a CDN externa (Google Fonts etc).
- **Imagens em WebP responsivo**, com `srcset`/`sizes` por seção, `loading="lazy"` fora do hero, e `fetchpriority="high"` na imagem do hero (LCP).
- **Vídeo (VSL) carregado sob demanda.** O arquivo (`assets/video/vsl.mp4`, ~4MB) só é baixado quando o usuário clica em play — não entra no carregamento inicial da página.
- **Lightbox nativo** (sem lib) nas fotos de "Nossa Estrutura" e "Sobre nós" — clique/tap para ampliar, com suporte a teclado (Enter/Espaço/Esc) e fechamento por clique fora.
- **Carrossel nativo** (scroll-snap + JS, sem lib) na seção "Nossa Estrutura" — setas no desktop, swipe/touch no mobile. Fotos ficam em `assets/img/carrossel-*`.
- **Acessibilidade básica**: skip-link, `aria-*` no menu mobile, accordion e lightbox, textos alternativos descritivos em todas as imagens.
- **Performance**: página inicial carrega ~300KB, sem dependências externas de terceiros além do iframe do Google Maps (seção de contato) e do Google Tag Manager (ver abaixo).
- **Google Tag Manager**: container `GTM-NT57VJGP`. Snippet padrão do Google (script assíncrono no `<head>`, logo após o `<meta charset>`; `<noscript>` logo após a abertura do `<body>`) — sem alterações, para manter compatível com qualquer tag configurada futuramente dentro do GTM. Como o script é carregado de forma assíncrona (`async`), ele não bloqueia a renderização da página.

## Estrutura de pastas

```
.
├── index.html              # Página única (one-page), todas as seções
├── css/
│   └── style.css           # Design system completo (tokens, componentes, responsivo)
├── js/
│   └── main.js             # Menu mobile, accordion FAQ, lightbox, vídeo sob demanda,
│                            # animações de entrada/scroll, ano do rodapé
└── assets/
    ├── fonts/               # Plus Jakarta Sans (woff2, latin + latin-ext)
    ├── img/                 # Fotos otimizadas (.webp, várias larguras) + logo + ícones/favicon
    └── video/               # VSL (vsl.mp4)
```

A pasta `Referencias/` (fotos originais do cliente, briefing, prints de aprovação de copy) existe **apenas no ambiente local de desenvolvimento**, está no `.gitignore` e **não deve, em hipótese alguma, ir para o repositório nem para o deploy** — contém material bruto/interno do cliente, não otimizado e sem tratamento.

## Conteúdo e identidade visual

- **Copy**: baseada na copy aprovada pelo cliente (`Referencias/CopyLP.html`), com os ajustes pedidos (menção a "50 anos" tratada de forma afirmativa/precisa citando 2026; CTAs trocados de "Agendar Avaliação" para "Agendar Sessão", já que a clínica não faz avaliação — pacientes chegam com encaminhamento médico).
- **Identidade visual**: paleta derivada das cores do logo atual (azuis `#1c5c8c` / `#3d8bc4`), com verde reservado só para os CTAs de WhatsApp. Tipografia única (Plus Jakarta Sans) para performance.
- **Logo provisório**: o arquivo usado (`assets/img/logo-full.png` / `logo-icon.png`) foi extraído do print enviado pelo cliente (fundo removido). O cliente informou que **está desenvolvendo um novo logotipo** — quando ele estiver pronto, basta substituir os arquivos em `assets/img/logo-*` (mesmos nomes) e reprocessar os tamanhos, ou pedir para reprocessar.
- **Fotos**: fotos originais do cliente tinham um artefato (riscos coloridos, aparentemente falha do sensor da câmera/scanner do fotógrafo) — foram corrigidas antes de entrar no site. As 3 fotos da fachada/entrada (usadas no bloco "Sobre nós") vieram do Google Meu Negócio do cliente.

## Configurações importantes já feitas

| Item | Valor |
|---|---|
| Domínio de produção | `https://hiperbaricacampinas.com.br` |
| WhatsApp (todos os CTAs) | `(19) 9 8969-3868` → `https://wa.me/5519989693868` |
| Endereço / mapa (seção Contato) | R. Dr. Delfino Cintra, 991 — Botafogo, Campinas/SP, 13020-100 |
| Horário de funcionamento (JSON-LD) | Seg–Sex 07h–20h, Sáb 08h–12h, Dom fechado |
| Rodapé | "Desenvolvido por EFSM" com link para `eufacoseu.marketing` (com UTMs) |

Se o número de WhatsApp precisar mudar no futuro, ele está hardcoded em `index.html` — basta buscar/substituir `5519989693868` (10 ocorrências, incluindo o JSON-LD).

## SEO

- `<title>` e `<meta name="description">` otimizados (≤60 e ≤155 caracteres), com a keyword principal ("Câmara Hiperbárica Campinas") no início do title.
- `<link rel="canonical">` e Open Graph (`og:url`, `og:image`) apontando para o domínio de produção.
- Dados estruturados **JSON-LD (`MedicalBusiness`)** no `<head>`, com nome, endereço, telefone, horário de funcionamento, região atendida e ano de fundação.
  - Os campos `geo` (latitude/longitude) e `medicalSpecialty` sugeridos originalmente pela QA foram **deixados de fora de propósito**: as coordenadas fornecidas não batiam com o endereço/CEP real (validei via geocoding), e `"HyperbaricMedicine"` não é um valor válido da enumeração `MedicalSpecialty` do schema.org. Publicar dado estruturado incorreto é pior do que omitir o campo.

## Rodando localmente

Não há build. Qualquer servidor estático serve:

```bash
python3 -m http.server 8811
# depois abra http://localhost:8811/
```

ou, com Node instalado:

```bash
npx serve .
```

## Deploy

**Site 100% estático — sem build step.** Basta apontar o servidor/host para a raiz deste repositório, com `index.html` como documento padrão.

- **O que precisa ir para produção**: `index.html`, `css/`, `js/`, `assets/` (e este `README.md`/`.gitignore`, que não afetam o site).
- **O que NÃO pode ir para produção**: a pasta `Referencias/` (já está no `.gitignore`, então nem chega a ser versionada — não deve existir no ambiente de deploy).
- Compatível com qualquer host estático: Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3+CloudFront, Nginx/Apache tradicional, etc. Não há variáveis de ambiente, API keys ou backend envolvidos.
- HTTPS é recomendado (obrigatório para o link `wa.me` funcionar bem em alguns navegadores/PWA, e para geolocalização/mapas).
- Sugestão de cache: `assets/img/`, `assets/fonts/` e `assets/video/` podem receber cache longo (os nomes de arquivo não mudam entre deploys, mas não têm hash de versão — se o conteúdo de uma imagem for trocado no futuro mantendo o mesmo nome, invalide o cache manualmente).

## Pendências conhecidas

- [ ] Substituir o logotipo provisório quando o cliente finalizar o novo.
