# LegendaIA

Plataforma web Next.js para pesquisar títulos, procurar legendas e traduzir ficheiros SRT.

## Incluído
- Interface responsiva em português.
- Upload de ficheiros .srt, parsing de cues e exportação mantendo os timestamps.
- Tradução em lotes através de endpoint compatível com LibreTranslate.
- Pesquisa de filmes/séries via TMDB.
- Endpoint de pesquisa de legendas via OpenSubtitles API (metadados).

## Desenvolvimento
Requisitos: Node.js 20+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Variáveis de ambiente
- LIBRETRANSLATE_URL: URL completa do endpoint /translate de uma instância LibreTranslate.
- LIBRETRANSLATE_API_KEY: opcional, se o serviço exigir chave.
- TMDB_API_KEY: token de leitura da API TMDB.
- OPENSUBTITLES_API_KEY: chave da API OpenSubtitles.

As chaves são lidas apenas no servidor. Nunca as coloques no código do browser.

## Limitações e próximos passos
A pesquisa OpenSubtitles devolve metadados e ficheiros associados, mas o fluxo de download autenticado ainda não está implementado. O catálogo TMDB encontra títulos, mas não garante disponibilidade de legendas. O serviço de tradução tem de ser configurado separadamente; não há uma API pública gratuita garantida para produção.

## Deploy na Vercel
Importa este repositório em https://vercel.com/new, escolhe Next.js e adiciona as variáveis de ambiente. Cada push para main gera um novo deploy.
