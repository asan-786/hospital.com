// =====================================================
// MEDIC HEALTHCARE APPLICATION - MAIN JAVASCRIPT
// =====================================================

// Global State Management
const AppState = {
    currentUser: null,
    currentPage: 'home',
    currentHospital: null,
    currentDoctor: null,
    isAdmin: false
};

// Initialize Data in memory (simulating database)
let hospitalsData = [];
let doctorsData = [];
let appointmentsData = [];
let usersData = [];
let timeSlots = [];

// Initialize Application
function initializeApp() {
    loadInitialData();
    setupEventListeners();
    checkAuthStatus();
    navigateToPage('home');
}

// Load Initial Data
function loadInitialData() {
    // Hospitals Data
    hospitalsData = [
        {
            id: 1,
            name: 'City General Hospital',
            location: 'Downtown Medical District',
            phone: '+463281626556',
            email: 'citygeneral@medic.com',
            emergency_contact: '+463281626557',
            specialties: ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics'],
            services: [
                { name: 'Emergency Care', status: 'Available 24/7', description: 'Round-the-clock emergency medical services' },
                { name: 'ICU', status: 'Available', description: 'Intensive Care Unit with 20 beds' },
                { name: 'Surgery', status: 'Available', description: 'Advanced surgical facilities' },
                { name: 'Radiology', status: 'Available', description: 'X-Ray, MRI, CT Scan services' }
            ],
            rating: 4.5,
            about: 'City General Hospital is a comprehensive healthcare facility providing quality medical services with state-of-the-art equipment and experienced medical professionals.'
        },
        {
            id: 2,
            name: 'Medic Heart Institute',
            location: 'North Medical Park',
            phone: '+463281626558',
            email: 'heartinstitute@medic.com',
            emergency_contact: '+463281626559',
            specialties: ['Cardiology', 'Cardiac Surgery', 'Vascular Medicine'],
            services: [
                { name: 'Heart Surgery', status: 'Available', description: 'Advanced cardiac surgical procedures' },
                { name: 'Cardiac Catheterization', status: 'Available', description: 'Diagnostic and interventional procedures' },
                { name: 'Cardiac Rehabilitation', status: 'Available', description: 'Post-surgery recovery programs' },
                { name: 'Emergency Cardiac Care', status: 'Available 24/7', description: '24/7 heart emergency services' }
            ],
            rating: 4.8,
            about: 'Specialized cardiac care center with cutting-edge technology for heart-related treatments and surgeries.'
        },
        {
            id: 3,
            name: "Children's Care Hospital",
            location: 'East Health Complex',
            phone: '+463281626560',
            email: 'childcare@medic.com',
            emergency_contact: '+463281626561',
            specialties: ['Pediatrics', 'Neonatology', 'Child Psychology', 'Pediatric Surgery'],
            services: [
                { name: 'Pediatric Emergency', status: 'Available 24/7', description: 'Emergency care for children' },
                { name: 'NICU', status: 'Available', description: 'Neonatal Intensive Care Unit' },
                { name: 'Vaccination Center', status: 'Available', description: 'Complete immunization services' },
                { name: 'Child Development', status: 'Available', description: 'Growth monitoring and counseling' }
            ],
            rating: 4.7,
            about: 'Dedicated pediatric hospital providing specialized care for children from infancy through adolescence.'
        },
        {
            id: 4,
            name: 'Spine & Orthopedic Center',
            location: 'West Medical Zone',
            phone: '+463281626562',
            email: 'orthocenter@medic.com',
            emergency_contact: '+463281626563',
            specialties: ['Orthopedics', 'Spine Surgery', 'Sports Medicine', 'Physiotherapy'],
            services: [
                { name: 'Joint Replacement', status: 'Available', description: 'Hip and knee replacement surgeries' },
                { name: 'Spine Surgery', status: 'Available', description: 'Advanced spinal procedures' },
                { name: 'Sports Injury Clinic', status: 'Available', description: 'Treatment for sports-related injuries' },
                { name: 'Physiotherapy', status: 'Available', description: 'Rehabilitation and recovery services' }
            ],
            rating: 4.6,
            about: 'Leading orthopedic center specializing in spine surgery, joint replacement, and sports medicine.'
        }
    ];

    // Doctors Data
    doctorsData = [
        { id: 1, name: 'Dr. Sarah Mitchell', specialty: 'Cardiology', hospital_id: 1, qualification: 'MD, DM Cardiology', experience: 15, rating: 4.8, consultation_fee: 500 },
        { id: 2, name: 'Dr. James Rodriguez', specialty: 'Neurology', hospital_id: 1, qualification: 'MD, DM Neurology', experience: 12, rating: 4.7, consultation_fee: 600 },
        { id: 3, name: 'Dr. Emily Chen', specialty: 'Pediatrics', hospital_id: 1, qualification: 'MD, DCH', experience: 10, rating: 4.9, consultation_fee: 400 },
        { id: 4, name: 'Dr. Michael Brown', specialty: 'Orthopedics', hospital_id: 1, qualification: 'MS Orthopedics', experience: 18, rating: 4.6, consultation_fee: 550 },
        { id: 5, name: 'Dr. Robert Williams', specialty: 'Cardiac Surgery', hospital_id: 2, qualification: 'MCh Cardiac Surgery', experience: 20, rating: 4.9, consultation_fee: 800 },
        { id: 6, name: 'Dr. Lisa Anderson', specialty: 'Cardiology', hospital_id: 2, qualification: 'MD, DM Cardiology', experience: 14, rating: 4.8, consultation_fee: 700 },
        { id: 7, name: 'Dr. David Thompson', specialty: 'Vascular Medicine', hospital_id: 2, qualification: 'MD, DM Vascular Medicine', experience: 11, rating: 4.7, consultation_fee: 650 },
        { id: 8, name: 'Dr. Maria Garcia', specialty: 'Pediatrics', hospital_id: 3, qualification: 'MD, DCH', experience: 13, rating: 4.9, consultation_fee: 450 },
        { id: 9, name: 'Dr. John Martinez', specialty: 'Neonatology', hospital_id: 3, qualification: 'MD, DM Neonatology', experience: 16, rating: 4.8, consultation_fee: 700 },
        { id: 10, name: 'Dr. Amanda Lee', specialty: 'Child Psychology', hospital_id: 3, qualification: 'MD, DNB Psychiatry', experience: 9, rating: 4.7, consultation_fee: 500 },
        { id: 11, name: 'Dr. Christopher Davis', specialty: 'Spine Surgery', hospital_id: 4, qualification: 'MS, MCh Spine Surgery', experience: 17, rating: 4.8, consultation_fee: 750 },
        { id: 12, name: 'Dr. Jennifer Wilson', specialty: 'Orthopedics', hospital_id: 4, qualification: 'MS Orthopedics', experience: 12, rating: 4.7, consultation_fee: 600 },
        { id: 13, name: 'Dr. Kevin Moore', specialty: 'Sports Medicine', hospital_id: 4, qualification: 'MD Sports Medicine', experience: 10, rating: 4.6, consultation_fee: 550 }
    ];

    // Time Slots
    timeSlots = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM'];

    // Demo Users
    usersData = [
        { email: 'patient@medic.com', password: 'patient123', name: 'John Doe', phone: '+1234567890', type: 'patient', age: 30, gender: 'male', address: '123 Main St' }
    ];

    // Load from memory if exists
    const savedAppointments = loadFromMemory('appointments');
    if (savedAppointments) appointmentsData = savedAppointments;

    const savedUsers = loadFromMemory('users');
    if (savedUsers) usersData = [...usersData, ...savedUsers];
}

// Memory Storage Functions (using variables instead of localStorage)
const memoryStorage = {};

function saveToMemory(key, data) {
    memoryStorage[key] = JSON.stringify(data);
}

function loadFromMemory(key) {
    const data = memoryStorage[key];
    return data ? JSON.parse(data) : null;
}

function removeFromMemory(key) {
    delete memoryStorage[key];
}

// =====================================================
// NAVIGATION AND PAGE MANAGEMENT
// =====================================================

// Navigate to different pages
function navigateToPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show loading
    showLoading();

    // Simulate loading delay
    setTimeout(() => {
        // Show target page
        const targetPage = document.getElementById(pageName + 'Page');
        if (targetPage) {
            targetPage.classList.add('active');
            AppState.currentPage = pageName;

            // Update navigation
            updateNavigation(pageName);

            // Load page content
            loadPageContent(pageName);

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        hideLoading();
    }, 300);
}

// Update navigation active state
function updateNavigation(pageName) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageName) {
            link.classList.add('active');
        }
    });
}

// Load page content
function loadPageContent(pageName) {
    switch(pageName) {
        case 'hospitals':
            loadHospitalsPage();
            break;
        case 'hospitalDetail':
            if (AppState.currentHospital) {
                loadHospitalDetail(AppState.currentHospital);
            }
            break;
        case 'booking':
            if (AppState.currentDoctor) {
                loadBookingPage(AppState.currentDoctor);
            }
            break;
        case 'userDashboard':
            loadUserDashboard();
            break;
        case 'adminDashboard':
            loadAdminDashboard();
            break;
    }
}

// =====================================================
// HOSPITALS PAGE
// =====================================================

function loadHospitalsPage() {
    renderHospitals(hospitalsData);
    setupHospitalFilters();
}

function renderHospitals(hospitals) {
    const grid = document.getElementById('hospitalsGrid');
    if (!grid) return;

    if (hospitals.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-hospital"></i>
                <h3>No hospitals found</h3>
                <p>Try adjusting your search criteria</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = hospitals.map(hospital => `
        <div class="hospital-card" onclick="viewHospitalDetail(${hospital.id})">
            <div class="hospital-card-header">
                <h3>${hospital.name}</h3>
            </div>
            <div class="hospital-card-body">
                <div class="hospital-rating">
                    <span class="stars">${renderStars(hospital.rating)}</span>
                    <span class="rating-value">${hospital.rating}</span>
                </div>
                <div class="hospital-info-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${hospital.location}</span>
                </div>
                <div class="hospital-info-item">
                    <i class="fas fa-phone"></i>
                    <span>${hospital.phone}</span>
                </div>
                <div class="hospital-specialties">
                    <strong>Specialties:</strong>
                    <div class="specialty-tags">
                        ${hospital.specialties.slice(0, 3).map(s => `<span class="specialty-tag">${s}</span>`).join('')}
                    </div>
                </div>
            </div>
            <div class="hospital-card-footer">
                <button class="view-details-btn">View Details</button>
            </div>
        </div>
    `).join('');
}

function setupHospitalFilters() {
    // Populate specialty filter
    const specialtyFilter = document.getElementById('specialtyFilter');
    if (specialtyFilter) {
        const allSpecialties = [...new Set(hospitalsData.flatMap(h => h.specialties))];
        specialtyFilter.innerHTML = '<option value="">All Specialties</option>' + 
            allSpecialties.map(s => `<option value="${s}">${s}</option>`).join('');

        specialtyFilter.addEventListener('change', filterHospitals);
    }

    // Search
    const searchInput = document.getElementById('hospitalSearch');
    if (searchInput) {
        searchInput.addEventListener('input', filterHospitals);
    }

    // Sort
    const sortBy = document.getElementById('sortBy');
    if (sortBy) {
        sortBy.addEventListener('change', filterHospitals);
    }
}

function filterHospitals() {
    const search = document.getElementById('hospitalSearch')?.value.toLowerCase() || '';
    const specialty = document.getElementById('specialtyFilter')?.value || '';
    const sortBy = document.getElementById('sortBy')?.value || 'rating';

    let filtered = hospitalsData.filter(hospital => {
        const matchesSearch = hospital.name.toLowerCase().includes(search) || 
                            hospital.location.toLowerCase().includes(search);
        const matchesSpecialty = !specialty || hospital.specialties.includes(specialty);
        return matchesSearch && matchesSpecialty;
    });

    // Sort
    if (sortBy === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'name') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderHospitals(filtered);
}

function viewHospitalDetail(hospitalId) {
    const hospital = hospitalsData.find(h => h.id === hospitalId);
    if (hospital) {
        AppState.currentHospital = hospital;
        navigateToPage('hospitalDetail');
    }
}

// =====================================================
// HOSPITAL DETAIL PAGE
// =====================================================

function loadHospitalDetail(hospital) {
    const content = document.getElementById('hospitalDetailContent');
    if (!content) return;

    const hospitalDoctors = doctorsData.filter(d => d.hospital_id === hospital.id);

    content.innerHTML = `
        <div class="hospital-detail-header">
            <h1 class="hospital-detail-title">${hospital.name}</h1>
            <div class="hospital-detail-meta">
                <div class="meta-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${hospital.location}</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-phone"></i>
                    <span>${hospital.phone}</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-envelope"></i>
                    <span>${hospital.email}</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-star"></i>
                    <span>${hospital.rating} Rating</span>
                </div>
            </div>
        </div>

        <div class="emergency-banner">
            <h3><i class="fas fa-ambulance"></i> 24/7 Emergency Services</h3>
            <div class="emergency-number">${hospital.emergency_contact}</div>
            <p>Call immediately for emergency medical assistance</p>
        </div>

        <div class="detail-sections">
            <div class="detail-section">
                <h3><i class="fas fa-info-circle"></i> About</h3>
                <p>${hospital.about}</p>
            </div>

            <div class="detail-section">
                <h3><i class="fas fa-stethoscope"></i> Specialties</h3>
                <div class="specialty-tags">
                    ${hospital.specialties.map(s => `<span class="specialty-tag">${s}</span>`).join('')}
                </div>
            </div>

            <div class="detail-section">
                <h3><i class="fas fa-concierge-bell"></i> Services</h3>
                <div class="services-grid">
                    ${hospital.services.map(service => `
                        <div class="service-item">
                            <div class="service-info">
                                <h4>${service.name}</h4>
                                <p>${service.description}</p>
                            </div>
                            <span class="service-status ${getServiceStatusClass(service.status)}">
                                ${service.status}
                            </span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="detail-section">
                <h3><i class="fas fa-user-md"></i> Our Doctors (${hospitalDoctors.length})</h3>
                <div class="doctors-grid-detail">
                    ${hospitalDoctors.map(doctor => `
                        <div class="doctor-detail-card">
                            <div class="doctor-image">
                                <i class="fas fa-user-md"></i>
                            </div>
                            <h4>${doctor.name}</h4>
                            <p class="specialty">${doctor.specialty}</p>
                            <div class="doctor-detail-info">
                                <div class="doctor-detail-info-item">
                                    <span>Qualification:</span>
                                    <strong>${doctor.qualification}</strong>
                                </div>
                                <div class="doctor-detail-info-item">
                                    <span>Experience:</span>
                                    <strong>${doctor.experience} years</strong>
                                </div>
                                <div class="doctor-detail-info-item">
                                    <span>Rating:</span>
                                    <strong>${doctor.rating} ⭐</strong>
                                </div>
                                <div class="doctor-detail-info-item">
                                    <span>Fee:</span>
                                    <strong>$${doctor.consultation_fee}</strong>
                                </div>
                            </div>
                            <button class="book-btn" onclick="bookDoctor(${doctor.id})">
                                Book Appointment
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function getServiceStatusClass(status) {
    if (status.includes('24/7')) return 'status-24-7';
    if (status === 'Available') return 'status-available';
    return 'status-unavailable';
}

function bookDoctor(doctorId) {
    const doctor = doctorsData.find(d => d.id === doctorId);
    if (doctor) {
        AppState.currentDoctor = doctor;
        navigateToPage('booking');
    }
}

// =====================================================
// BOOKING PAGE
// =====================================================

function loadBookingPage(doctor) {
    const content = document.getElementById('bookingContent');
    if (!content) return;

    const hospital = hospitalsData.find(h => h.id === doctor.hospital_id);

    content.innerHTML = `
        <div class="booking-container">
            <h1>Book Appointment</h1>
            <div class="booking-card">
                <div class="doctor-booking-info">
                    <div class="doctor-image">
                        <i class="fas fa-user-md"></i>
                    </div>
                    <div>
                        <h3>${doctor.name}</h3>
                        <p>${doctor.specialty} | ${doctor.qualification}</p>
                        <p>${hospital.name}</p>
                        <p><strong>Consultation Fee: $${doctor.consultation_fee}</strong></p>
                    </div>
                </div>

                <form id="bookingForm" class="booking-form-section">
                    <div class="form-row">
                        <div class="form-group">
                            <label>Patient Name *</label>
                            <input type="text" class="form-input" id="patientName" required>
                        </div>
                        <div class="form-group">
                            <label>Email *</label>
                            <input type="email" class="form-input" id="patientEmail" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Phone *</label>
                            <input type="tel" class="form-input" id="patientPhone" required>
                        </div>
                        <div class="form-group">
                            <label>Appointment Date *</label>
                            <input type="date" class="form-input" id="appointmentDate" min="${getTodayDate()}" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Select Time Slot *</label>
                        <div class="time-slots" id="timeSlots">
                            ${timeSlots.map(slot => `
                                <button type="button" class="time-slot" data-time="${slot}">${slot}</button>
                            `).join('')}
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Reason for Visit *</label>
                        <textarea class="form-input" id="reason" rows="4" required></textarea>
                    </div>

                    <div class="booking-summary">
                        <h4>Booking Summary</h4>
                        <div class="summary-item">
                            <span>Doctor:</span>
                            <strong>${doctor.name}</strong>
                        </div>
                        <div class="summary-item">
                            <span>Specialty:</span>
                            <strong>${doctor.specialty}</strong>
                        </div>
                        <div class="summary-item">
                            <span>Hospital:</span>
                            <strong>${hospital.name}</strong>
                        </div>
                        <div class="summary-item summary-total">
                            <span>Consultation Fee:</span>
                            <strong>$${doctor.consultation_fee}</strong>
                        </div>
                    </div>

                    <button type="submit" class="btn-primary" style="width: 100%; padding: 15px; margin-top: 20px;">
                        Confirm Booking
                    </button>
                </form>
            </div>
        </div>
    `;

    // Setup time slot selection
    setupTimeSlots();
    setupBookingForm();
}

function setupTimeSlots() {
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.addEventListener('click', function() {
            document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
}

function setupBookingForm() {
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', handleBookingSubmit);
    }
}

function handleBookingSubmit(e) {
    e.preventDefault();

    const selectedSlot = document.querySelector('.time-slot.selected');
    if (!selectedSlot) {
        showToast('Please select a time slot', 'error');
        return;
    }

    const formData = {
        id: Date.now(),
        patientName: document.getElementById('patientName').value,
        patientEmail: document.getElementById('patientEmail').value,
        patientPhone: document.getElementById('patientPhone').value,
        date: document.getElementById('appointmentDate').value,
        time: selectedSlot.getAttribute('data-time'),
        reason: document.getElementById('reason').value,
        doctorId: AppState.currentDoctor.id,
        doctorName: AppState.currentDoctor.name,
        hospitalId: AppState.currentDoctor.hospital_id,
        hospitalName: hospitalsData.find(h => h.id === AppState.currentDoctor.hospital_id).name,
        specialty: AppState.currentDoctor.specialty,
        fee: AppState.currentDoctor.consultation_fee,
        status: 'upcoming',
        createdAt: new Date().toISOString()
    };

    appointmentsData.push(formData);
    saveToMemory('appointments', appointmentsData);

    showToast('Appointment booked successfully!', 'success');

    // Show confirmation
    setTimeout(() => {
        alert(`Appointment Confirmed!\n\nAppointment ID: ${formData.id}\nDoctor: ${formData.doctorName}\nDate: ${formData.date}\nTime: ${formData.time}\n\nYou will receive a confirmation email shortly.`);
        navigateToPage('hospitals');
    }, 1000);
}

function getTodayDate() {
    const today = new Date();
    return today.toISOString().split('T')[0];
}

// Mobile menu functionality
// =====================================================
// AUTHENTICATION
// =====================================================

function checkAuthStatus() {
    const currentUser = loadFromMemory('currentUser');
    if (currentUser) {
        AppState.currentUser = currentUser;
        AppState.isAdmin = currentUser.type === 'admin';
        updateAuthUI(true);
    } else {
        updateAuthUI(false);
    }
}

function updateAuthUI(isLoggedIn) {
    const loginBtn = document.getElementById('loginBtn');
    const dashboardBtn = document.getElementById('dashboardBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    if (isLoggedIn) {
        loginBtn?.classList.add('hidden');
        dashboardBtn?.classList.remove('hidden');
        logoutBtn?.classList.remove('hidden');
    } else {
        loginBtn?.classList.remove('hidden');
        dashboardBtn?.classList.add('hidden');
        logoutBtn?.classList.add('hidden');
    }
}

function handleLogin(email, password, type, hospitalId = null) {
    if (type === 'admin') {
        // Check admin credentials
        const adminCredentials = [
            { email: 'admin1@medic.com', password: 'admin123', hospital_id: 1 },
            { email: 'admin2@medic.com', password: 'admin123', hospital_id: 2 },
            { email: 'admin3@medic.com', password: 'admin123', hospital_id: 3 },
            { email: 'admin4@medic.com', password: 'admin123', hospital_id: 4 }
        ];

        const admin = adminCredentials.find(a => a.email === email && a.password === password && a.hospital_id === parseInt(hospitalId));
        if (admin) {
            const hospital = hospitalsData.find(h => h.id === admin.hospital_id);
            AppState.currentUser = {
                email: admin.email,
                type: 'admin',
                hospitalId: admin.hospital_id,
                hospitalName: hospital.name
            };
            AppState.isAdmin = true;
            saveToMemory('currentUser', AppState.currentUser);
            updateAuthUI(true);
            showToast('Admin login successful!', 'success');
            navigateToPage('adminDashboard');
            return true;
        }
    } else {
        // Check patient credentials
        const user = usersData.find(u => u.email === email && u.password === password && u.type === 'patient');
        if (user) {
            AppState.currentUser = user;
            AppState.isAdmin = false;
            saveToMemory('currentUser', AppState.currentUser);
            updateAuthUI(true);
            showToast('Login successful!', 'success');
            navigateToPage('userDashboard');
            return true;
        }
    }

    showToast('Invalid credentials', 'error');
    return false;
}

function handleRegister(formData) {
    // Check if user already exists
    const existingUser = usersData.find(u => u.email === formData.email);
    if (existingUser) {
        showToast('User already exists with this email', 'error');
        return false;
    }

    const newUser = {
        ...formData,
        type: 'patient',
        createdAt: new Date().toISOString()
    };

    usersData.push(newUser);
    saveToMemory('users', usersData);

    showToast('Registration successful! Please login.', 'success');
    
    // Switch to login tab
    setTimeout(() => {
        document.querySelector('[data-tab="patientLogin"]')?.click();
    }, 1500);

    return true;
}

function handleLogout() {
    AppState.currentUser = null;
    AppState.isAdmin = false;
    removeFromMemory('currentUser');
    updateAuthUI(false);
    showToast('Logged out successfully', 'success');
    navigateToPage('home');
}

// =====================================================
// USER DASHBOARD
// =====================================================

function loadUserDashboard() {
    if (!AppState.currentUser || AppState.isAdmin) {
        showToast('Please login as patient to access dashboard', 'error');
        navigateToPage('auth');
        return;
    }

    // Update user info
    document.getElementById('userName').textContent = AppState.currentUser.name || 'Patient';
    document.getElementById('userEmail').textContent = AppState.currentUser.email;

    // Load appointments
    loadUserAppointments();
    loadUserProfile();
}

function loadUserAppointments() {
    const appointmentsList = document.getElementById('appointmentsList');
    if (!appointmentsList) return;

    const userAppointments = appointmentsData.filter(a => 
        a.patientEmail === AppState.currentUser.email
    );

    if (userAppointments.length === 0) {
        appointmentsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar-times"></i>
                <h3>No Appointments Yet</h3>
                <p>Book your first appointment with our expert doctors</p>
                <button class="btn-primary" onclick="navigateToPage('hospitals')">Browse Hospitals</button>
            </div>
        `;
        return;
    }

    appointmentsList.innerHTML = '<div class="appointments-list">' + userAppointments.map(apt => `
        <div class="appointment-card">
            <div class="appointment-info">
                <h4>${apt.doctorName} - ${apt.specialty}</h4>
                <div class="appointment-meta">
                    <div><i class="fas fa-hospital"></i> ${apt.hospitalName}</div>
                    <div><i class="fas fa-calendar"></i> ${apt.date} at ${apt.time}</div>
                    <div><i class="fas fa-dollar-sign"></i> Fee: $${apt.fee}</div>
                    <div><span class="status-badge status-${apt.status}">${apt.status.toUpperCase()}</span></div>
                </div>
            </div>
            <div class="appointment-actions">
                ${apt.status === 'upcoming' ? `
                    <button class="btn-sm btn-reschedule" onclick="rescheduleAppointment(${apt.id})">Reschedule</button>
                    <button class="btn-sm btn-cancel" onclick="cancelAppointment(${apt.id})">Cancel</button>
                ` : ''}
                <button class="btn-sm btn-view" onclick="viewAppointmentDetails(${apt.id})">View</button>
            </div>
        </div>
    `).join('') + '</div>';
}

function loadUserProfile() {
    const profileContent = document.getElementById('profileContent');
    if (!profileContent) return;

    profileContent.innerHTML = `
        <div class="profile-info">
            <div class="form-row">
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" class="form-input" value="${AppState.currentUser.name || ''}" readonly>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" class="form-input" value="${AppState.currentUser.email}" readonly>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" class="form-input" value="${AppState.currentUser.phone || ''}" readonly>
                </div>
                <div class="form-group">
                    <label>Age</label>
                    <input type="number" class="form-input" value="${AppState.currentUser.age || ''}" readonly>
                </div>
            </div>
            <div class="form-group">
                <label>Gender</label>
                <input type="text" class="form-input" value="${AppState.currentUser.gender || ''}" readonly>
            </div>
            <div class="form-group">
                <label>Address</label>
                <textarea class="form-input" rows="3" readonly>${AppState.currentUser.address || ''}</textarea>
            </div>
        </div>
    `;
}

function cancelAppointment(appointmentId) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        const appointment = appointmentsData.find(a => a.id === appointmentId);
        if (appointment) {
            appointment.status = 'cancelled';
            saveToMemory('appointments', appointmentsData);
            showToast('Appointment cancelled successfully', 'success');
            loadUserAppointments();
        }
    }
}

function rescheduleAppointment(appointmentId) {
    showToast('Reschedule feature - Select new date and time', 'info');
    // In a full implementation, this would open a modal with date/time picker
}

function viewAppointmentDetails(appointmentId) {
    const appointment = appointmentsData.find(a => a.id === appointmentId);
    if (appointment) {
        alert(`Appointment Details\n\nID: ${appointment.id}\nDoctor: ${appointment.doctorName}\nSpecialty: ${appointment.specialty}\nHospital: ${appointment.hospitalName}\nDate: ${appointment.date}\nTime: ${appointment.time}\nFee: $${appointment.fee}\nStatus: ${appointment.status}\nReason: ${appointment.reason}`);
    }
}

// =====================================================
// ADMIN DASHBOARD
// =====================================================

function loadAdminDashboard() {
    if (!AppState.currentUser || !AppState.isAdmin) {
        showToast('Please login as admin to access this page', 'error');
        navigateToPage('auth');
        return;
    }

    document.getElementById('adminName').textContent = 'Administrator';
    document.getElementById('adminHospital').textContent = AppState.currentUser.hospitalName;

    loadAdminOverview();
}

function loadAdminOverview() {
    const kpiGrid = document.getElementById('kpiGrid');
    if (!kpiGrid) return;

    const hospitalAppointments = appointmentsData.filter(a => a.hospitalId === AppState.currentUser.hospitalId);
    const hospitalDoctors = doctorsData.filter(d => d.hospital_id === AppState.currentUser.hospitalId);
    const uniquePatients = [...new Set(hospitalAppointments.map(a => a.patientEmail))].length;
    const totalRevenue = hospitalAppointments.reduce((sum, a) => sum + (a.status !== 'cancelled' ? a.fee : 0), 0);

    kpiGrid.innerHTML = `
        <div class="kpi-card">
            <i class="fas fa-calendar-check"></i>
            <div class="kpi-value">${hospitalAppointments.length}</div>
            <div class="kpi-label">Total Appointments</div>
        </div>
        <div class="kpi-card">
            <i class="fas fa-users"></i>
            <div class="kpi-value">${uniquePatients}</div>
            <div class="kpi-label">Total Patients</div>
        </div>
        <div class="kpi-card">
            <i class="fas fa-dollar-sign"></i>
            <div class="kpi-value">$${totalRevenue}</div>
            <div class="kpi-label">Total Revenue</div>
        </div>
        <div class="kpi-card">
            <i class="fas fa-user-md"></i>
            <div class="kpi-value">${hospitalDoctors.length}</div>
            <div class="kpi-label">Active Doctors</div>
        </div>
    `;
}

function loadAdminAppointments() {
    const appointmentsList = document.getElementById('adminAppointmentsList');
    if (!appointmentsList) return;

    const hospitalAppointments = appointmentsData.filter(a => a.hospitalId === AppState.currentUser.hospitalId);

    if (hospitalAppointments.length === 0) {
        appointmentsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar-times"></i>
                <h3>No Appointments</h3>
            </div>
        `;
        return;
    }

    appointmentsList.innerHTML = '<div class="appointments-list">' + hospitalAppointments.map(apt => `
        <div class="appointment-card">
            <div class="appointment-info">
                <h4>${apt.patientName} - ${apt.doctorName}</h4>
                <div class="appointment-meta">
                    <div><i class="fas fa-stethoscope"></i> ${apt.specialty}</div>
                    <div><i class="fas fa-calendar"></i> ${apt.date} at ${apt.time}</div>
                    <div><i class="fas fa-envelope"></i> ${apt.patientEmail}</div>
                    <div><span class="status-badge status-${apt.status}">${apt.status.toUpperCase()}</span></div>
                </div>
            </div>
            <div class="appointment-actions">
                <button class="btn-sm btn-view" onclick="viewAppointmentDetails(${apt.id})">View</button>
            </div>
        </div>
    `).join('') + '</div>';
}

function loadAdminDoctors() {
    const doctorsList = document.getElementById('doctorsList');
    if (!doctorsList) return;

    const hospitalDoctors = doctorsData.filter(d => d.hospital_id === AppState.currentUser.hospitalId);

    doctorsList.innerHTML = '<div class="doctors-management-list">' + hospitalDoctors.map(doctor => `
        <div class="doctor-management-card">
            <div class="doctor-management-info">
                <h4>${doctor.name}</h4>
                <div class="doctor-management-meta">
                    <div><i class="fas fa-stethoscope"></i> ${doctor.specialty}</div>
                    <div><i class="fas fa-graduation-cap"></i> ${doctor.qualification}</div>
                    <div><i class="fas fa-star"></i> ${doctor.rating} Rating</div>
                    <div><i class="fas fa-dollar-sign"></i> $${doctor.consultation_fee}</div>
                </div>
            </div>
            <div class="doctor-management-actions">
                <button class="btn-sm btn-edit">Edit</button>
            </div>
        </div>
    `).join('') + '</div>';
}

function loadAdminPatients() {
    const patientsList = document.getElementById('patientsList');
    if (!patientsList) return;

    const hospitalAppointments = appointmentsData.filter(a => a.hospitalId === AppState.currentUser.hospitalId);
    const uniquePatients = {};
    
    hospitalAppointments.forEach(apt => {
        if (!uniquePatients[apt.patientEmail]) {
            uniquePatients[apt.patientEmail] = {
                name: apt.patientName,
                email: apt.patientEmail,
                phone: apt.patientPhone,
                appointments: 0
            };
        }
        uniquePatients[apt.patientEmail].appointments++;
    });

    const patientsArray = Object.values(uniquePatients);

    if (patientsArray.length === 0) {
        patientsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-users"></i>
                <h3>No Patients</h3>
            </div>
        `;
        return;
    }

    patientsList.innerHTML = '<div class="patients-list">' + patientsArray.map(patient => `
        <div class="patient-card">
            <div class="patient-info">
                <h4>${patient.name}</h4>
                <div class="patient-meta">
                    <div><i class="fas fa-envelope"></i> ${patient.email}</div>
                    <div><i class="fas fa-phone"></i> ${patient.phone}</div>
                    <div><i class="fas fa-calendar"></i> ${patient.appointments} Appointments</div>
                </div>
            </div>
        </div>
    `).join('') + '</div>';
}

function loadHospitalProfile() {
    const content = document.getElementById('hospitalProfileContent');
    if (!content) return;

    const hospital = hospitalsData.find(h => h.id === AppState.currentUser.hospitalId);
    if (!hospital) return;

    content.innerHTML = `
        <div class="hospital-profile-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Hospital Name</label>
                    <input type="text" class="form-input" value="${hospital.name}" readonly>
                </div>
                <div class="form-group">
                    <label>Location</label>
                    <input type="text" class="form-input" value="${hospital.location}" readonly>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" class="form-input" value="${hospital.phone}" readonly>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" class="form-input" value="${hospital.email}" readonly>
                </div>
            </div>
            <div class="form-group">
                <label>Emergency Contact</label>
                <input type="tel" class="form-input" value="${hospital.emergency_contact}" readonly>
            </div>
            <div class="form-group">
                <label>Rating</label>
                <input type="number" class="form-input" value="${hospital.rating}" readonly step="0.1">
            </div>
            <div class="form-group">
                <label>Specialties</label>
                <div class="specialty-tags">
                    ${hospital.specialties.map(s => `<span class="specialty-tag">${s}</span>`).join('')}
                </div>
            </div>
        </div>
    `;
}

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '⭐';
    }
    if (halfStar && fullStars < 5) {
        stars += '⭐';
    }
    
    return stars;
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.className = `toast ${type} show`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function showLoading() {
    document.getElementById('loadingOverlay')?.classList.add('active');
}

function hideLoading() {
    document.getElementById('loadingOverlay')?.classList.remove('active');
}

// =====================================================
// EVENT LISTENERS SETUP
// =====================================================

function setupEventListeners() {
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            if (page) navigateToPage(page);
        });
    });

    // Auth buttons
    document.getElementById('loginBtn')?.addEventListener('click', () => navigateToPage('auth'));
    document.getElementById('dashboardBtn')?.addEventListener('click', () => {
        if (AppState.isAdmin) {
            navigateToPage('adminDashboard');
        } else {
            navigateToPage('userDashboard');
        }
    });
    document.getElementById('logoutBtn')?.addEventListener('click', handleLogout);

    // Auth tabs
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            
            this.classList.add('active');
            const targetForm = this.getAttribute('data-tab');
            document.getElementById(targetForm)?.classList.add('active');
        });
    });

    // Auth forms
    document.getElementById('patientLoginForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        const password = e.target.querySelector('input[type="password"]').value;
        handleLogin(email, password, 'patient');
    });

    document.getElementById('adminLoginForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const hospitalId = document.getElementById('adminHospitalSelect').value;
        const email = e.target.querySelector('input[type="email"]').value;
        const password = e.target.querySelector('input[type="password"]').value;
        
        if (!hospitalId) {
            showToast('Please select a hospital', 'error');
            return;
        }
        
        handleLogin(email, password, 'admin', hospitalId);
    });

    document.getElementById('registerForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = {
            name: e.target.querySelectorAll('input')[0].value,
            email: e.target.querySelectorAll('input')[1].value,
            phone: e.target.querySelectorAll('input')[2].value,
            age: e.target.querySelectorAll('input')[3].value,
            gender: e.target.querySelector('select').value,
            address: e.target.querySelector('textarea').value,
            password: e.target.querySelectorAll('input[type="password"]')[0].value
        };
        
        const confirmPassword = e.target.querySelectorAll('input[type="password"]')[1].value;
        
        if (formData.password !== confirmPassword) {
            showToast('Passwords do not match', 'error');
            return;
        }
        
        if (handleRegister(formData)) {
            e.target.reset();
        }
    });

    // Dashboard navigation
    document.querySelectorAll('.dashboard-nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const section = this.getAttribute('data-section');
            
            // Update active state
            document.querySelectorAll('.dashboard-nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Show section
            document.querySelectorAll('.dashboard-section-content').forEach(s => s.classList.remove('active'));
            
            if (AppState.isAdmin) {
                // Admin sections
                if (section === 'overview') {
                    document.getElementById('overviewSection')?.classList.add('active');
                    loadAdminOverview();
                } else if (section === 'appointments') {
                    document.getElementById('adminAppointmentsSection')?.classList.add('active');
                    loadAdminAppointments();
                } else if (section === 'doctors') {
                    document.getElementById('doctorsSection')?.classList.add('active');
                    loadAdminDoctors();
                } else if (section === 'hospital') {
                    document.getElementById('hospitalSection')?.classList.add('active');
                    loadHospitalProfile();
                } else if (section === 'patients') {
                    document.getElementById('patientsSection')?.classList.add('active');
                    loadAdminPatients();
                }
            } else {
                // User sections
                if (section === 'appointments') {
                    document.getElementById('appointmentsSection')?.classList.add('active');
                    loadUserAppointments();
                } else if (section === 'profile') {
                    document.getElementById('profileSection')?.classList.add('active');
                    loadUserProfile();
                }
            }
        });
    });

    // Mobile menu
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Message sent successfully! We will contact you soon.', 'success');
            this.reset();
        });
    }
}

// =====================================================
// INITIALIZE APP ON PAGE LOAD
// =====================================================

document.addEventListener('DOMContentLoaded', initializeApp);