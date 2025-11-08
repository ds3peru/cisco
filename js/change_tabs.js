
function viewImage(src) {
  const modal = document.getElementById("image-modal");
  const modalImg = document.getElementById("modal-image");

  if (!modal || !modalImg) return;

  modalImg.src = src;
  modal.classList.remove("hidden");
}


function closeModal() {
  const modal = document.getElementById("image-modal");
  if (!modal) return;

  modal.classList.add("hidden");
}


document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("image-modal");
  if (!modal) return;

  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      closeModal();
    }
  });
});
