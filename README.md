# Zine

Site simples para ler um zine com rolagem horizontal.

## Arquivos
- `index.html`: a lista de páginas
- `style.css`: tamanho, espaçamento e tema claro/escuro
- `script.js`: rodinha do mouse rolando para os lados
- `paginas/`: as imagens do zine

## Como colocar suas páginas
1. Substitua os arquivos `1.jpg`, `2.jpg`... em `paginas/` pelos seus.
2. Para mais páginas, copie uma linha `<img>` no `index.html` e mude o número.
3. Se suas imagens forem `.png`, mude a extensão também no `index.html`.

## Páginas duplas
Exporte as duas metades separadas e coloque as duas dentro de `<div class="dupla">` no `index.html`.
Primeiro a metade esquerda, depois a direita.

## Ajustes rápidos
- Espaço entre páginas: `gap` no `style.css`
- Tamanho das páginas: `85vh`, `85dvh` e `85vw`
- Cores de fundo: `--fundo`
