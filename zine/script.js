// Faz a rodinha do mouse rolar o zine para os lados
const zine = document.getElementById("zine");

zine.addEventListener("wheel", function (evento) {
  // Ctrl + rodinha é zoom, e o touchpad já rola para os lados sozinho
  if (evento.ctrlKey || Math.abs(evento.deltaX) > Math.abs(evento.deltaY)) {
    return;
  }

  evento.preventDefault();

  // Alguns navegadores medem a rodinha em linhas, não em pixels
  const passo = evento.deltaMode === 1 ? 40 : 1;
  zine.scrollLeft += evento.deltaY * passo;
});

// Permite usar as setas do teclado assim que a página abre
zine.focus();
