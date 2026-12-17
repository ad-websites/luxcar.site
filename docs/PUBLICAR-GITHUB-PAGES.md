# Como publicar o site da LUXCAR no GitHub Pages

O site já está 100% pronto para o GitHub Pages (caminhos relativos, `.nojekyll`, `404.html`, `robots.txt` e `sitemap.xml`). Você não precisa de backend nem pagar hospedagem.

---

## Passo 1 — Preencher seus dados antes de publicar

1. Abra o arquivo `config.js` (pode ser no Bloco de Notas ou VS Code).
2. Troque o número de teste pelo WhatsApp oficial e preencha endereço, horários, texto "Sobre" e depoimentos reais (veja a lista completa em [FALTA-PREENCHER.md](FALTA-PREENCHER.md)).
3. Substitua as fotos em `assets/img/` e mude `exemplo: true` para `exemplo: false`.

---

## Passo 2 — Criar o repositório no GitHub

1. Acesse [github.com](https://github.com) e faça login (ou crie uma conta gratuita).
2. Clique em **New** (Novo repositório).
3. Em **Repository name**, digite por exemplo `luxcar-site`.
4. Deixe como **Public** (necessário para GitHub Pages gratuito).
5. Clique em **Create repository**.

---

## Passo 3 — Enviar os arquivos do site

Você pode enviar **sem instalar Git**, direto pelo navegador:

1. Na tela do repositório vazio, clique em **uploading an existing file**.
2. Arraste os arquivos e pastas do site para a página:
   - `index.html`, `404.html`, `config.js`, `robots.txt`, `sitemap.xml`, `.nojekyll`
   - Pastas: `assets/`, `css/`, `js/`
   - *(Não precisa subir `node_modules/`, `tests/`, `.claude/` nem `docs/` — embora não atrapalhem o site.)*
3. No campo **Commit changes**, escreva `Publicação inicial do site LUXCAR` e clique em **Commit changes**.

> **Se preferir usar Git pelo terminal:**
> ```bash
> git init
> git add index.html 404.html config.js robots.txt sitemap.xml .nojekyll assets css js .gitignore
> git commit -m "Publicação inicial do site LUXCAR"
> git branch -M main
> git remote add origin https://github.com/SEU-USUARIO/luxcar-site.git
> git push -u origin main
> ```

---

## Passo 4 — Ativar o GitHub Pages

1. No repositório, clique em **Settings** (Configurações).
2. No menu lateral esquerdo, clique em **Pages**.
3. Em **Build and deployment → Source**, selecione **Deploy from a branch**.
4. Em **Branch**, escolha **main** e a pasta **/ (root)**, depois clique em **Save**.
5. Aguarde cerca de 1 a 2 minutos e atualize a página. O link do seu site aparecerá no topo, algo como:
   `https://SEU-USUARIO.github.io/luxcar-site/`

---

## Passo 5 — Atualizar o SEO com o link final

Depois que o link estiver no ar:
1. Coloque o endereço final em `empresa.url` no `config.js`.
2. Atualize o endereço em `sitemap.xml` e descomente a linha `Sitemap:` em `robots.txt`.
3. Envie os 3 arquivos atualizados ao GitHub.

---

## Opcional — Usar domínio próprio (ex.: `luxcartapecaria.com.br`)

1. Registre o domínio (ex.: no [Registro.br](https://registro.br/)).
2. Em **Settings → Pages → Custom domain**, digite seu domínio e salve.
3. No painel de DNS do seu domínio, adicione:
   - 4 registros **A** apontando para os IPs do GitHub Pages: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 registro **CNAME** de `www` apontando para `SEU-USUARIO.github.io`
4. Volte em **Settings → Pages** e marque **Enforce HTTPS** assim que o certificado ficar disponível.
