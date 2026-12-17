# O que ainda pode ser atualizado no site LUXCAR

Todos os dados do site ficam em um único arquivo: **[config.js](../config.js)**.
O site já está **sem nenhum marcador `[PREENCHER]` visível** e pronto para uso. Abaixo estão apenas os itens opcionais ou provisórios que você pode trocar quando quiser:

---

## 1. Dados de contato e SEO (`config.js`)

| Campo em `config.js` | Estado atual | O que colocar quando quiser |
|---|---|---|
| `contato.whatsapp` | `"5545920014211"` (número de teste) | Trocar pelo WhatsApp oficial (`55` + DDD + número, só dígitos) |
| `contato.telefoneExibicao` | `"(45) 92001-4211"` | Forma formatada do número oficial |
| `empresa.url` | `""` (oculto) | Endereço final após publicar (ex.: `"https://seu-usuario.github.io/luxcar-site/"`) |
| `endereco.cep` | `""` (opcional) | CEP da oficina |
| `horarios` | `[]` (exibe "Consulte pelo WhatsApp") | Lista de horários reais, ex.: `[{ dias: "Segunda a sexta", horas: "08h às 18h" }]` |
| `avaliacoesGoogle` | Link de busca no Google Maps | Opcional: colar o link direto de "Pedir avaliações" (`g.page/r/.../review`) do Perfil da Empresa no Google |
| `depoimentos` | 2 avaliações reais do Google | Para adicionar novas, basta copiar um bloco `{ nome, estrelas, texto }` |

---

## 2. Fotos provisórias para substituir (`assets/img/`)

Quando tiver as fotos reais da oficina e dos serviços, basta substituir os arquivos mantendo o mesmo nome em `assets/img/`:

- `hero.jpg` (16:9, ambiente escuro)
- `antes.jpg` e `depois.jpg` (4:3, mesmo ângulo) — **quando trocar por fotos reais de serviços da LUXCAR, mude `exemplo: true` para `exemplo: false` em `antesDepois` no `config.js` para remover a linha `"Imagens ilustrativas."`**
- `servico-restauracao.jpg`, `servico-pintura.jpg`, `servico-painel.jpg`, `servico-piso.jpg`, `servico-tapecaria.jpg` (4:3)
- `oficina.jpg` (4:3)

---

## 3. Arquivos de SEO (após publicar)

- **`robots.txt`**: descomente a linha `Sitemap:` e coloque o endereço final do site.
- **`sitemap.xml`**: substitua `https://SEU-USUARIO.github.io/luxcar-site/` pelo endereço final do site.
