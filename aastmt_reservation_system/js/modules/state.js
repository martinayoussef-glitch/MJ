window.state = {
    isAuthenticated: false,
    currentUser: null,
    isRamadan: false,
    currentView: 'dashboard',
    
    users: [
        { id: '0000', password: 'password', name: 'Dr. Faisal', role: 'SUPER_ADMIN', department: 'President Office' },
        { id: '1111', password: 'password', name: 'Dr. Akram (Dean)', role: 'ADMIN', department: 'Administration' },
        { id: '2222', password: 'password', name: 'Eng. Ahmed (Manager)', role: 'MANAGER', department: 'Branch Management' },
        { id: 'staff1', password: 'password', name: 'Dr. Sameh (Professor)', role: 'EMPLOYEE', department: 'Engineering' },
        { id: 'staff2', password: 'password', name: 'Eng. Sarah (TA)', role: 'EMPLOYEE', department: 'Computing' },
        { id: '4444', password: 'password', name: 'Mona (Secretary)', role: 'SECRETARY', department: 'Student Affairs' }
    ],
    
    halls: [
        { id: 'H101', name: 'Hall 101', type: 'Lecture', capacity: 100 },
        { id: 'H102', name: 'Hall 102', type: 'Lecture', capacity: 80 },
        { id: 'L301', name: 'AI Research Lab', type: 'Lecture', capacity: 40 },
        { id: 'MP001', name: 'Multi-Purpose A', type: 'Multi', capacity: 200 },
        { id: 'MP002', name: 'Multi-Purpose B', type: 'Multi', capacity: 150 }
    ],
    
    bookings: [
        { id: 1, hallId: 'H101', userId: '1111', type: 'Fixed', date: '2024-04-18', slot: 1, status: 'Approved' },
        { id: 2, hallId: 'MP001', userId: 'staff1', type: 'Multi', date: '2024-04-20', slot: 2, status: 'Pending', purpose: 'IEEE Seminar', tech: { mics: 2, laptop: true, video: false } }
    ],

    overrides: {
        'staff1': false 
    }
};

window.getLectureSlots = () => {
    return window.state.isRamadan ? [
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

window.getUserById = (id) => window.state.users.find(u => u.id === id);
window.getHallById = (id) => window.state.halls.find(h => h.id === id);

window.addBooking = (bookingObj) => {
    bookingObj.id = Date.now();
    window.state.bookings.push(bookingObj);
};

window.updateBookingStatus = (id, newStatus, rejectReason = '', altSlot = null) => {
    const booking = window.state.bookings.find(b => b.id === id);
    if (booking) {
        booking.status = newStatus;
        if (rejectReason) booking.rejectReason = rejectReason;
        if (altSlot) booking.altSlot = altSlot;
    }
};
