window.getManagerDashboardTemplate = () => `
    <div class="dashboard-header animate-slide-up">
        <h3>Branch Manager Overview</h3>
    </div>
    
    <div class="inbox-container animate-slide-up" style="margin-top: 2rem;">
        <h4 style="margin-bottom: 1rem; color: var(--navy-primary);">Multi-Purpose Hall Final Approvals</h4>
        <div class="inbox-list">
            ${window.state.bookings.filter(b => b.status === 'Approved' && b.type === 'Multi').map(b => `
                <div class="inbox-item" style="background: white; padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem; border-left: 4px solid var(--gold-primary); box-shadow: var(--shadow-elite);">
                    <div style="display:flex; justify-content:space-between; margin-bottom: 1rem;">
                        <div>
                            <strong>Multi-Purpose Hall Request</strong> - User ID: ${b.userId}<br>
                            <small>Date: ${b.date} | Slot: ${b.slot} | Hall: ${b.hallId}</small>
                        </div>
                        <span class="badge approved">Approved by Admin</span>
                    </div>
                    <div style="font-size:0.85rem; color:#666; margin-bottom:1rem;">
                        <strong>Purpose:</strong> ${b.purpose}<br>
                        <strong>Tech:</strong> Mics: ${b.tech.mics}, Laptop: ${b.tech.laptop ? 'Yes':'No'}, Video: ${b.tech.video ? 'Yes':'No'}
                    </div>
                    <div class="actions" style="display:flex; gap:0.5rem;">
                        <button onclick="window.appAPI.managerFinalApprove(${b.id})" class="btn-primary" style="padding: 0.5rem 1rem; font-size:0.8rem;">Final Approve</button>
                    </div>
                </div>
            `).join('') || '<p>No pending final approvals.</p>'}
        </div>
    </div>
`;

window.managerFinalApprove = (id) => {
    window.notify('Final Approval Granted. Logistics notified.', 'success');
    window.renderView('admin-dashboard');
};
