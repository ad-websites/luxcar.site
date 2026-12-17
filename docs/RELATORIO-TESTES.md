# Relatório de Testes — Site LUXCAR ("Tapeçaria do Futuro")

Os testes foram conduzidos em **2 rodadas** pelos 3 agentes especializados definidos em `.claude/agents/`:
- `testador-logica` (testes unitários + Playwright do formulário e comparador antes/depois)
- `testador-animacoes` (Playwright em 1440px, 1920px, 360px e 390px com toque + inspeção visual)
- `revisor` (console, links, acessibilidade WCAG AA + axe-core, desempenho, SEO local e integridade de conteúdo)

---

## Resumo Geral

| Agente | Rodada 1 | Correções aplicadas | Rodada 2 (Final) | Relatório individual |
|---|---|---|---|---|
| **testador-logica** | 32 / 35 | 3 correções | **35 / 35 (100%)** | [report-logica.md](../tests/report-logica.md) |
| **testador-animacoes** | 32 / 32 (4 achados visuais) | 4 correções | **32 / 32 + visual OK (100%)** | [report-animacoes.md](../tests/report-animacoes.md) |
| **revisor** | 6 / 8 | 4 correções | **8 / 8 (100%)** | [report-revisor.md](../tests/report-revisor.md) |
| **Total automatizado** | 70 / 75 | 10 correções | **75 / 75 (100%)** | — |

---

## Problemas encontrados na Rodada 1 e corrigidos

1. **Textura de couro muito clara (`.section-leather`)** — *testador-animacoes*
   - *Causa:* opacidade alta no `feColorMatrix` do ruído SVG em `css/base.css`, dificultando a leitura de textos secundários.
   - *Correção:* alfa do ruído reduzido para `0.08`, mantendo textura sutil sobre fundo escuro e alto contraste.
2. **Ícones dos cards de serviço cortados pela metade (`.service-icon`)** — *testador-animacoes*
   - *Causa:* o medalhão estava dentro de `.service-media` (`overflow: hidden`) com `bottom: -22px`.
   - *Correção:* movido para `.service-body` (`top: -26px`) em `js/render.js` e `css/components.css`.
3. **Ícone de relógio ("Horário") sólido em `#contato`** — *testador-animacoes*
   - *Causa:* `<path>` preenchido sem recorte interno.
   - *Correção:* substituído por círculo + ponteiros em traço (`stroke="currentColor"`) em `index.html`.
4. **Botão fixo do WhatsApp cobrindo opções do formulário no celular** — *testador-animacoes*
   - *Causa:* o `IntersectionObserver` observava apenas `.quote-nav` (base do formulário).
   - *Correção:* passou a observar `#quote-form` inteiro em `js/nav.js`, ocultando `#whats-float` no mobile enquanto o formulário está na tela.
5. **Arraste horizontal por toque no Antes/Depois travando em ~32% no celular** — *testador-logica*
   - *Causa:* `setPointerCapture` adiado e `preventDefault` em `pointermove` conflitavam com gestos touch nativos do Chromium mobile.
   - *Correção:* tratamento dedicado com Touch Events (`touchmove` com `{ passive: false }` quando horizontal) em `js/before-after.js`, mantendo a rolagem vertical livre.
6. **`normalizePhone` rejeitando números com DDD 55 sem DDI** — *testador-logica*
   - *Causa:* condição `d.indexOf("55") !== 0` impedia adicionar o DDI 55 em números de 10/11 dígitos cujo DDD era `55`.
   - *Correção:* condição simplificada para `if (d.length === 10 || d.length === 11) d = "55" + d;` em `js/whatsapp.js`.
7. **Foco por teclado bloqueado antes do scroll (`autoAlpha: 0`)** — *testador-logica* e *revisor*
   - *Causa:* `autoAlpha: 0` no GSAP aplicava `visibility: hidden`, retirando elementos interativos (como `.ba-handle` e `.service-cta`) da ordem de Tab.
   - *Correção:* substituído por `opacity: 0` + revelação imediata no evento `focusin` em `js/animations.js`.
8. **Violação axe-core `label-content-name-mismatch` na marca do topo (`.brand`)** — *revisor*
   - *Causa:* ausência de espaço entre `<strong>LUXCAR</strong>` e `<small>Tapeçaria do Futuro</small>` frente ao `aria-label`.
   - *Correção:* espaço adicionado e texto auxiliar movido para `<span class="sr-only">, voltar ao início</span>` em `index.html`.
9. **Áreas de toque menores que 44×44px no celular (390×844)** — *revisor*
   - *Correção:* `min-height: 44px` garantido em `.brand`, `.scroll-hint` (`44×44px`), `.summary-edit`, `.btn-sm`, `.contact-list a` e links de `#testimonials`.
10. **Contraste baixo no ícone branco de `.whats-float` (1.98:1 sobre `#25d366`)** — *revisor*
    - *Correção:* cor do ícone alterada para `#062e17` (**7.5:1**, WCAG AAA).

---

## Métricas finais (Rodada 2)

- **Console e rede:** 0 erros, 0 avisos, 0 requisições falhas em desktop e mobile.
- **Acessibilidade (axe-core):** 0 violações *critical*, *serious* ou *moderate* em desktop e mobile; navegação completa por teclado validada.
- **Desempenho:** peso total local de ~1,14 MB; todas as 13 imagens abaixo de 110 KB; CLS = `0.0107`; 0 frames acima de 50 ms e 0 *long tasks* durante rolagem completa nos 4 viewports.
- **Robustez das animações:** 20/20 blocos permanecem visíveis com GSAP bloqueado (`page.route` abort) e 23/23 ficam imediatamente visíveis com `prefers-reduced-motion: reduce`.
- **Rolagem horizontal:** 0 px de overflow em 1440px, 1920px, 360px e 390px.
- **Conteúdo:** nenhum dado inventado; 8/8 fotos ilustrativas identificadas com o selo `"Foto ilustrativa – exemplo"`.

---

## Capturas geradas

As capturas finais (página inteira + 8 seções por viewport) estão salvas em:
- `tests/screenshots/desktop-1440/`
- `tests/screenshots/desktop-1920/`
- `tests/screenshots/mobile-360/`
- `tests/screenshots/mobile-390/`

---

## Como reexecutar os testes localmente

```powershell
# No diretório do projeto (com Node.js no PATH):
node tests/unit-whatsapp.test.js
npx.cmd playwright test
```
