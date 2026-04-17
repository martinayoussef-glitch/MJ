window.getSearchTemplate = () => `
    <div class="search-container animate-slide-up" style="background: white; padding: 2rem; border-radius: 20px; box-shadow: var(--shadow-elite);">
        <h3 style="margin-bottom: 1.5rem;">Advanced Hall Search</h3>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
            <div class="form-group"><label>Date</label><input type="date" class="form-control" style="color:black;"></div>
        </div>
        <button onclick="window.appAPI.performSearch()" class="btn-primary" style="margin-top:1rem;">Search Database</button>
        <div id="search-results" style="margin-top: 2rem;"></div>
    </div>
`;

window.performSearch = () => {
    document.getElementById('search-results').innerHTML = '<p>No results found for current criteria.</p>';
    window.notify('Search completed');
};
