function upDate(previewPic) {
  const caja = document.getElementById("image");
  caja.innerHTML = previewPic.alt;
  caja.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  const caja = document.getElementById("image");
  caja.style.backgroundImage = "url('')";
  caja.innerHTML = "Pasa el ratón o usa Tab sobre una imagen.";
}

function configurarTabIndex() {
  const imagenes = document.getElementsByTagName("img");
  for (let i = 0; i < imagenes.length; i++) {
    imagenes[i].setAttribute("tabindex", "0");
  }
}

window.onload = configurarTabIndex;