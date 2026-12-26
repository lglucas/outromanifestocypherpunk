# CODEMAP — mapa do código do site

> Onde fica cada parte e por onde começar. Atualizado na v0.12.2 (2026-12-25).

## O caminho de uma visita

1. `src/middleware.ts` recebe tudo, nesta ordem: endereço único (`canonical`), idioma (`i18n`), cidade aproximada (`visitor-data`) e tela de entrada (`terminal/gate`). Buscadores e prévias de link não mudam de idioma nem veem a tela de entrada.
2. `src/pages/` tem um arquivo curto por endereço, que chama a página de verdade.
3. `src/components/pages/` monta a página, a mesma para os dois idiomas.
4. `src/i18n/content/` traz os textos, um arquivo por página e por idioma.
5. `src/features/motion/` dá movimento no navegador. Sem JavaScript, o texto continua legível.

## Quero mudar…

| O quê | Onde |
|---|---|
| Links da Amazon e data do lançamento | `src/config/links.ts` |
| Texto de uma página | `src/i18n/content/<página>.pt.ts` e `.en.ts` |
| Menu, botões, rodapé | `src/i18n/ui.ts` |
| Falas da tela de entrada | `src/features/terminal/script-pt.ts` e `script-en.ts` |
| Links do autor | `src/config/author-links.ts` |
| Depoimentos | `src/features/dossie/testimonials.ts` |
| Título, descrição e cartão de compartilhamento | `src/components/Seo.astro` e os textos da página |
| Dados para buscadores (schema.org) | `src/config/structured-data.ts` |
| Endereço novo | `src/i18n/routes.ts` e um arquivo em `src/pages/` para cada idioma |
| Cores e letras | `src/styles/dossie-tokens.css` |
| Frase de consentimento | `src/features/lead-capture/consent.ts` (a mesma na tela e no cadastro) |

## Páginas

| Português | Inglês | Componente |
|---|---|---|
| `/` | `/en` | `HomePage` e `HomeHero` |
| `/livro` | `/en/book` | `BookPage` |
| `/autor` | `/en/author` | `AuthorPage` |
| `/download` | `/en/download` | `DownloadPage` |
| `/privacidade` | `/en/privacy` | `PrivacyPage` |

`/de` leva a `/en`. `robots.txt` e `sitemap.xml` são gerados em `src/pages/`.

## Rotas de servidor

| Rota | Função |
|---|---|
| `/api/enter` | Entrada no site e cadastro de e-mail, se a pessoa quiser |
| `/api/rua` | Vídeo de câmera pública; o endereço do visitante não chega à fonte |
| `/api/cofre` | Entrega de arquivo protegida por senha |

## `src/features/`

| Pasta | Responsabilidade |
|---|---|
| `canonical` | Um endereço só por página: `https`, sem barra no fim |
| `clicks` | Contagem de cliques, com nome fixo; respeita "Não me rastreie" |
| `dossie` | Tarjas, dobras, ficha do visitante e provas |
| `i18n` | Detecção e escolha de idioma |
| `lead-capture` | E-mail, consentimento e Listmonk |
| `motion` | Animações por página; `freeze.ts` para tudo, `stage.ts` avisa quando algo entra na tela |
| `relics` | Achados do leitor, guardados só no navegador dele |
| `street-cams` | Memória curta dos vídeos de rua |
| `terminal` | Tela de entrada: `gate` decide, `machine` ordena, `script` fala, `ui` desenha |
| `vault` | Senha, limite de tentativas e contagem de downloads |
| `visitor-data` | Cidade, navegador e aparelho mostrados ao próprio visitante |

Os testes ficam ao lado do código (`*.test.ts`). Decisão é função pura e testada; a página só aplica.

## Publicação

| Arquivo | Função |
|---|---|
| `Dockerfile` | Imagem do site; baixa os bancos de cidades na montagem |
| `.github/workflows/deploy.yml` | Constrói e guarda a imagem quando chega uma tag `v*` |
| `deploy/docker-compose.eco-vps.yml` | **O que vale hoje** no servidor |
| `deploy/docker-compose.livro.yml`, `docker-compose.nextpro.yml`, `vps-deploy.sh` | Servidores antigos; não usar |
| `deploy/umami/` | Painel de visitas |
| `scripts/gen-og.mjs`, `gen-cover.mjs` | Geram a imagem de compartilhamento e as capas |

A troca de versão no servidor é manual.

## Não remover

- `public/google2226280d8405ec5c.html` e `public/BingSiteAuth.xml`: provam ao Google e ao Bing de quem é o site.

## Nunca versionar

Livro em EPUB ou PDF, senhas, `.env` e manuscrito. O `.gitignore` já barra `*.epub`, `*.pdf`, `cofre/` e `.env*`.
