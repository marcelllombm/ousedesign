# Design: Header com Menu Hambúrguer e Navegação Overlay

**Data:** 2026-04-30
**Status:** Aprovado pelo usuário

## Objetivo
Adicionar navegação completa ao header do OuseDesign com layout de 3 colunas (menu à esquerda, logo centralizado, CTA à direita) e menu overlay tela cheia no mobile.

## Itens de Menu
- **Nossos Serviços** → âncora `#servicos` (seção de serviços no hero)
- **Depoimentos** → âncora `#depoimentos` (nova seção placeholder)
- **Fale Conosco** → âncora `#contato` (seção de contato no footer)

## Arquitetura

### HTML
1. **Header** reestruturado com CSS Grid de 3 colunas:
   - Coluna 1: Botão hambúrguer (mobile) / Links de navegação (desktop)
   - Coluna 2: Logo (centralizado)
   - Coluna 3: Botão "Orçamento" (CTA)

2. **Nav Overlay** (`header__nav-overlay`):
   - Overlay tela cheia com fundo escuro semi-transparente + blur
   - Lista de navegação centralizada vertical e horizontalmente
   - Animação de entrada: fade-in + slide-up nos itens

3. **Nova seção `#depoimentos`**: Placeholder entre hero e footer.

### CSS (header.css)
- **Mobile (< 1024px):**
  - Grid: `auto 1fr auto`
  - Hambúrguer visível, nav-overlay escondido (`opacity: 0`, `visibility: hidden`, `pointer-events: none`)
  - Overlay ativo: `opacity: 1`, `visibility: visible`, `pointer-events: auto`
  - Animação do hambúrguer: ☰ → X via pseudo-elements

- **Desktop (1024px+):**
  - Grid: `1fr auto 1fr`
  - Hambúrguer escondido (`display: none`)
  - Links visíveis à esquerda, alinhados ao início
  - Logo centralizado
  - CTA alinhado ao final

### JavaScript
- Toggle do menu: adiciona/remove classe `active` no overlay e `open` no botão
- Fecha menu ao clicar em um link de navegação
- Fecha menu ao pressionar ESC
- Fecha menu ao clicar fora da lista (no overlay)
- Focus trap no overlay quando aberto
- `aria-expanded` atualizado dinamicamente

### Acessibilidade
- `aria-label` dinâmico no botão hambúrguer ("Abrir menu" / "Fechar menu")
- `aria-expanded="true/false"` no botão
- `role="navigation"` no overlay
- Focus trap: Tab循环 dentro do overlay quando aberto
- Fecha com ESC

## Breakpoints
- Base (< 375px): Menu hambúrguer, overlay tela cheia
- 375px+: Ajustes de tamanho de fonte
- 768px+: Ajustes de padding
- 1024px+: Links visíveis, hambúrguer escondido, grid `1fr auto 1fr`
- 1440px+: Ajustes de espaçamento

## Arquivos Modificados
- `index.html` — reestruturação do header, adição do nav-overlay, nova seção depoimentos
- `css/header.css` — novos estilos para grid, hambúrguer, overlay, navegação desktop
- `index.html` (script) — JS para toggle do menu, focus trap, ESC
