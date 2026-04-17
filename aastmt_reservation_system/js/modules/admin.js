window.getAdminDashboardTemplate = () => {
    const isSuper = window.state.currentUser.role === 'SUPER_ADMIN';
    const isDean = window.state.currentUser.role === 'ADMIN';

    return `
    <div class="animate-fade">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem;">
            <div>
                <h1 style="font-size: 2.2rem; font-weight: 800; color: var(--navy-deep);">${isSuper ? 'High Command Center' : 'Admin Control Center'}</h1>
                <p style="color: var(--text-muted);">${isSuper ? 'Final Institutional Authority' : 'Resource management & surveillance'}</p>
            </div>
            <div style="display:flex; gap: 1rem;">
                <button onclick="window.appAPI.generateMorningReport()" class="btn-primary" style="padding: 12px 24px; font-size: 0.9rem;">Generate Morning Report</button>
            </div>
        </div>

        <div class="card">
            <h3 style="font-weight: 800; margin-bottom: 1.5rem;">${isSuper ? 'Final Approval Queue' : 'Request Management'}</h3>
            <div class="inbox-list">
                ${window.state.bookings.filter(b => {
                    if (isSuper) return b.status === 'Forwarded';
                    if (isDean) return b.status === 'Pending';
                    return false;
                }).map(b => `
                    <div style="display:flex; justify-content:space-between; align-items:center; padding: 1.5rem; border-bottom: 1px solid #F1F5F9;">
                        <div>
                            <strong style="font-size: 1.1rem;">${b.type} Hall Request - ${b.hallId}</strong><br>
                            <span style="color: var(--text-muted); font-size: 0.85rem;">Date: ${b.date} | Slot: ${b.slot}</span>
                        </div>
                        <div style="display:flex; gap: 10px;">
                            ${isDean ? `
                                <button onclick="window.appAPI.forwardToFaisal(${b.id})" class="btn-primary" style="padding: 8px 20px; font-size: 0.8rem; background: var(--gold-primary); color: var(--navy-deep);">Forward to Dr. Faisal</button>
                                <button onclick="window.appAPI.adminApprove(${b.id})" class="btn-primary" style="padding: 8px 20px; font-size: 0.8rem; background: var(--navy-deep);">Approve Locally</button>
                            ` : `
                                <button onclick="window.appAPI.adminApprove(${b.id})" class="btn-primary" style="padding: 8px 20px; font-size: 0.8rem; background: #10B981;">Final Approve</button>
                                <button onclick="window.appAPI.adminReject(${b.id})" class="btn-primary" style="padding: 8px 20px; font-size: 0.8rem; background: #EF4444;">Reject</button>
                            `}
                        </div>
                    </div>
                `).join('') || '<p style="color: var(--text-muted); padding: 1rem;">No requests requiring attention.</p>'}
            </div>
        </div>
        
        <div class="card" style="margin-top: 2rem;">
            <h3 style="font-weight: 800; margin-bottom: 1.5rem;">Weekly Schedule Preview</h3>
            <table class="weekly-grid">
                <thead><tr><th>SLOT</th><th>SUN</th><th>MON</th><th>TUE</th><th>WED</th><th>THU</th></tr></thead>
                <tbody>
                    ${window.getLectureSlots().map(slot => `
                        <tr>
                            <td style="font-weight:700; font-size: 0.7rem; text-align:center;">${slot.label}</td>
                            ${[1,2,3,4,5].map(d => `<td style="background: white;"></td>`).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    </div>
    `;
};

window.forwardToFaisal = (id) => {
    window.updateBookingStatus(id, 'Forwarded');
    window.notify('Request forwarded to Dr. Faisal for final decision', 'success');
    window.renderView('admin-dashboard');
};

window.adminApprove = (id) => {
    window.updateBookingStatus(id, 'Approved');
    window.notify('Request Approved successfully');
    window.renderView('admin-dashboard');
};

window.adminReject = (id) => {
    window.updateBookingStatus(id, 'Rejected');
    window.notify('Request Rejected');
    window.renderView('admin-dashboard');
};

window.generateMorningReport = () => {
    window.notify('Daily Morning Report Generated', 'success');
};
