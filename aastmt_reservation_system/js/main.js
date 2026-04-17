// Global Notifier
window.notify = (msg, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        position: fixed; bottom: 20px; right: 20px; padding: 1rem 2rem; 
        border-radius: 12px; background: ${type === 'success' ? '#10B981' : '#EF4444'}; 
        color: white; box-shadow: 0 10px 30px rgba(0,0,0,0.2); 
        z-index: 2000; animation: slideUp 0.3s ease;
    `;
    toast.innerText = msg;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// Toggle Ramadan Mode
window.toggleRamadan = (checked) => {
    window.state.isRamadan = checked;
    document.body.classList.toggle('ramadan-mode', checked);
    window.notify(checked ? 'Ramadan Schedule Shifted' : 'Standard Schedule Restored');
    window.renderView(window.state.currentView);
};

// Bridge all functions to appAPI for cleaner HTML calls
window.appAPI = {
    handleLogin: (e) => window.handleLogin(e),
    handleLogout: () => window.handleLogout(),
    renderView: (v) => window.renderView(v),
    adminApprove: (id) => window.adminApprove(id),
    adminReject: (id) => window.adminReject(id),
    forwardToFaisal: (id) => window.forwardToFaisal(id),
    showRejectForm: (id) => window.showRejectForm(id),
    generateMorningReport: () => window.generateMorningReport(),
    managerFinalApprove: (id) => window.managerFinalApprove(id),
    submitBooking: () => window.submitBooking(),
    toggleFormFields: () => window.toggleFormFields(),
    toggleRamadan: (c) => window.toggleRamadan(c),
    performSearch: () => window.performSearch(),
    toggleOverride: (u, c) => window.toggleOverride(u, c)
};

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    if (window.renderApp) {
        window.renderApp();
    } else {
        console.error('Core modules failed to load. Check script order in index.html.');
    }
});
