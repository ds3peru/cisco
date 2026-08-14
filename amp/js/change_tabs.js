// Galería de imágenes: intercambia la imagen principal por la miniatura clickeada
function toExchangeImage(thumbnail) {
  const mainImage = document.getElementById('img_main');
  if (!mainImage) return;
  mainImage.src = thumbnail.src;

  document.querySelectorAll('.thumbnail-item').forEach((item) => {
    item.classList.remove('border-blue-500');
    item.classList.add('border-transparent');
  });
  const parent = thumbnail.closest('.thumbnail-item');
  if (parent) {
    parent.classList.remove('border-transparent');
    parent.classList.add('border-blue-500');
  }
}

// Modal de imagen ampliada
function viewImage(src) {
  const modal = document.getElementById('image-modal');
  const modalImage = document.getElementById('modal-image');
  if (!modal || !modalImage) return;
  modalImage.src = src;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('image-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Pestañas "Producto" / "Imágenes"
function initializeProductTabs() {
  const productTab = document.getElementById('product-tab');
  const imagesTab = document.getElementById('images-tab');
  const infoSection = document.getElementById('information-section');
  const imagesSection = document.getElementById('images-section');

  if (!productTab || !imagesTab || !infoSection || !imagesSection) return;

  const activeClasses = ['bg-blue-600', 'text-white'];
  const inactiveClasses = ['bg-gray-100', 'text-gray-700'];

  function setActiveTab(activeBtn, inactiveBtn, showEl, hideEl) {
    activeBtn.classList.add(...activeClasses);
    activeBtn.classList.remove(...inactiveClasses);
    inactiveBtn.classList.add(...inactiveClasses);
    inactiveBtn.classList.remove(...activeClasses);
    showEl.classList.remove('hidden');
    hideEl.classList.add('hidden');
  }

  productTab.addEventListener('click', () =>
    setActiveTab(productTab, imagesTab, infoSection, imagesSection)
  );
  imagesTab.addEventListener('click', () =>
    setActiveTab(imagesTab, productTab, imagesSection, infoSection)
  );
}

document.addEventListener('DOMContentLoaded', () => {
  initializeProductTabs();

  const modal = document.getElementById('image-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});
