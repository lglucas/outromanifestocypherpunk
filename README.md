<div align="center">

# ∅ outromanifesto.space

### Site de divulgação · *O Outro Manifesto Cypherpunk*

**por que a tecnologia que prometia libertar virou braço do controle**

[![Livro](https://img.shields.io/badge/livro-©%20·%20CC%20BY--SA%20em%2022%2F05%2F2028-e0902f?style=flat-square)](https://outromanifesto.space/download)
[![Astro](https://img.shields.io/badge/Astro-5-bc52ee?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![i18n](https://img.shields.io/badge/i18n-PT%20·%20EN-3E5A6E?style=flat-square)](#-internacionalização)
[![Deploy](https://img.shields.io/badge/deploy-Docker%20→%20GHCR%20→%20VPS-2b3b4a?style=flat-square&logo=docker&logoColor=white)](#-deploy)
[![Status](https://img.shields.io/badge/status-no%20ar-2e7d32?style=flat-square)](https://outromanifesto.space)

</div>

---

Site **bilíngue (PT/EN)** do livro *O Outro Manifesto Cypherpunk*, de [**Lucas Lopes Galvão**](https://lucasgalvao.com.br).

- **Português:** [na Amazon.com.br](https://www.amazon.com.br/dp/B0HV15N64P)
- **English:** [*The Other Cypherpunk Manifesto* on Amazon](https://www.amazon.com/dp/B0HTKV9WHV)
- **Lançamento:** 31/12/2026. **Livre** (PDF e EPUB, CC BY-SA 4.0) em **22/05/2028**.

## ✦ Sobre

O site é a frente de **divulgação** do livro. Três objetivos, nesta ordem:

1. **Plataforma do autor** — hub de credibilidade.
2. **Levar à Amazon** (Kindle).
3. **Lista de leitores**, avisada no lançamento e na liberação gratuita.

> Até 22/05/2028, o livro é **© todos os direitos reservados**. Nessa data passa a **Creative Commons BY-SA 4.0**.

## ⚙️ Stack

| Camada | Tecnologia |
|---|---|
| Framework | [Astro 5](https://astro.build) (adapter Node, `standalone`) |
| Estilo | [Tailwind CSS 4](https://tailwindcss.com) |
| Conteúdo | MDX por idioma |
| Captura de e-mail | [Listmonk](https://listmonk.app) (self-hosted) |
| Entrega | Docker → GHCR → VPS atrás de Cloudflare Tunnel |

## ▶️ Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:4321
```

## 📦 Build

```bash
npm run build
npm run preview  # node ./dist/server/entry.mjs
```

## 🌐 Internacionalização

| Idioma | Rota |
|---|---|
| 🇧🇷 Português (padrão) | `/` |
| 🇬🇧 English | `/en` |

Dicionários em `src/i18n/`; textos longos em MDX por idioma.

## 🚀 Deploy

Disparado por **tag `v*`** → GitHub Actions builda a imagem → **GHCR** → VPS (Docker Compose) atrás de **Cloudflare Tunnel**.

```bash
npm version patch --no-git-tag-version
git commit -am "chore: bump vX.Y.Z"
git tag vX.Y.Z && git push origin main --tags
```

## 🗂️ Estrutura

```text
src/
├── pages/        rotas (PT em /, EN em /en)
├── i18n/         dicionários
├── layouts/      Base.astro
└── components/   LanguageSwitcher, …
deploy/           docker-compose.livro.yml · vps-deploy.sh
.github/workflows/deploy.yml
```

## 📄 Licença

- **Conteúdo do livro:** © todos os direitos reservados até 22/05/2028; depois, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- **Código do site:** ver `LICENSE` (a definir)

---

<div align="center"><sub>∅ <b>Lucas Lopes Galvão</b> · 2026 · <a href="https://outromanifesto.space">outromanifesto.space</a></sub></div>