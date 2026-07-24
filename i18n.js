/**
 * Main Application Router & Navigation Controller
 * Telemedicine Access for Rural Healthcare in Tamil Nadu (PRD v1.0)
 */

class AppController {
  constructor() {
    this.currentView = 'home';
  }

  init() {
    console.log("🏥 Initializing Telemedicine Access TN Application...");
    this.setupControlButtons();
    this.updateAuthHeader();

    window.addEventListener('personaChanged', (e) => {
      this.updateAuthHeader();
      if (e.detail && e.detail.role && e.detail.role !== 'LoggedOut') {
        this.switchRole(e.detail.role);
      }
    });

    // Default to Home View on landing
    this.showHome();
  }

  showHome() {
    this.currentView = 'home';
    document.querySelectorAll('.portal-view').forEach(v => v.classList.remove('active'));
    const homeView = document.getElementById('homeView');
    if (homeView) homeView.classList.add('active');

    // Update Nav links
    const homeLink = document.getElementById('navHomeLink');
    if (homeLink) homeLink.classList.add('active');
    
    // Deactivate role pills for Home
    document.querySelectorAll('#portalRoleNav .persona-btn').forEach(btn => btn.classList.remove('active'));
  }

  switchRole(role) {
    this.currentView = role;
    document.querySelectorAll('.portal-view').forEach(v => v.classList.remove('active'));
    const homeLink = document.getElementById('navHomeLink');
    if (homeLink) homeLink.classList.remove('active');

    // Update Role Pill UI
    document.querySelectorAll('#portalRoleNav .persona-btn').forEach(btn => {
      if (btn.getAttribute('data-role') === role) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    if (role === 'Patient') {
      const v = document.getElementById('patientPortalView');
      if (v) v.classList.add('active');
      window.patientPortal.render();
    } else if (role === 'HealthWorker') {
      const v = document.getElementById('anmPortalView');
      if (v) v.classList.add('active');
      window.anmPortal.render();
    } else if (role === 'Doctor') {
      const v = document.getElementById('doctorPortalView');
      if (v) v.classList.add('active');
      window.doctorPortal.render();
    } else if (role === 'Admin') {
      const v = document.getElementById('adminPortalView');
      if (v) v.classList.add('active');
      window.adminPortal.render();
    }
  }

  scrollToSection(sectionId) {
    this.showHome();
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }

  quickConsult() {
    this.switchRole('Patient');
    setTimeout(() => {
      patientPortal.openBookingModal();
    }, 200);
  }

  showPrescriptionViewer() {
    this.switchRole('Patient');
  }

  showNearbyHospitals() {
    const modalHtml = `
      <div class="modal-overlay active" id="nearbyHospitalsModal">
        <div class="modal-box" style="max-width: 700px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <h3 style="font-weight: 800; color: var(--primary-600);">🏥 Nearby Government Hospitals & PHCs</h3>
            <button onclick="document.getElementById('nearbyHospitalsModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
          </div>
          
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="padding: 14px; border: 1px solid #E5E7EB; border-radius: 8px; background: #FFFFFF;">
              <div style="display: flex; justify-content: space-between;">
                <h4 style="font-weight: 700; color: var(--primary-700);">Dharmapuri District Headquarters Hospital</h4>
                <span class="badge badge-success">Tertiary Hospital (24/7 ICU)</span>
              </div>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">📍 Pennagaram Road, Dharmapuri | 📞 04346-220100</p>
              <p style="font-size: 0.8rem; margin-top: 6px;">Specialties: Cardiology, Trauma Care, Obstetrics, Pediatrics</p>
            </div>

            <div style="padding: 14px; border: 1px solid #E5E7EB; border-radius: 8px; background: #FFFFFF;">
              <div style="display: flex; justify-content: space-between;">
                <h4 style="font-weight: 700; color: var(--primary-700);">Harur Primary Health Centre (PHC Hub)</h4>
                <span class="badge badge-info">Mapped Telemed Kiosk</span>
              </div>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">📍 Main Road, Harur Taluk, Dharmapuri | 📞 04346-220101</p>
              <p style="font-size: 0.8rem; margin-top: 6px;">VHN Nurse: Devi | Tele-consultation Desk Active</p>
            </div>

            <div style="padding: 14px; border: 1px solid #E5E7EB; border-radius: 8px; background: #FFFFFF;">
              <div style="display: flex; justify-content: space-between;">
                <h4 style="font-weight: 700; color: var(--primary-700);">Coimbatore Medical College Hospital (CMCH)</h4>
                <span class="badge badge-success">Apex Super-Specialty</span>
              </div>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">📍 Trichy Road, Coimbatore | 📞 0422-2300100</p>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  triggerEmergency() {
    alert("🚑 EMERGENCY DISPATCH INITIATED:\n\nConnecting to Tamil Nadu 108 Emergency Ambulance Helpline...\nGPS Location: Dharmapuri Rural PHC\nAn emergency responder has been notified.");
  }

  openAiSymptomChecker() {
    const modalHtml = `
      <div class="modal-overlay active" id="aiSymptomModal">
        <div class="modal-box" style="max-width: 650px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <h3 style="font-weight: 800; color: var(--primary-600);">🤖 AI Rural Health Symptom Triage Assistant</h3>
            <button onclick="document.getElementById('aiSymptomModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
          </div>

          <div style="background: #EFF6FF; border: 1px solid var(--primary-100); padding: 12px; border-radius: 8px; margin-bottom: 16px; font-size: 0.85rem; color: var(--primary-700);">
            💡 Describe your health symptoms in Tamil or English for preliminary triage guidance.
          </div>

          <form onsubmit="app.handleAiSymptomCheck(event)">
            <div class="form-group">
              <label class="form-label">Primary Symptom / Complaint</label>
              <select class="form-control" id="aiSymptomSelect" required>
                <option value="chest_pain">High Blood Pressure & Chest Discomfort (இரத்த அழுத்தம் / மார்பு வலி)</option>
                <option value="fever">High Fever & Chills (காய்ச்சல் / நடுக்கம்)</option>
                <option value="sugar">Uncontrolled Diabetes & Excessive Thirst (சர்க்கரை நோய்)</option>
                <option value="pregnancy">Maternal Health & Ante-natal Checkup (கர்ப்பகால சுகாதாரம்)</option>
                <option value="skin">Skin Rash & Itching (தோல் நோய்)</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Duration of symptoms</label>
              <input type="text" class="form-control" placeholder="e.g. 3 days" value="2 days" required>
            </div>

            <div id="aiResultBox" style="display: none; background: #FEF3C7; border: 1px solid #F59E0B; padding: 14px; border-radius: 8px; margin-top: 16px;">
              <h4 style="font-weight: 700; color: #92400E;"> AI Assessment Result:</h4>
              <p style="font-size: 0.85rem; color: #78350F; margin-top: 4px;" id="aiResultText"></p>
              <button type="button" class="btn btn-primary btn-sm" onclick="document.getElementById('aiSymptomModal').remove(); patientPortal.openBookingModal();" style="margin-top: 10px;">
                📅 Immediately Book Tele-Consultation
              </button>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px;" id="aiActionBtns">
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('aiSymptomModal').remove()">Close</button>
              <button type="submit" class="btn btn-primary">Run AI Assessment</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  handleAiSymptomCheck(e) {
    e.preventDefault();
    const val = document.getElementById('aiSymptomSelect').value;
    const box = document.getElementById('aiResultBox');
    const txt = document.getElementById('aiResultText');

    if (val === 'chest_pain') {
      txt.innerHTML = "<strong>Priority: HIGH / URGENT</strong><br>Symptoms indicate possible Stage 1 Hypertension with cardiac risk. Recommendation: Consult Dr. Suresh (Cardiology Specialist) at PHC Kiosk within 24 hours.";
    } else if (val === 'fever') {
      txt.innerHTML = "<strong>Priority: MEDIUM</strong><br>Possible viral or dengue fever pattern. Recommendation: Get blood test (CBC) recorded at PHC by ANM Nurse Devi.";
    } else {
      txt.innerHTML = "<strong>Priority: ROUTINE TELE-CONSULT</strong><br>Recommend scheduling tele-consultation with General Medicine doctor for prescription adjustment.";
    }
    box.style.display = 'block';
  }

  updateAuthHeader() {
    const container = document.getElementById('authHeaderContainer');
    const user = window.authManager.getCurrentUser();
    if (!container) return;

    if (user) {
      container.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px; background: #EFF6FF; padding: 4px 12px; border-radius: 20px; border: 1px solid var(--primary-100);">
          <div style="width: 28px; height: 28px; border-radius: 50%; background: var(--primary-500); color: #FFF; font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 0.85rem;">
            ${user.name.charAt(0)}
          </div>
          <div style="font-size: 0.8rem;">
            <span style="font-weight: 700; color: var(--primary-700);">${user.name}</span>
            <span style="font-size: 0.7rem; color: var(--secondary-600); display: block; font-weight: 600;">${user.role}</span>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="authManager.logout()" style="padding: 2px 8px; font-size: 0.75rem; margin-left: 4px; min-height: 28px;" data-i18n="logoutBtnText">
            Logout
          </button>
        </div>
      `;
    } else {
      container.innerHTML = `
        <button class="btn btn-primary btn-sm" id="mainAuthBtn" onclick="authManager.openAuthModal('login')" data-i18n="loginBtnText">
          🔑 Login / Register
        </button>
      `;
    }
    window.i18n.updateDOM();
  }

  setupControlButtons() {
    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        window.i18n.toggleLanguage();
        if (this.currentView !== 'home') this.switchRole(this.currentView);
      });
    }

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        if (isDark) {
          document.body.removeAttribute('data-theme');
          themeBtn.textContent = '🌙 Dark';
        } else {
          document.body.setAttribute('data-theme', 'dark');
          themeBtn.textContent = '☀️ Light';
        }
      });
    }

    const bwBtn = document.getElementById('lowBwToggleBtn');
    if (bwBtn) {
      bwBtn.addEventListener('click', () => {
        const isActive = document.body.classList.toggle('low-bandwidth-mode');
        bwBtn.classList.toggle('active', isActive);
        const badge = document.getElementById('netStatusBadge');
        if (badge) {
          if (isActive) {
            badge.innerHTML = '<span class="network-dot low"></span> 2G/3G Low Bandwidth (150kbps)';
            alert("📶 Low-Bandwidth Rural Mode Activated: UI animations disabled, Audio-only WebRTC fallback enabled.");
          } else {
            badge.innerHTML = '<span class="network-dot"></span> 4G High Speed (1.2 Mbps)';
          }
        }
      });
    }
  }
}

window.app = new AppController();
document.addEventListener('DOMContentLoaded', () => window.app.init());
