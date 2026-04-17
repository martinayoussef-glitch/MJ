window.renderApp = () => {
    const root = document.getElementById('app-root');
    const loading = document.getElementById('loading-screen');
    if (loading) loading.style.display = 'none';

    if (!window.state.isAuthenticated) {
        if (window.state.currentView === 'register-view') {
            root.innerHTML = window.getRegisterTemplate();
        } else {
            root.innerHTML = window.getLoginTemplate();
        }
    } else {
        root.innerHTML = window.getAppShellTemplate();
        window.renderView(window.state.currentView);
    }
};

window.getAppShellTemplate = () => {
    const role = window.state.currentUser.role;
    const isSuper = role === 'SUPER_ADMIN';
    const isAdmin = role === 'ADMIN';
    const isManager = role === 'MANAGER';
    
    return `
    <div class="app-container">
        <aside class="sidebar">
            <div class="logo-container">
                <div class="logo-icon">A</div>
                <div class="logo-text"><h1 style="font-size: 1.2rem; font-weight:800; letter-spacing:1px;">AASTMT</h1><p style="font-size: 0.65rem; color: rgba(255,255,255,0.4); text-transform:uppercase; letter-spacing:1px;">Smart Reservation ${isSuper ? 'PRO' : ''}</p></div>
            </div>
            <nav class="nav-links">
                ${isSuper || isAdmin || isManager ? `
                    <li class="nav-item ${window.state.currentView === 'admin-dashboard' ? 'active' : ''}" onclick="window.appAPI.renderView('admin-dashboard')"><span>📊</span> ${isSuper ? 'High Command' : 'Control Center'}</li>
                    ${isAdmin || isSuper ? `<li class="nav-item ${window.state.currentView === 'command-cell' ? 'active' : ''}" onclick="window.appAPI.renderView('command-cell')"><span>🛡️</span> Command Cell</li>` : ''}
                    <li class="nav-item ${window.state.currentView === 'calendar-view' ? 'active' : ''}" onclick="window.appAPI.renderView('calendar-view')"><span>📅</span> Monthly View</li>
                    <li class="nav-item ${window.state.currentView === 'search-view' ? 'active' : ''}" onclick="window.appAPI.renderView('search-view')"><span>🔍</span> Hall Search</li>
                    ${isAdmin || isSuper ? `<li class="nav-item ${window.state.currentView === 'settings-view' ? 'active' : ''}" onclick="window.appAPI.renderView('settings-view')"><span>⚙️</span> System Settings</li>` : ''}
                ` : `
                    <li class="nav-item ${window.state.currentView === 'employee-dashboard' ? 'active' : ''}" onclick="window.appAPI.renderView('employee-dashboard')"><span>🏠</span> Home Dashboard</li>
                    <li class="nav-item ${window.state.currentView === 'booking-form' ? 'active' : ''}" onclick="window.appAPI.renderView('booking-form')"><span>➕</span> New Request</li>
                    <li class="nav-item ${window.state.currentView === 'search-view' ? 'active' : ''}" onclick="window.appAPI.renderView('search-view')"><span>🔍</span> Discovery</li>
                `}
            </nav>
            
            <div class="toggle-container" style="margin-top: auto; padding-top: 1.5rem; border-top: 1px solid rgba(255,255,255,0.05);">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1rem;">
                    <span style="font-size: 0.75rem; color: rgba(255,255,255,0.5);">RAMADAN MODE ${window.state.isRamadan ? 'ON' : 'OFF'}</span>
                    <label class="switch">
                        <input type="checkbox" id="ramadan-toggle" ${window.state.isRamadan ? 'checked' : ''} onchange="window.appAPI.toggleRamadan(this.checked)">
                        <span class="slider"></span>
                    </label>
                </div>
                <button onclick="window.appAPI.handleLogout()" style="width:100%; padding: 10px; border-radius: 8px; background: rgba(255,255,255,0.05); border: none; color: white; cursor: pointer; font-size: 0.8rem; font-weight: 600;">Sign Out</button>
            </div>
        </aside>
        
        <main class="main-content">
            <header class="header">
                <div class="breadcrumb">PLATFORM / ${window.state.currentView.replace('-view', '').replace('-', ' ').toUpperCase()}</div>
                <div class="user-profile">
                    <div style="text-align: right;">
                        <p style="font-size: 0.85rem; font-weight: 700; color: var(--navy-deep);">${window.state.currentUser.name}</p>
                        <p style="font-size: 0.65rem; color: var(--gold-primary); font-weight: 800; text-transform: uppercase;">${window.state.currentUser.role}</p>
                    </div>
                    <div class="user-avatar"></div>
                </div>
            </header>
            <div id="content-area"></div>
        </main>
    </div>
    `;
};

window.renderView = (viewName) => {
    window.state.currentView = viewName;
    
    if (!window.state.isAuthenticated || viewName === 'login-view' || viewName === 'register-view') {
        window.renderApp();
        return;
    }

    const contentArea = document.getElementById('content-area');
    if (!contentArea) return;

    switch(viewName) {
        case 'admin-dashboard':
            contentArea.innerHTML = window.getAdminDashboardTemplate();
            break;
        case 'command-cell':
            contentArea.innerHTML = window.getCommandCellTemplate();
            break;
        case 'calendar-view':
            contentArea.innerHTML = window.getMonthlyCalendarTemplate();
            break;
        case 'search-view':
            contentArea.innerHTML = window.getSearchTemplate();
            break;
        case 'settings-view':
            contentArea.innerHTML = window.getSettingsTemplate();
            break;
        case 'employee-dashboard':
            contentArea.innerHTML = window.getEmployeeDashboardTemplate();
            break;
        case 'booking-form':
            contentArea.innerHTML = window.getBookingFormTemplate();
            break;
        default:
            contentArea.innerHTML = '<h3>Page Not Found</h3>';
    }
    
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    const navItems = [...document.querySelectorAll('.nav-item')];
    const activeNav = navItems.find(el => {
        const onclick = el.getAttribute('onclick');
        return onclick && onclick.includes(`'${viewName}'`);
    });
    if (activeNav) activeNav.classList.add('active');
};
