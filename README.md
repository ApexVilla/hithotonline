# HitHotOnline

Site da emissora digital **HitHotOnline** (`hithotonline.com`), feito para quem ouve na Venezuela e na diáspora (Colômbia, Espanha, EUA, Chile, Peru e Brasil). É um site estático: Astro, React só no player, e Tailwind.

A cópia da interface está em espanhol venezuelano. Este README está em português.

O visual é de site de emissora: barra preta com o player, carrossel de programas, notícias, ranking e rodapé comercial. As fotos ficam em `public/media/` e os créditos em `/creditos`.

## Rodar

```bash
npm install
npm run dev
```

Abre em [http://127.0.0.1:4477](http://127.0.0.1:4477).

```bash
npm run build
npm run preview
```

O build gera a pasta `dist/`, pronta para qualquer hospedagem estática.

## O que mudar (um arquivo)

Tudo que é marca, sinal e cor mora em `src/config/station.ts`.

| Campo | Efeito |
| --- | --- |
| `name`, `shortName`, `wordmark` | Nome no logo, títulos, rodapé e textos |
| `domain`, `url` | Canônicos, Open Graph e sitemap |
| `tagline`, `description` | Hero, SEO e manifesto PWA |
| `colors` | Variáveis de cor do tema (fundo, calor, ouro, lagoa) |
| `stream.url` | URL Icecast/Shoutcast do áudio |
| `stream.fallbackUrl` | Segunda URL se a primeira cair |
| `stream.cors` | `true` só se o servidor manda `Access-Control-Allow-Origin`. Sem isso, deixe `false` para o áudio não ficar mudo |
| `stream.metadataFormat` | `somafm`, `icecast` ou `none` |
| `stream.metadataUrl` | JSON do que está tocando |
| `stream.artwork` | `itunes` busca a capa; `none` usa uma capa gerada |
| `whatsapp`, `whatsappDisplay` | Botão e formulário de saludos |
| `socials`, `email`, `cities` | Rodapé, contato e a faixa de cidades |

O manifesto PWA (`/manifest.webmanifest`) e o `astro.config.ts` leem esse mesmo arquivo. Depois de mudar nome, stream ou cor, rode `npm run build` de novo.

O wordmark é um SVG tipográfico: barras de sinal e o texto de `wordmark.plain`, `wordmark.heat` e `wordmark.suffix`.

Para regenerar ícones e a imagem de Open Graph:

```bash
npm run icons
```

## Stream de demonstração

O player usa um Icecast público da SomaFM, canal PopTron:

`https://ice5.somafm.com/poptron-128-mp3`

A música agora vem de `https://somafm.com/songs/poptron.json`. Quando não há capa, o site pede uma no iTunes. **Troque essa URL pela sinal licenciada da emissora antes de ir ao ar.** A SomaFM é só para a demo e o uso deles é pessoal.

Se o encoder novo for Icecast, aponte `metadataFormat` para `icecast` e `metadataUrl` para o `status-json.xsl`. O título no formato `Artista - Tema` vira artista e música. Com `none`, o player mostra o nome da emissora.

O player fica fixo em todas as páginas: play/pause, volume, “en vivo”, equalizador e capa. Não tem barra de seek, porque é sinal ao vivo. A navegação não corta o áudio.

## O que foi emprestado

- **La Mega e Éxitos:** o herói é o programa no ar, com um CTA grande de escutar; a programação é por dia; cada locutor está amarrado ao seu espaço.
- **Radio Caracas Radio:** a grade é a peça séria da casa, com a hora da Venezuela explícita (VET, UTC−4, sem horário de verão).
- **Los 40:** ranking com número grande, filtro por gênero e seta de sobe/desce.
- **iHeartRadio, Spotify e Apple Music:** player persistente embaixo, capa + tema + artista, selo ao vivo e volume. Sem seek.
- **Radio Garden:** fundo escuro, a cidade como lugar de escuta, e movimento só onde ajuda.

Notícias, ranking, podcasts, eventos e saludos são **conteúdo de exemplo**, marcado na interface. Os podcasts ainda não têm arquivo de áudio.

## Deploy na VPS

O `site` do Astro já é `https://hithotonline.com`, então canônicos, Open Graph e o sitemap saem com esse domínio. Inclui `manifest.webmanifest`, ícones e um service worker (`public/sw.js`). O service worker não intercepta o stream (é outro domínio).

Troque o WhatsApp placeholder (`584120000000`) antes de publicar. O formulário de saludos não tem backend: abre o WhatsApp com a mensagem pronta.

Na VPS, com Node 22 e Nginx:

```bash
sudo mkdir -p /var/www/hithotonline
sudo git clone https://github.com/ApexVilla/hithotonline.git /opt/hithotonline
cd /opt/hithotonline
npm ci
npm run build
sudo rsync -a --delete dist/ /var/www/hithotonline/
```

`/opt/hithotonline` é o clone. `/var/www/hithotonline` é só o `dist/`, o que o Nginx serve.

Atualizações seguintes, a partir de `/opt/hithotonline`:

```bash
./deploy.sh
```

O script faz `git pull --ff-only`, `npm ci`, `npm run build` e copia `dist/` para `/var/www/hithotonline`.

Exemplo de server block em `/etc/nginx/sites-available/hithotonline`:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name hithotonline.com www.hithotonline.com;

    root /var/www/hithotonline;
    index index.html;

    location / {
        try_files $uri $uri/ $uri/index.html =404;
    }

    location ~* \.(?:css|js|mjs|svg|png|jpg|jpeg|webp|woff2|ico|webmanifest)$ {
        expires 7d;
        add_header Cache-Control "public";
        try_files $uri =404;
    }
}
```

Ative o site e peça o certificado:

```bash
sudo ln -s /etc/nginx/sites-available/hithotonline /etc/nginx/sites-enabled/hithotonline
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d hithotonline.com -d www.hithotonline.com
```

O Certbot reescreve o server block para escutar 443 e redirecionar o HTTP. O DNS de `hithotonline.com` e `www.hithotonline.com` precisa apontar para a VPS antes do `certbot`.
