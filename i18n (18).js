<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Telemedicine Access for Rural Healthcare in Tamil Nadu</title>
  
  <!-- SEO Metadata -->
  <meta name="description" content="Telemedicine Access Platform for Rural Healthcare in Tamil Nadu connecting patients, ANM nurses, and specialist doctors.">
  <meta name="theme-color" content="#2563EB">

  <!-- Core Stylesheets -->
  <link rel="stylesheet" href="styles/main.css">
  <link rel="stylesheet" href="styles/low-bandwidth.css">
  <!-- Supabase JS SDK CDN -->
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
</head>
<body>

  <!-- Top Network & Accessibility Bar -->
  <div class="top-network-bar">
    <div style="display: flex; align-items: center; gap: 12px;">
      <span class="network-badge" id="netStatusBadge"><span class="network-dot"></span> 4G High Speed (1.2 Mbps)</span>
      <span style="font-size: 0.8rem; color: #9CA3AF;">Ayushman Bharat Digital Mission (ABDM) Compatible</span>
    </div>
    <div style="display: flex; align-items: center; gap: 10px;">
      <button class="btn-toggle-switch" id="supabaseConfigBtn" onclick="window.supabaseClient.openConfigModal()" title="Configure Live Supabase Connection">
        ⚡ Supabase Config
      </button>
      <button class="btn-toggle-switch" id="lowBwToggleBtn" title="Switch to 2G/3G Low Bandwidth mode for weak rural network connectivity">
        📶 Low Bandwidth Mode
      </button>
      <button class="btn-toggle-switch" id="langToggleBtn" title="Toggle Tamil/English language">
        தமிழ்
      </button>
      <button class="btn-toggle-switch" id="themeToggleBtn" title="Toggle Light/Dark Theme">
        🌙 Dark
      </button>
    </div>
  </div>

  <!-- Main Navigation Bar -->
  <header class="main-header">
    <div class="brand-section" onclick="app.showHome()">
      <div class="logo-icon">TN</div>
      <div class="brand-titles">
        <h1 data-i18n="appTitle">Telemedicine Access TN</h1>
        <p data-i18n="govtDept">Rural Healthcare Network, Govt. of Tamil Nadu</p>
      </div>
    </div>

    <!-- Navigation Links -->
    <nav>
      <ul class="nav-links">
        <li><a class="nav-link active" onclick="app.showHome()" id="navHomeLink">Home</a></li>
        <li><a class="nav-link" onclick="app.scrollToSection('servicesSection')">Services</a></li>
        <li><a class="nav-link" onclick="app.scrollToSection('doctorsSection')">Find Doctors</a></li>
        <li><a class="nav-link" onclick="app.scrollToSection('aboutSection')">About</a></li>
        <li><a class="nav-link" onclick="app.scrollToSection('contactSection')">Contact</a></li>
      </ul>
    </nav>

    <!-- Role Switcher & Login Button -->
    <div class="header-controls">
      <div style="display: flex; background: #F3F4F6; padding: 4px; border-radius: 8px; gap: 4px;" id="portalRoleNav">
        <button class="btn-toggle-switch persona-btn" data-role="Patient" onclick="app.switchRole('Patient')">👤 Patient</button>
        <button class="btn-toggle-switch persona-btn active" data-role="HealthWorker" onclick="app.switchRole('HealthWorker')">🏥 ANM Nurse</button>
        <button class="btn-toggle-switch persona-btn" data-role="Doctor" onclick="app.switchRole('Doctor')">👨‍⚕️ Doctor Desk</button>
        <button class="btn-toggle-switch persona-btn" data-role="Admin" onclick="app.switchRole('Admin')">👨‍💼 Admin</button>
      </div>

      <div id="authHeaderContainer">
        <button class="btn btn-primary btn-sm" onclick="authManager.openAuthModal('login')" data-i18n="loginBtnText">
          🔑 Login / Register
        </button>
      </div>
    </div>
  </header>

  <!-- App Container -->
  <main class="app-container">

    <!-- 0. HOME PAGE VIEW -->
    <section id="homeView" class="portal-view active">
      
      <!-- Hero Section -->
      <div class="hero-section">
        <div>
          <span class="badge badge-success" style="margin-bottom: 12px; font-size: 0.8rem;">
            🟢 24/7 Rural Teleconsultation Online
          </span>
          <h2 class="hero-title" data-i18n="heroTitle">Telemedicine Access for Rural Healthcare in Tamil Nadu</h2>
          <p class="hero-subtitle" data-i18n="heroSubtitle">
            Connecting rural villagers, PHCs, and Village Health Nurses (ANMs) with top specialist doctors across Tamil Nadu via video/audio calls, digital prescriptions, and AI symptom assistance.
          </p>
          <div class="hero-buttons">
            <button class="btn btn-primary btn-lg" onclick="patientPortal.openBookingModal()" data-i18n="btnBook">
              📅 Book Appointment
            </button>
            <button class="btn btn-secondary btn-lg" onclick="app.quickConsult()">
              👨‍⚕️ Consult Now
            </button>
          </div>
        </div>

        <!-- Right Side Healthcare Illustration Card -->
        <div class="hero-illustration">
          <div style="width: 70px; height: 70px; border-radius: 50%; background: var(--primary-100); color: var(--primary-500); display: flex; align-items: center; justify-content: center; font-size: 2.2rem; margin: 0 auto 16px auto;">
            🩺
          </div>
          <h3 style="font-size: 1.3rem; font-weight: 800; color: var(--primary-600); margin-bottom: 6px;">Live Specialist Desk</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">
            Instant access to Cardiology, Gynecology, Pediatrics & General Medicine specialists at PHC Kiosks.
          </p>
          <div style="display: flex; gap: 8px; justify-content: center;">
            <span class="badge badge-success">✓ Low Bandwidth 2G/3G</span>
            <span class="badge badge-warning">✓ Tamil Voice & UI Toggle</span>
          </div>
        </div>
      </div>

      <!-- Services Section -->
      <div id="servicesSection">
        <div class="section-header">
          <h2 class="section-title">Healthcare Services</h2>
          <p class="section-subtitle">Comprehensive telemedicine and digital health tools for rural Tamil Nadu</p>
        </div>

        <div class="services-grid">
          <div class="service-card" onclick="patientPortal.openBookingModal()">
            <div class="service-icon">📅</div>
            <h3 class="service-title">Book Appointment</h3>
            <p class="service-desc">Schedule a video or audio consultation with empaneled doctors at your preferred PHC time slot.</p>
          </div>

          <div class="service-card" onclick="app.switchRole('Doctor')">
            <div class="service-icon">👨‍⚕️</div>
            <h3 class="service-title">Consult Doctor</h3>
            <p class="service-desc">Join high-quality WebRTC video calls with automatic low-bandwidth audio fallback.</p>
          </div>

          <div class="service-card" onclick="app.showPrescriptionViewer()">
            <div class="service-icon">💊</div>
            <h3 class="service-title">View Prescription</h3>
            <p class="service-desc">Access, download, and print official digital E-Prescriptions with QR validation code.</p>
          </div>

          <div class="service-card" onclick="app.showNearbyHospitals()">
            <div class="service-icon">🏥</div>
            <h3 class="service-title">Nearby Hospitals</h3>
            <p class="service-desc">Locate Government Tertiary Hospitals, Taluk Headquarters, and mapped PHCs across your district.</p>
          </div>

          <div class="service-card" onclick="app.triggerEmergency()">
            <div class="service-icon">🚑</div>
            <h3 class="service-title">Emergency Services</h3>
            <p class="service-desc">108 Emergency Ambulance dispatch and urgent hospital referral flagging.</p>
          </div>

          <div class="service-card" onclick="app.openAiSymptomChecker()">
            <div class="service-icon">🤖</div>
            <h3 class="service-title">AI Symptom Checker</h3>
            <p class="service-desc">Interactive symptom triage tool supporting Tamil and English for preliminary assessment.</p>
          </div>
        </div>
      </div>

      <!-- Why Choose Us -->
      <div id="aboutSection">
        <div class="section-header">
          <h2 class="section-title">Why Choose Us</h2>
          <p class="section-subtitle">Built specifically for Tamil Nadu's rural population & PHCs</p>
        </div>

        <div class="why-us-grid">
          <div class="why-card">
            <div style="font-size: 2rem; margin-bottom: 10px;">⏰</div>
            <h4 style="font-weight: 700; margin-bottom: 6px;">24/7 Consultation</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted);">Round-the-clock medical advice and emergency doctor availability.</p>
          </div>
          <div class="why-card">
            <div style="font-size: 2rem; margin-bottom: 10px;">👨‍⚕️</div>
            <h4 style="font-weight: 700; margin-bottom: 6px;">Certified Doctors</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted);">Empaneled specialists from Madras Medical College & Govt Hospitals.</p>
          </div>
          <div class="why-card">
            <div style="font-size: 2rem; margin-bottom: 10px;">🔒</div>
            <h4 style="font-weight: 700; margin-bottom: 6px;">Secure Medical Records</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted);">Encrypted health data compliant with India's DPDP Act 2023.</p>
          </div>
          <div class="why-card">
            <div style="font-size: 2rem; margin-bottom: 10px;">📡</div>
            <h4 style="font-weight: 700; margin-bottom: 6px;">Rural Accessibility</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted);">Optimized UI for 2G/3G networks and village health kiosks.</p>
          </div>
        </div>
      </div>

      <!-- Statistics Banner -->
      <div class="stats-banner">
        <div>
          <div class="stat-number">500+</div>
          <div class="stat-label">Empaneled Specialist Doctors</div>
        </div>
        <div>
          <div class="stat-number">10,000+</div>
          <div class="stat-label">Rural Patients Consulted</div>
        </div>
        <div>
          <div class="stat-number">150+</div>
          <div class="stat-label">Primary Health Centres (PHCs)</div>
        </div>
        <div>
          <div class="stat-number">24/7</div>
          <div class="stat-label">Continuous Support & Triage</div>
        </div>
      </div>

      <!-- Testimonials -->
      <div>
        <div class="section-header">
          <h2 class="section-title">Patient & Nurse Feedback</h2>
          <p class="section-subtitle">Real experiences from Dharmapuri, Salem, and Thanjavur districts</p>
        </div>

        <div class="testimonials-grid">
          <div class="testimonial-card">
            <p style="font-style: italic; font-size: 0.9rem; margin-bottom: 12px; color: var(--text-main);">
              "I didn't have to travel 45km to Dharmapuri town for my cardiac checkup. The nurse at Harur PHC booked a video call with Dr. Suresh within 15 minutes."
            </p>
            <h4 style="font-weight: 700; color: var(--primary-600);">Kamala (45)</h4>
            <p style="font-size: 0.75rem; color: var(--text-muted);">Farmer, Nallampalli Village, Dharmapuri</p>
          </div>

          <div class="testimonial-card">
            <p style="font-style: italic; font-size: 0.9rem; margin-bottom: 12px; color: var(--text-main);">
              "Recording BP and sugar levels at our PHC kiosk and printing e-prescriptions directly has reduced patient waiting time tremendously."
            </p>
            <h4 style="font-weight: 700; color: var(--primary-600);">Devi (ANM Nurse)</h4>
            <p style="font-size: 0.75rem; color: var(--text-muted);">Village Health Nurse, Harur PHC</p>
          </div>

          <div class="testimonial-card">
            <p style="font-style: italic; font-size: 0.9rem; margin-bottom: 12px; color: var(--text-main);">
              "The Tamil language support and voice-guided instructions make it very easy for senior citizens to consult specialists without fear."
            </p>
            <h4 style="font-weight: 700; color: var(--primary-600);">Arumugam (62)</h4>
            <p style="font-size: 0.75rem; color: var(--text-muted);">Agriculture Worker, Omalur, Salem</p>
          </div>
        </div>
      </div>

    </section>

    <!-- 1. PATIENT DASHBOARD VIEW -->
    <section id="patientPortalView" class="portal-view"></section>

    <!-- 2. ANM / HEALTH WORKER KIOSK VIEW -->
    <section id="anmPortalView" class="portal-view"></section>

    <!-- 3. SPECIALIST DOCTOR DASHBOARD VIEW -->
    <section id="doctorPortalView" class="portal-view"></section>

    <!-- 4. DISTRICT ADMIN DASHBOARD VIEW -->
    <section id="adminPortalView" class="portal-view"></section>

  </main>

  <!-- Main Footer -->
  <footer class="main-footer" id="contactSection">
    <div class="footer-grid">
      <div>
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
          <div class="logo-icon" style="width: 36px; height: 36px; font-size: 1rem;">TN</div>
          <h3 style="color: #FFFFFF; font-weight: 800; font-size: 1.1rem;">Telemedicine Access TN</h3>
        </div>
        <p style="font-size: 0.85rem; line-height: 1.5; color: #9CA3AF;">
          Official Rural Healthcare Portal of Health & Family Welfare Department, Govt. of Tamil Nadu. Connecting rural citizens with specialist doctors nationwide.
        </p>
      </div>

      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a onclick="app.showHome()">Home</a></li>
          <li><a onclick="app.scrollToSection('servicesSection')">Services</a></li>
          <li><a onclick="patientPortal.openBookingModal()">Book Appointment</a></li>
          <li><a onclick="app.openAiSymptomChecker()">AI Symptom Checker</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Portals & Login</h4>
        <ul>
          <li><a onclick="app.switchRole('Patient')">Patient Dashboard</a></li>
          <li><a onclick="app.switchRole('HealthWorker')">ANM Nurse Kiosk</a></li>
          <li><a onclick="app.switchRole('Doctor')">Doctor Desk</a></li>
          <li><a onclick="app.switchRole('Admin')">Admin Dashboard</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Contact & Support</h4>
        <ul>
          <li>📞 Toll Free: 104 / 1800-425-3993</li>
          <li>🚑 Emergency Helpline: 108</li>
          <li>✉️ Email: support@telemed.tn.gov.in</li>
          <li>📍 Secretariat, Chennai - 600009</li>
        </ul>
      </div>
    </div>

    <div style="max-width: 1320px; margin: 0 auto; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; font-size: 0.8rem; flex-wrap: wrap; gap: 10px;">
      <p>© 2026 Health & Family Welfare Department, Govt of Tamil Nadu. All rights reserved.</p>
      <div style="display: flex; gap: 16px;">
        <a style="color: #9CA3AF; text-decoration: none;" href="#" onclick="alert('Privacy Policy compliant with India DPDP Act 2023')">Privacy Policy</a>
        <a style="color: #9CA3AF; text-decoration: none;" href="#" onclick="alert('Terms of Service')">Terms of Service</a>
      </div>
    </div>
  </footer>

  <!-- Core JavaScript Services -->
  <script src="js/i18n.js"></script>
  <script src="js/supabase-client.js"></script>
  <script src="js/supabase-mock.js"></script>
  <script src="js/auth.js"></script>
  <script src="js/patient-portal.js"></script>
  <script src="js/anm-portal.js"></script>
  <script src="js/doctor-portal.js"></script>
  <script src="js/admin-portal.js"></script>
  <script src="js/webrtc-studio.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
