// Cambiar la imagen principal al hacer clic en las miniaturas
function toExchangeImage(element) {
  const mainImage = document.getElementById("img_main");
  mainImage.src = element.src;
  mainImage.alt = element.alt;
}

// Mostrar la imagen en modal
function viewImage(src) {
  const modal = document.getElementById("image-modal");
  const modalImg = document.getElementById("modal-image");
  modal.classList.remove("hidden");
  modalImg.src = src;
  document.body.style.overflow = "hidden";
}

// Cerrar el modal
function closeModal() {
  const modal = document.getElementById("image-modal");
  modal.classList.add("hidden");
  document.body.style.overflow = "auto";
}

// Modal al hacer clic fuera de la imagen
document.getElementById("image-modal").addEventListener("click", function (e) {
  if (e.target === this) {
    closeModal();
  }
});

// Zoom en el modal con la rueda del mouse
document.getElementById("modal-image").addEventListener("wheel", function (e) {
  e.preventDefault();
  const scale = parseFloat(this.style.transform.replace("scale(", "")) || 1;
  const delta = e.deltaY > 0 ? -0.1 : 0.1;
  const newScale = Math.max(0.5, Math.min(3, scale + delta));
  this.style.transform = `scale(${newScale})`;
});
