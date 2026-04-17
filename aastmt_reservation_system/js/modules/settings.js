window.getSettingsTemplate = () => `
    <div class="animate-fade">
        <div style="background: white; padding: 2rem; border-radius: 20px; box-shadow: var(--shadow-elite); margin-bottom: 2rem;">
            <h3>User Access Overrides</h3>
            <div class="inbox-list">
                ${window.state.users.filter(u => u.role === 'EMPLOYEE' || u.role === 'SECRETARY').map(u => `
                    <div style="display:flex; justify-content:space-between; align-items:center; padding: 1rem; border-bottom: 1px solid #eee;">
                        <div><strong>${u.name}</strong><br><small>${u.id} | ${u.department}</small></div>
                        <div style="display:flex; align-items:center; gap: 10px;">
                            <label class="switch">
                                <input type="checkbox" ${window.state.overrides[u.id] ? 'checked' : ''} onchange="window.appAPI.toggleOverride('${u.id}', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    </div>
`;

window.toggleOverride = (userId, checked) => {
    window.state.overrides[userId] = checked;
    window.notify(`Visibility ${checked ? 'Granted' : 'Revoked'} for User ${userId}`);
};
