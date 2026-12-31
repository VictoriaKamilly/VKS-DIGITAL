# VKS Digital

Site da VKS Digital: sites, sistemas sob medida e suporte para pequenos negócios da Paraíba.

Feito em HTML, CSS e JavaScript, sem framework e sem build.

## Ver no computador

Na pasta do projeto, rode `npx serve` e abra o endereço que aparecer. A página 404 usa caminhos que começam com `/`, então só funciona assim ou publicada.

## Publicar na Cloudflare Pages

1. Em Workers & Pages, crie um projeto Pages e conecte este repositório.
2. Deixe o comando de build vazio e a pasta de saída como `/`.
3. Publique e teste no endereço `.pages.dev`.
4. Em Custom domains, adicione `vksdigital.com.br`. No registro.br, use os servidores DNS que a Cloudflare mostrar.

## Onde mudar cada coisa

| O quê | Onde |
| --- | --- |
| Textos | `index.html` (cada seção tem um comentário com o nome) |
| WhatsApp | `5583987617062` em `index.html`, `404.html` e `js/script.js` |
| Cores | `:root`, no início de `css/estilo.css` |
| Telas dos projetos | `img/wam-gestao.webp` e `img/vm-finance.webp` (1280 x 800) |
| Imagem do link compartilhado | `img/compartilhar.png` (1200 x 630) |
| Domínio | `vksdigital.com.br` no início de `index.html` |

O formulário não usa servidor: ele monta a mensagem e abre o WhatsApp. Nada do que a pessoa escreve fica guardado no site.

Não publique telas com nome, valor ou dado real de cliente.
