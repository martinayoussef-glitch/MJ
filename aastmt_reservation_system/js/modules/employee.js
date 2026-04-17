window.getEmployeeDashboardTemplate = () => {
    return `
    <div class="animate-fade">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 3rem;">
            <div>
                <h1 style="font-size: 2.5rem; font-weight: 800; color: var(--navy-deep);">Welcome back, Prof. Al-Fayed</h1>
                <p style="color: var(--text-muted);">Institutional resource allocation for the upcoming session.</p>
            </div>
            <button onclick="window.appAPI.renderView('booking-form')" class="btn-primary" style="padding: 12px 28px; background: var(--navy-deep);">New Request</button>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 320px; gap: 2.5rem;">
            <div>
                <h3 style="font-weight: 800; margin-bottom: 1.5rem;">Active Trackers</h3>
                <div style="display:flex; flex-direction:column; gap: 1rem;">
                    <div class="card" style="padding: 1.2rem; display:grid; grid-template-columns: 50px 1fr auto; align-items:center; gap: 1.5rem; border-left: 6px solid #10B981;">
                        <div style="width:40px; height:40px; background: #DCFCE7; border-radius: 10px; display:flex; align-items:center; justify-content:center; color: #15803D; font-weight:800;">H</div>
                        <div>
                            <strong style="font-size: 1.1rem;">Main Lecture Hall H-12</strong><br>
                            <span style="color: var(--text-muted); font-size: 0.85rem;">Computer Architecture | Oct 18, 2024</span>
                        </div>
                        <span class="badge badge-green">UPCOMING</span>
                    </div>
                    
                    <div class="card" style="padding: 1.2rem; display:grid; grid-template-columns: 50px 1fr auto; align-items:center; gap: 1.5rem; border-left: 6px solid #3B82F6;">
                        <div style="width:40px; height:40px; background: #DBEAFE; border-radius: 10px; display:flex; align-items:center; justify-content:center; color: #1E40AF; font-weight:800;">L</div>
                        <div>
                            <strong style="font-size: 1.1rem;">Computer Lab Lab-05</strong><br>
                            <span style="color: var(--text-muted); font-size: 0.85rem;">System Design Workshop | Oct 20, 2024</span>
                        </div>
                        <span class="badge badge-blue">SUBMITTED</span>
                    </div>

                    <div class="card" style="padding: 1.2rem; display:grid; grid-template-columns: 50px 1fr auto; align-items:center; gap: 1.5rem; border-left: 6px solid #64748B;">
                        <div style="width:40px; height:40px; background: #F1F5F9; border-radius: 10px; display:flex; align-items:center; justify-content:center; color: #1E293B; font-weight:800;">E</div>
                        <div>
                            <strong style="font-size: 1.1rem;">Executive Boardroom</strong><br>
                            <span style="color: var(--text-muted); font-size: 0.85rem;">Department Strategy Meeting | Oct 22, 2024</span>
                        </div>
                        <span class="badge" style="background: #F1F5F9; color: #1E293B;">IN REVIEW</span>
                    </div>
                </div>
            </div>

            <div>
                <div class="card" style="padding: 1.5rem;">
                    <div style="width:40px; height:40px; background: var(--bg-main); border-radius: 10px; display:flex; align-items:center; justify-content:center; margin-bottom: 1.5rem;">🔍</div>
                    <h4 style="font-weight: 800; margin-bottom: 0.5rem;">Find Room</h4>
                    <p style="color: var(--text-muted); font-size: 0.8rem; margin-bottom: 1.5rem;">Set up your exams and events across the platform upcoming semester.</p>
                    
                    <div class="form-group">
                        <input type="text" class="form-control" placeholder="Search Hall Code..." style="font-size: 0.85rem;">
                    </div>
                    <div class="form-group">
                        <select class="form-control" style="font-size: 0.85rem;">
                            <option>Capacity: 50+</option>
                            <option>Capacity: 100+</option>
                        </select>
                    </div>
                    <button onclick="window.appAPI.renderView('search-view')" class="btn-primary" style="background: var(--navy-deep); font-size: 0.85rem;">Check Available Spaces</button>
                </div>

                <div class="card" style="padding: 0; overflow: hidden;">
                    <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400" style="width:100%; height:120px; object-fit:cover;">
                    <div style="padding: 1.2rem;">
                        <h4 style="font-weight: 800; font-size: 0.9rem;">Library Resource Protocol</h4>
                        <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 5px;">View rules for booking library workspaces.</p>
                    </div>
                </div>
            </div>
        </div>

        <div style="display:flex; gap: 3rem; margin-top: 3rem; background: var(--navy-deep); padding: 2.5rem; border-radius: 24px; color: white;">
            <div>
                <h4 style="font-size: 2rem; font-weight: 800;">124.5</h4>
                <p style="font-size: 0.8rem; color: rgba(255,255,255,0.4);">TOTAL HOURS SECURED</p>
            </div>
            <div style="height: 50px; width: 1px; background: rgba(255,255,255,0.1);"></div>
            <div>
                <h4 style="font-size: 2rem; font-weight: 800;">1,402</h4>
                <p style="font-size: 0.8rem; color: rgba(255,255,255,0.4);">STUDENTS REACHED</p>
            </div>
        </div>
    </div>
    `;
};

window.getBookingFormTemplate = () => {
    const isSecretary = window.state.currentUser.role === 'SECRETARY';
    
    return `
        <div class="animate-fade" style="max-width: 800px;">
            <div class="card" style="padding: 3rem;">
                <h1 style="font-size: 2.2rem; font-weight: 800; color: var(--navy-deep); margin-bottom: 0.5rem;">New Reservation</h1>
                <p style="color: var(--text-muted); margin-bottom: 3rem;">Submit your request to the Smart Reservation Engine.</p>
                
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                    <div>
                        <div class="form-group">
                            <label>Request Classification</label>
                            <select id="req-type" class="form-control" onchange="window.appAPI.toggleFormFields()">
                                ${!isSecretary ? `<option value="Lecture">Exceptional Lecture</option>` : ''}
                                <option value="Multi">Multi-Purpose / Event</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Designated Hall</label>
                            <select id="req-hall" class="form-control">
                                ${window.state.halls.map(h => `<option value="${h.id}">${h.name} (${h.type})</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Deployment Date</label>
                            <input type="date" id="req-date" class="form-control">
                            <small id="date-warning" style="color: #EF4444; display: none; font-weight: 600; font-size: 0.7rem; margin-top: 5px;"></small>
                        </div>
                    </div>
                    <div>
                        <div class="form-group">
                            <label>Temporal Slot</label>
                            <select id="req-slot" class="form-control">
                                ${window.getLectureSlots().map(s => `<option value="${s.id}">${s.label} (${s.start} - ${s.end})</option>`).join('')}
                            </select>
                        </div>
                        <div id="multi-form-fields" style="${isSecretary ? 'display:block' : 'display:none'};">
                            <div class="form-group">
                                <label>Operational Purpose</label>
                                <input type="text" id="req-purpose" class="form-control" placeholder="e.g. IEEE Seminar">
                            </div>
                            <h4 style="font-size: 0.9rem; font-weight: 800; margin-bottom: 1rem; color: var(--gold-primary);">Technical Stack</h4>
                            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1rem; color: var(--text-main); font-size: 0.85rem; font-weight: 600;">
                                <label style="display:flex; align-items:center; gap:8px;"><input type="checkbox" id="req-tech-mics"> Mobile Mics</label>
                                <label style="display:flex; align-items:center; gap:8px;"><input type="checkbox" id="req-tech-laptop"> Institutional Laptop</label>
                                <label style="display:flex; align-items:center; gap:8px;"><input type="checkbox" id="req-tech-video"> Video Conference</label>
                            </div>
                        </div>
                    </div>
                </div>

                <button onclick="window.appAPI.submitBooking()" class="btn-primary" style="margin-top: 3rem; width: auto; min-width: 250px;">Initiate Protocol</button>
            </div>
        </div>
    `;
};

window.toggleFormFields = () => {
    const type = document.getElementById('req-type').value;
    const multiFields = document.getElementById('multi-form-fields');
    if (multiFields) {
        multiFields.style.display = type === 'Multi' ? 'block' : 'none';
    }
};

window.submitBooking = () => {
    const type = document.getElementById('req-type') ? document.getElementById('req-type').value : 'Multi'; 
    const hallId = document.getElementById('req-hall').value;
    const dateStr = document.getElementById('req-date').value;
    const slot = document.getElementById('req-slot').value;
    
    if (!dateStr) {
        window.notify('Please select a date', 'error');
        return;
    }
    
    const selectedDate = new Date(dateStr);
    const today = new Date();
    const diffHours = (selectedDate - today) / (1000 * 60 * 60);
    
    const isSecretary = window.state.currentUser.role === 'SECRETARY';
    
    if (isSecretary && diffHours < 48) {
        document.getElementById('date-warning').innerText = 'Secretaries must book 48 hours in advance.';
        document.getElementById('date-warning').style.display = 'block';
        return;
    }
    if (!isSecretary && diffHours < 24) {
        document.getElementById('date-warning').innerText = 'Employees must book 24 hours in advance.';
        document.getElementById('date-warning').style.display = 'block';
        return;
    }

    const bookingObj = {
        userId: window.state.currentUser.id,
        hallId,
        date: dateStr,
        slot: parseInt(slot),
        type,
        status: 'Pending'
    };

    if (type === 'Multi') {
        bookingObj.purpose = document.getElementById('req-purpose').value;
        bookingObj.tech = {
            mics: document.getElementById('req-tech-mics').checked ? document.getElementById('req-tech-mics-count').value : 0,
            laptop: document.getElementById('req-tech-laptop').checked,
            video: document.getElementById('req-tech-video').checked
        };
    }

    window.addBooking(bookingObj);
    window.notify('Request submitted successfully! Waiting for Admin Approval.');
    window.renderView('employee-dashboard');
};
