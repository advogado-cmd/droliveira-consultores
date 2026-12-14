# Checklist de infraestrutura (Cloudflare e DNS)

Ações fora do repositório, aplicadas no painel da Cloudflare pelo responsável pelo domínio.

## 1. Corrigir o `www` (hoje fora do ar)
`https://www.droliveiraconsultores.com.br` retorna `ERR_NAME_NOT_RESOLVED`.

- DNS > Records: criar `CNAME` `www` apontando para `droliveiraconsultores.com.br`, com proxy ativo (nuvem laranja).
- Rules > Redirect Rules: nova regra `301` permanente de `https://www.droliveiraconsultores.com.br/*` para `https://droliveiraconsultores.com.br/$1`, preservando o caminho e a query string.
- Conferir depois: `curl -I https://www.droliveiraconsultores.com.br` deve responder `301` com `location` no domínio sem `www`.

## 2. Liberar os crawlers de IA (GEO)
O bloqueio automático da Cloudflare está injetando `Disallow: /` para mais de 30 agentes no `/robots.txt` servido, o que torna o site invisível em respostas de IA.

- Security > Bots > AI Scrapers and Crawlers: desativar o bloqueio automático.
- Se existir uma WAF rule bloqueando `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `anthropic-ai`, `Google-Extended`, `PerplexityBot` ou `CCBot`, desativá-la.
- Conferir depois: `curl -s https://droliveiraconsultores.com.br/robots.txt` deve mostrar apenas as regras do próprio site (as do `src/app/robots.ts`), sem bloqueio desses agentes.

## 3. Raiz e idioma
- Garantir que a raiz `/` continue redirecionando para `/pt` por padrão, e que o `hreflang="x-default"` aponte para `/pt`.
- O seletor de idioma no cabeçalho é a saída para quem precisa de `/en` ou `/es`.

## 4. Conferência final
- `https://droliveiraconsultores.com.br/llms.txt` deve responder `200`.
- `https://droliveiraconsultores.com.br/llms-full.txt` deve responder `200`.
- `https://droliveiraconsultores.com.br/sitemap.xml` deve listar as páginas novas (`/pt/parceiros`, `/pt/escopo-e-independencia`, `/pt/para-contadores` e equivalentes em `/en` e `/es`).
