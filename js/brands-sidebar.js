document.addEventListener('DOMContentLoaded', function() {
    // Cargar sidebar de desktop
    const sidebarContainer = document.getElementById('brands-sidebar-container');
    if (sidebarContainer) {
        fetch('./components/brands-sidebar.html')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(data => {
                sidebarContainer.innerHTML = data;
            })
            .catch(error => console.error('Error loading brands sidebar:', error));
    }
});
