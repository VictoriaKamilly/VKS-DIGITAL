# VKS Digital

Site da VKS Digital: sites, sistemas sob medida e suporte para pequenos negócios da Paraíba.

Feito em HTML, CSS e JavaScript, sem framework e sem build.

## Ver no computador

Na pasta do projeto, rode `npx serve` e abra o endereço que aparecer. A página 404 usa caminhos que começam com `/`, então só funciona assim ou publicada.

## Publicar no servidor (Contabo)

Passo a passo para Ubuntu ou Debian com Nginx. Rode os comandos no servidor, por SSH, com um usuário que tenha `sudo`.

1. Na zona DNS do domínio, crie dois registros do tipo A com o IP do servidor: `vksdigital.com.br` e `www.vksdigital.com.br`. Se já houver registros AAAA (IPv6), eles precisam apontar para este servidor ou ser removidos.
2. Instale os programas e baixe o site:

   ```bash
   sudo apt update
   sudo apt install -y nginx git certbot python3-certbot-nginx
   sudo git clone https://github.com/VictoriaKamilly/VKS-DIGITAL.git /var/www/vksdigital
   ```

3. Ative o site:

   ```bash
   sudo cp /var/www/vksdigital/servidor/nginx.conf /etc/nginx/sites-available/vksdigital
   sudo ln -s /etc/nginx/sites-available/vksdigital /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```

4. Se o servidor usa o firewall `ufw`, libere o acesso: `sudo ufw allow "Nginx Full"`.
5. Quando o domínio já abrir o site, ative o HTTPS. O Certbot renova o certificado sozinho.

   ```bash
   sudo certbot --nginx --redirect -d vksdigital.com.br -d www.vksdigital.com.br
   ```

Para atualizar o site depois de mudar a `main`: `sudo git -C /var/www/vksdigital pull`.

Não copie o `nginx.conf` de novo depois do passo 5, porque isso apaga a configuração do HTTPS.

## Onde mudar cada coisa

| O quê | Onde |
| --- | --- |
| Textos | `index.html` (cada seção tem um comentário com o nome) |
| WhatsApp | `5583987617062` em `index.html`, `404.html` e `js/script.js` |
| Política de Privacidade | `privacidade.html`. Se mudar os dados tratados, mude o texto e a data |
| Identificação e e-mail | Rodapé de `index.html` e de `privacidade.html` |
| Fonte | `fonts/inter.woff2`, servida pelo próprio site (licença em `fonts/OFL.txt`) |
| Cores | `:root`, no início de `css/estilo.css` |
| Animações | "MOVIMENTO E PROFUNDIDADE", em `css/estilo.css`, e "Movimento", em `js/script.js` |
| Telas dos projetos | `img/wam-gestao.webp` e `img/vm-finance.webp` (1280 x 800) |
| Imagem do link compartilhado | `img/compartilhar.png` (1200 x 630) |
| Domínio | `vksdigital.com.br` no início de `index.html` |

O formulário não usa servidor: ele monta a mensagem e abre o WhatsApp. Nada do que a pessoa escreve fica guardado no site.

Não publique telas com nome, valor ou dado real de cliente.
