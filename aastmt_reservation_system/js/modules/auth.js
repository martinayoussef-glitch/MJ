window.handleLogin = (e) => {
    e.preventDefault();
    const idInput = document.getElementById('login-id').value.trim();
    const passInput = document.getElementById('login-pass').value.trim();

    const user = window.state.users.find(u => u.id === idInput && u.password === passInput);
    
    if (user) {
        window.state.currentUser = user;
        window.state.isAuthenticated = true;
        window.notify(`Welcome ${user.name} (${user.role})`);
        
        if (user.role === 'SUPER_ADMIN' || user.role === 'ADMIN' || user.role === 'MANAGER') {
            window.state.currentView = 'admin-dashboard';
        } else {
            window.state.currentView = 'employee-dashboard';
        }
        
        window.renderApp();
    } else {
        window.notify('Invalid Identifier or Password', 'error');
    }
};

window.handleLogout = () => {
    window.state.isAuthenticated = false;
    window.state.currentUser = null;
    window.state.currentView = 'dashboard';
    window.notify('Logged out successfully');
    window.renderApp();
};

window.getLoginTemplate = () => `
    <div class="login-screen animate-fade">
        <div class="login-left">
            <div class="logo-container" style="margin-bottom: 2rem;">
                <div class="logo-icon">A</div>
                <h2 style="font-size: 1.5rem; letter-spacing: 1px;">AASTMT Smart Hall</h2>
            </div>
            <h1 style="font-size: 3rem; font-weight: 800; line-height: 1.1; margin-bottom: 1.5rem;">Academic Staff<br>Access Portal</h1>
            <p style="color: rgba(255,255,255,0.6); font-size: 1.1rem; max-width: 400px;">Exclusive gateway for Doctors, TAs, and Institutional Staff to manage reservation resources.</p>
            <div style="margin-top: auto; display:flex; gap: 2rem;">
                <div>
                    <h4 style="font-size: 1.5rem; font-weight: 800;">Staff Mode</h4>
                    <p style="font-size: 0.8rem; color: rgba(255,255,255,0.4);">SECURE AUTHENTICATION</p>
                </div>
            </div>
        </div>
        <div class="login-right">
            <div class="login-form-card">
                <div style="display:flex; gap: 10px; margin-bottom: 2rem;">
                    <span class="badge badge-blue">Academic Member</span>
                    <span class="badge">Vetted Access</span>
                </div>
                <h2 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem;">Staff Login</h2>
                <p style="color: var(--text-muted); margin-bottom: 2.5rem;">Please select your credentials to proceed.</p>
                
                <form onsubmit="window.appAPI.handleLogin(event)">
                    <div class="form-group">
                        <label>Faculty / College</label>
                        <select class="form-control">
                            <option>College of Engineering & Technology</option>
                            <option>College of Computing & IT</option>
                            <option>College of Management & Tech</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label>Academic Rank</label>
                        <select class="form-control">
                            <option>Professor / Doctor</option>
                            <option>Teaching Assistant (TA)</option>
                            <option>Administrative Staff</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Staff ID (Identifier)</label>
                        <input type="text" id="login-id" class="form-control" required placeholder="e.g. staff1 or 1111">
                    </div>
                    
                    <div class="form-group">
                        <label>Security Passcode</label>
                        <input type="password" id="login-pass" class="form-control" value="password" required>
                    </div>
                    
                    <button type="submit" class="btn-primary" style="margin-top: 1rem;">Authorize Staff Access</button>
                </form>
                
                <div style="margin-top: 2rem; text-align: center; font-size: 0.9rem;">
                    <span style="color: var(--text-muted);">New Staff Member?</span>
                    <a href="#" onclick="window.appAPI.renderView('register-view')" style="color: var(--gold-primary); font-weight: 700; text-decoration: none; margin-left: 5px;">Register ID</a>
                </div>
            </div>
        </div>
    </div>
`;

window.getRegisterTemplate = () => `
    <div class="login-screen animate-fade">
        <div class="login-left">
            <div class="logo-container" style="margin-bottom: 2rem;">
                <div class="logo-icon">A</div>
                <h2 style="font-size: 1.5rem; letter-spacing: 1px;">AASTMT Smart Hall</h2>
            </div>
            <h1 style="font-size: 3rem; font-weight: 800; line-height: 1.1; margin-bottom: 1.5rem;">Institutional<br>Access Control</h1>
            <p style="color: rgba(255,255,255,0.6); font-size: 1.1rem; max-width: 400px;">Your registration request will be reviewed by the administrative board.</p>
        </div>
        <div class="login-right">
            <div class="login-form-card">
                <h2 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem;">User Registration</h2>
                <p style="color: var(--text-muted); margin-bottom: 2.5rem;">Submit your institutional credentials for review.</p>
                
                <form onsubmit="event.preventDefault(); window.notify('Registration request submitted to Dean Akram', 'success'); window.renderView('login-view');">
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div class="form-group"><label>Full Name</label><input type="text" class="form-control" placeholder="e.g. Dr. Ahmed"></div>
                        <div class="form-group"><label>Staff ID</label><input type="text" class="form-control" placeholder="ST-XXXX"></div>
                    </div>
                    <div class="form-group">
                        <label>Department / Faculty</label>
                        <select class="form-control">
                            <option>College of Computing</option>
                            <option>College of Engineering</option>
                            <option>College of Management</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Role</label>
                        <div style="display:flex; gap: 2rem; color: var(--text-main); font-weight: 600;">
                            <label style="display:flex; align-items:center; gap:8px;"><input type="radio" name="role" checked> Faculty</label>
                            <label style="display:flex; align-items:center; gap:8px;"><input type="radio" name="role"> Staff</label>
                            <label style="display:flex; align-items:center; gap:8px;"><input type="radio" name="role"> Executive</label>
                        </div>
                    </div>
                    <button type="submit" class="btn-primary" style="margin-top: 1rem;">Submit Registration</button>
                </form>
                
                <div style="margin-top: 2rem; text-align: center; font-size: 0.9rem;">
                    <a href="#" onclick="window.renderView('login-view')" style="color: var(--text-muted); text-decoration: none;">Back to Login</a>
                </div>
            </div>
        </div>
    </div>
`;
