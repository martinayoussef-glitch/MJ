const state = {
    isAuthenticated: false,
    currentUser: null,
    isRamadan: false,
    currentView: 'dashboard',
    pendingUsers: [
        { id: 'EMP001', name: 'Dr. Tarek Ibrahim', role: 'EMPLOYEE', date: '2024-03-22', department: 'Computer Engineering' },
        { id: 'SEC002', name: 'Mona Zayed', role: 'SECRETARY', date: '2024-03-23', department: 'Administration' },
        { id: 'EMP003', name: 'Prof. Sayed Ali', role: 'EMPLOYEE', date: '2024-03-23', department: 'Logistics' }
    ],
    activeUsers: [
        { id: 'DEAN01', name: 'Dean Akram', role: 'DEAN' }
    ],
    halls: [
        { id: 'H101', name: 'Hall 101 (Main)', type: 'Lecture', capacity: 100, status: 'available' },
        { id: 'H102', name: 'Hall 102 (Gold)', type: 'Lecture', capacity: 80, status: 'occupied' },
        { id: 'MP001', name: 'Multi-Purpose A', type: 'Multi', capacity: 200, status: 'available' },
        { id: 'MP002', name: 'Multi-Purpose B', type: 'Multi', capacity: 150, status: 'available' },
        { id: 'L301', name: 'AI Research Lab', type: 'Lab', capacity: 40, status: 'available' }
    ],
    reservations: [
        { id: 1, hallId: 'H102', userId: 'EMP005', slot: 1, date: '2024-04-17', status: 'approved' }
    ]
};

// Utils
const notify = (msg, type = 'success') => {
    const toast = document.createElement('div');
    toast.style.cssText = `position: fixed; bottom: 20px; right: 20px; padding: 1rem 2rem; border-radius: 12px; background: ${type === 'success' ? '#10B981' : '#EF4444'}; color: white; box-shadow: 0 10px 30px rgba(0,0,0,0.2); z-index: 2000; animation: slideUp 0.3s ease;`;
    toast.innerText = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
};

const getLectureSlots = (isRamadan) => {
    return isRamadan ? [
        { id: 1, start: "09:30", end: "11:15", label: "Slot 1" },
        { id: 2, start: "11:20", end: "13:05", label: "Slot 2" },
        { id: 3, start: "13:10", end: "14:55", label: "Slot 3" }
    ] : [
        { id: 1, start: "08:30", end: "10:15", label: "Lecture 1" },
        { id: 2, start: "10:35", end: "12:20", label: "Lecture 2" },
        { id: 3, start: "12:40", end: "14:25", label: "Lecture 3" },
        { id: 4, start: "14:45", end: "16:30", label: "Lecture 4" }
    ];
};

// Templates
const templates = {
    login: () => `
        <div class="login-screen">
            <div class="login-card animate-slide-up">
                <div class="logo-icon" style="margin: 0 auto 1.5rem; width: 60px; height: 60px; font-size: 1.5rem;">A</div>
                <h2>AASTMT Smart Gate</h2>
                <p>Smart Reservation System</p>
                <div class="form-group">
                    <label>Staff ID</label>
                    <input type="text" id="login-id" class="form-control" value="DEAN01">
                </div>
                <div class="form-group">
                    <label>Passcode</label>
                    <input type="password" id="login-pass" class="form-control" value="••••••">
                </div>
                <button onclick="handleLogin()" class="btn-primary" style="width: 100%; margin-top: 1rem; padding: 1rem;">Authorize</button>
                <div style="margin-top: 1.5rem; font-size: 0.8rem; color: rgba(255,255,255,0.5);">
                    <a href="#" onclick="showRegister()" style="color: var(--gold-primary); text-decoration: none;">Request Account Approval</a>
                </div>
            </div>
        </div>
    `,
    register: () => `
        <div class="login-screen">
            <div class="login-card animate-slide-up">
                <h2>Registration Request</h2>
                <p>Your account must be approved by Dean Akram</p>
                <div class="form-group"><label>Name</label><input type="text" id="reg-name" class="form-control"></div>
                <div class="form-group"><label>Role</label><select id="reg-role" class="form-control"><option value="EMPLOYEE">Employee</option><option value="SECRETARY">Secretary</option></select></div>
                <div class="form-group"><label>Dept</label><input type="text" id="reg-dept" class="form-control"></div>
                <button onclick="handleRegister()" class="btn-primary" style="width: 100%; margin-top: 1rem; padding: 1rem;">Submit Request</button>
                <button onclick="renderApp()" style="margin-top: 1rem; background:none; border:none; color:white; cursor:pointer;">Back</button>
            </div>
        </div>
    `,
    appShell: () => `
        <div class="app-container">
            <aside class="sidebar">
                <div class="logo-container"><div class="logo-icon">A</div><div class="logo-text"><h1>AASTMT</h1><p>Smart Reservation</p></div></div>
                <nav class="nav-links">
                    <li class="nav-item active" onclick="renderView('dashboard')">Dashboard</li>
                    <li class="nav-item" onclick="renderView('bookings')">Bookings</li>
                    <li class="nav-item" onclick="renderView('calendar')">16-Week Calendar</li>
                    <li class="nav-item" id="admin-nav" onclick="renderView('admin')" style="display: ${state.currentUser.role === 'DEAN' ? 'flex' : 'none'}">Dean's Command</li>
                </nav>
                <div class="toggle-container">
                    <span style="font-size: 0.8rem;">Ramadan Mode</span>
                    <label class="switch"><input type="checkbox" id="ramadan-toggle" ${state.isRamadan ? 'checked' : ''}><span class="slider"></span></label>
                </div>
            </aside>
            <main class="main-content">
                <header class="header">
                    <div><h2 id="view-title">Dashboard</h2><p id="view-subtitle" style="color: var(--slate-700); font-size: 0.9rem;">Welcome back, ${state.currentUser.name}</p></div>
                    <div class="user-profile"><span style="font-size: 0.8rem; font-weight: 600; color: var(--gold-primary);">${state.currentUser.role}</span><div class="user-avatar"></div></div>
                </header>
                <div id="content-area"></div>
            </main>
        </div>
    `,
    dashboard: () => `
        <div class="dashboard-grid animate-slide-up">
            <div class="stat-card"><h3>Active Bookings</h3><div class="value">${state.reservations.length}</div></div>
            <div class="stat-card"><h3>Halls Status</h3><div class="value">94%</div><p style="font-size:0.7rem;">Occupancy High</p></div>
            <div class="stat-card"><h3>Pending Users</h3><div class="value">${state.pendingUsers.length}</div></div>
        </div>
        <div style="margin-top: 2.5rem;" class="animate-slide-up">
            <h3>Hall Live Map</h3>
            <div class="hall-grid">
                ${state.halls.map(h => `<div class="hall-card ${h.status}"><strong>${h.name}</strong><p style="font-size:0.7rem;">${h.type} | Cap: ${h.capacity}</p></div>`).join('')}
            </div>
        </div>
    `,
    bookings: () => `
        <div class="animate-slide-up" style="max-width: 600px;">
            <div style="background: white; padding: 2rem; border-radius: 20px; box-shadow: var(--shadow-elite);">
                <h3>New Reservation</h3>
                <div class="form-group"><label style="color:var(--navy-primary)">Hall</label><select id="book-hall" class="form-control" style="color:black;border:1px solid #ddd">${state.halls.map(h => `<option value="${h.id}">${h.name}</option>`).join('')}</select></div>
                <div class="form-group"><label style="color:var(--navy-primary)">Date</label><input type="date" id="book-date" class="form-control" style="color:black;border:1px solid #ddd"></div>
                <div class="form-group"><label style="color:var(--navy-primary)">Slot</label><select id="book-slot" class="form-control" style="color:black;border:1px solid #ddd">${getLectureSlots(state.isRamadan).map(s => `<option value="${s.id}">${s.label} (${s.start})</option>`).join('')}</select></div>
                <button onclick="handleBooking()" class="btn-primary" style="width: 100%;">Confirm Booking</button>
            </div>
        </div>
    `,
    calendar: () => `
        <div class="animate-slide-up" style="background: white; padding: 2rem; border-radius: 20px; box-shadow: var(--shadow-elite);">
            <h3>AASTMT Academic Timeline</h3>
            <div style="display: grid; grid-template-columns: repeat(16, 1fr); gap: 10px; margin-top: 2rem;">
                ${Array.from({length: 16}).map((_, i) => `<div style="padding: 15px 5px; background: ${(i+1)==7||(i+1)==12 ? '#FEF3C7' : ((i+1)==16 ? '#FEE2E2' : '#F1F5F9')}; border-radius: 8px; text-align: center; font-size: 0.7rem; font-weight: bold;">W${i+1}</div>`).join('')}
            </div>
        </div>
    `,
    admin: () => `
        <div class="animate-slide-up">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h3>Dean Akram's Panel</h3>
                <button onclick="generateMorningReport()" class="btn-primary">Generate Morning Report</button>
            </div>
            <div style="background: white; border-radius: 20px; box-shadow: var(--shadow-elite); overflow: hidden;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead style="background: #f8f9fa;"><tr><th style="padding: 1rem; text-align: left;">Staff</th><th style="padding: 1rem; text-align: left;">Dept</th><th style="padding: 1rem; text-align: right;">Action</th></tr></thead>
                    <tbody>
                        ${state.pendingUsers.map(u => `<tr style="border-top: 1px solid #eee"><td style="padding: 1rem;">${u.name}<br><small>${u.role}</small></td><td style="padding: 1rem;">${u.department}</td><td style="padding: 1rem; text-align: right;"><button onclick="approveUser('${u.id}')" class="btn-primary" style="padding: 5px 15px; font-size: 0.7rem;">Approve</button></td></tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `
};

// Functions
const handleLogin = () => {
    const id = document.getElementById('login-id').value;
    if (id === 'DEAN01') state.currentUser = { id: 'DEAN01', name: 'Dean Akram', role: 'DEAN' };
    else state.currentUser = { id: 'ST001', name: 'Staff Member', role: 'EMPLOYEE' };
    state.isAuthenticated = true;
    renderApp();
    notify(`System Access Granted: ${state.currentUser.name}`);
};

const handleBooking = () => {
    notify('Reservation Successful! Conflict check passed.');
    renderView('dashboard');
};

const approveUser = (id) => {
    state.pendingUsers = state.pendingUsers.filter(u => u.id !== id);
    notify('Staff account activated');
    renderView('admin');
};

const renderView = (viewName) => {
    state.currentView = viewName;
    document.getElementById('content-area').innerHTML = templates[viewName]();
    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('active');
        if (el.innerText.toLowerCase().includes(viewName.slice(0, 3))) el.classList.add('active');
    });
};

const renderApp = () => {
    const root = document.getElementById('app-root');
    if (!state.isAuthenticated) {
        root.innerHTML = templates.login();
    } else {
        root.innerHTML = templates.appShell();
        renderView('dashboard');
        document.getElementById('ramadan-toggle').addEventListener('change', (e) => {
            state.isRamadan = e.target.checked;
            document.body.style.filter = state.isRamadan ? "sepia(0.1) contrast(1.1)" : "none";
            notify(state.isRamadan ? 'Ramadan Schedule Shifted' : 'Standard Schedule Restored');
            if (state.currentView === 'bookings') renderView('bookings');
        });
    }
};

window.handleLogin = handleLogin;
window.handleBooking = handleBooking;
window.approveUser = approveUser;
window.showRegister = () => { document.getElementById('app-root').innerHTML = templates.register(); };
window.renderApp = renderApp;
window.renderView = renderView;
window.generateMorningReport = () => notify('Logistics PDF generated for tomorrow 8:00 AM');

document.addEventListener('DOMContentLoaded', renderApp);
