document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const appGrid = document.getElementById('appGrid');
    const appCards = appGrid.getElementsByClassName('app-card');

    function filterApps() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCategory = categoryFilter.value;

        Array.from(appCards).forEach(card => {
            const appName = card.querySelector('h3').textContent.toLowerCase();
            const appCategories = card.getAttribute('data-category').split(' ');

            const matchesSearch = appName.includes(searchTerm);
            const matchesCategory = selectedCategory === 'all' || appCategories.includes(selectedCategory);

            if (matchesSearch && matchesCategory) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    searchInput.addEventListener('input', filterApps);
    categoryFilter.addEventListener('change', filterApps);

    // Initial filter on page load
    filterApps();
});
