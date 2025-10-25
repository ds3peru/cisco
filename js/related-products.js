// load desde database.json o ubiquiti.json según la página
document.addEventListener('DOMContentLoaded', function () {
  loadRelatedProducts();
});

async function loadRelatedProducts() {
  try {
    const currentPage = window.location.pathname;
    let dataSource, currentProductId, productFilter;
    
    if (currentPage.includes('U6-LITE.html')) {
      // para páginas de Ubiquiti
      dataSource = './js/database/ubiquiti/ubiquiti.json';
      currentProductId = 'U6-LITE';
      productFilter = 'ubiquiti';
    } else if (currentPage.includes('U6+.html')) {
      // para páginas de Ubiquiti U6+
      dataSource = './js/database/ubiquiti/ubiquiti.json';
      currentProductId = 'U6+';
      productFilter = 'ubiquiti';
    } else {
      // Para páginas de AMP (por defecto)
      dataSource = './js/database/database.json';
      currentProductId = '6-1427200-4';
      productFilter = 'amp';
    }
    
    const response = await fetch(dataSource);
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo de productos');
    }
    
    const data = await response.json();
    
    // Obtener productos relacionados (excluyendo el producto actual)
    const relatedProducts = getRelatedProducts(data, currentProductId, productFilter);
    
    // Renderizar los productos en la página
    renderRelatedProducts(relatedProducts);
    
  } catch (error) {
    console.error('Error al cargar productos relacionados:', error);
    // Si hay error, mantener los productos estáticos
  }
}

function getRelatedProducts(data, currentProductId, productFilter) {
  const allProducts = [];
  
  if (productFilter === 'ubiquiti') {
    // Manejar datos de Ubiquiti
    data.ubiquiti.productos.forEach(product => {
      // Excluir el producto actual
      if (product.id !== currentProductId) {
        allProducts.push({
          ...product,
          category: product.categoria_producto,
          model: product.id,
          detail: product.descripcion,
          image: product.imagen_principal,
          url: product.url
        });
      }
    });
    
    // Priorizar productos de la misma categoría (U6)
    const u6Products = allProducts.filter(product => 
      product.category === 'U6'
    );
    
    // Si hay suficientes productos U6, usar solo esos
    if (u6Products.length >= 6) {
      return shuffleArray(u6Products).slice(0, 6);
    }
    
    // Si no hay suficientes, mezclar con otros productos Ubiquiti
    const relatedProducts = allProducts.filter(product => 
      product.category === 'UAP-AC' || 
      product.category === 'UAP' ||
      product.category === 'UAP-IW'
    );
    
    const combinedProducts = [...u6Products, ...relatedProducts];
    return shuffleArray(combinedProducts).slice(0, 6);
    
  } else {
    // Manejar datos de AMP (lógica original)
    data.categories.forEach(category => {
      category.products.forEach(product => {
        // Excluir el producto actual
        if (product.model !== currentProductId) {
          allProducts.push({
            ...product,
            category: category.name
          });
        }
      });
    });
    
    // Priorizar productos de la misma categoría (Cat 6) y relacionados
    const cat6Products = allProducts.filter(product => 
      product.category.includes('Cat 6') || 
      product.category.includes('RJ45') || 
      product.category.includes('Patch') ||
      product.category.includes('Jack')
    );
    
    // Si hay suficientes productos Cat 6, usar solo esos
    if (cat6Products.length >= 6) {
      return shuffleArray(cat6Products).slice(0, 6);
    }
    
    // Si no hay suficientes, mezclar con otros productos relacionados
    const relatedProducts = allProducts.filter(product => 
      product.category.includes('AMP') && 
      (product.category.includes('Cat 5e') || 
       product.category.includes('Cat 6A') ||
       product.category.includes('Conector') ||
       product.category.includes('Patch Panel'))
    );
    
    const combinedProducts = [...cat6Products, ...relatedProducts];
    return shuffleArray(combinedProducts).slice(0, 6);
  }
}

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function renderRelatedProducts(products) {
  const productsGrid = document.querySelector('.grid.grid-cols-1.sm\\:grid-cols-2.lg\\:grid-cols-3.gap-6');
  
  if (!productsGrid || products.length === 0) {
    return;
  }
  
  // Limpiar productos existentes
  productsGrid.innerHTML = '';
  
  // Crear HTML para cada producto
  products.forEach(product => {
    const productCard = createProductCard(product);
    productsGrid.appendChild(productCard);
  });
}

function createProductCard(product) {
  const card = document.createElement('a');
  card.href = product.url;
  card.className = 'group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-200 hover:border-blue-500';
  card.target = '_blank';
  card.rel = 'noopener';
  
  // Determinar la URL de la imagen
  let imageUrl = product.image;
  if (!imageUrl.startsWith('http') && !imageUrl.startsWith('https://')) {
    if (imageUrl.startsWith('images/')) {
      // Para productos Ubiquiti
      if (product.url && product.url.includes('ubiquiti')) {
        imageUrl = `https://web.netperu100.com/ubiquiti/${imageUrl}`;
      } else {
        // Para productos AMP
        imageUrl = `https://www.ds3comunicaciones.com/AMP/${imageUrl}`;
      }
    } else if (imageUrl.startsWith('https://www.ds3comunicaciones.com/AMP/images/')) {
      imageUrl = imageUrl;
    } else {
      // Para productos Ubiquiti
      if (product.url && product.url.includes('ubiquiti')) {
        imageUrl = `https://web.netperu100.com/ubiquiti/images/${imageUrl}`;
      } else {
        // Para productos AMP
        imageUrl = `https://www.ds3comunicaciones.com/AMP/images/${imageUrl}`;
      }
    }
  }
  
  card.innerHTML = `
    <div class="p-5 flex flex-col h-full">
      <div class="flex-grow flex items-center justify-center mb-4 h-40">
        <img src="${imageUrl}" 
             alt="${product.detail}" 
             class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
             onerror="this.src='https://via.placeholder.com/200x200?text=Imagen+no+disponible'">
      </div>
      <div class="border-t pt-4">
        <div class="flex justify-between flex-col items-center mb-2">
          <h3 class="text-lg font-bold text-gray-800">
            ${product.model}
          </h3>
        </div>
        <p class="text-sm text-gray-600 mt-2 group-hover:text-gray-800 transition-colors line-clamp-2">
          ${product.detail}
        </p>
        <div class="text-center mt-6 text-blue-600 font-semibold">
          Ver Producto
        </div>
      </div>
    </div>
  `;
  
  return card;
}

// Función para actualizar productos manualmente (opcional)
function refreshRelatedProducts() {
  const grid = document.getElementById('related-products-grid');
  if (grid) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-8">
        <div class="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-lg">
          <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Actualizando productos...
        </div>
      </div>
    `;
  }
  loadRelatedProducts();
}

// Función para mostrar productos por categoría
function showProductCategories() {
  const modal = createCategoryModal();
  document.body.appendChild(modal);
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function createCategoryModal() {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
  modal.style.display = 'none';
  
  modal.innerHTML = `
    <div class="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-xl font-bold text-gray-800">Seleccionar Categoría de Productos</h3>
        <button onclick="closeCategoryModal()" class="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
      </div>
      <div id="category-buttons" class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <!-- Los botones se cargarán dinámicamente -->
      </div>
    </div>
  `;
  
  // Cargar categorías
  loadCategoriesForModal(modal);
  
  return modal;
}

async function loadCategoriesForModal(modal) {
  try {
    const response = await fetch('./js/database/database.json');
    if (!response.ok) return;
    
    const data = await response.json();
    const categoryButtons = modal.querySelector('#category-buttons');
    
    categoryButtons.innerHTML = '';
    
    data.categories.forEach(category => {
      const button = document.createElement('button');
      button.className = 'p-3 text-left border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors';
      button.innerHTML = `
        <div class="font-medium text-gray-800">${category.name}</div>
        <div class="text-sm text-gray-600">${category.products.length} productos</div>
      `;
      
      button.onclick = () => {
        loadProductsByCategory(category.name);
        closeCategoryModal();
      };
      
      categoryButtons.appendChild(button);
    });
    
  } catch (error) {
    console.error('Error al cargar categorías:', error);
  }
}

function closeCategoryModal() {
  const modal = document.querySelector('.fixed.inset-0.bg-black.bg-opacity-50');
  if (modal) {
    modal.remove();
    document.body.style.overflow = '';
  }
}

async function loadProductsByCategory(categoryName) {
  try {
    const response = await fetch('./js/database/database.json');
    if (!response.ok) return;
    
    const data = await response.json();
    const category = data.categories.find(cat => cat.name === categoryName);
    
    if (category) {
      const products = category.products.slice(0, 6); // Máximo 6 productos
      renderRelatedProducts(products);
    }
    
  } catch (error) {
    console.error('Error al cargar productos por categoría:', error);
  }
}

// Función para cambiar el número de productos mostrados
function setRelatedProductsCount(count) {
  // Esta función se puede usar para cambiar dinámicamente cuántos productos mostrar
  console.log(`Mostrando ${count} productos relacionados`);
}
