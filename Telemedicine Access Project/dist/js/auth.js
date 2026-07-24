/**
 * OAuth & Mobile OTP Auth Controller (Supabase Auth Simulator)
 * Telemedicine Access for Rural Healthcare in Tamil Nadu (PRD v1.0)
 */

class AuthManager {
  constructor() {
    this.currentUser = JSON.parse(localStorage.getItem('tn_telemed_current_user')) || null;
    this.activeAuthTab = 'otp';
  }

  getCurrentUser() {
    return this.currentUser;
  }

  isAuthenticated() {
    return this.currentUser !== null;
  }

  setCurrentUser(user) {
    this.currentUser = user;
    localStorage.setItem('tn_telemed_current_user', JSON.stringify(user));
    window.supabaseMock.logAudit(user.name, "USER_LOGIN", `Role: ${user.role} | Method: Auth Gateway`);
    window.dispatchEvent(new CustomEvent('personaChanged', { detail: user }));
    this.closeAuthModal();
  }

  logout() {
    if (this.currentUser) {
      window.supabaseMock.logAudit(this.currentUser.name, "USER_LOGOUT", `Logged out from app`);
    }
    this.currentUser = null;
    localStorage.removeItem('tn_telemed_current_user');
    window.dispatchEvent(new CustomEvent('personaChanged', { detail: { role: 'LoggedOut' } }));
    this.openAuthModal('login');
  }

  openAuthModal(mode = 'login') {
    let modal = document.getElementById('authGatewayModal');
    if (!modal) {
      this.createAuthModalHTML();
      modal = document.getElementById('authGatewayModal');
    }
    modal.classList.add('active');
    this.switchAuthTab(mode === 'register' ? 'register' : 'otp');
  }

  closeAuthModal() {
    const modal = document.getElementById('authGatewayModal');
    if (modal) {
      modal.classList.remove('active');
    }
  }

  switchAuthTab(tabName) {
    this.activeAuthTab = tabName;
    const tabBtns = document.querySelectorAll('.auth-tab-btn');
    tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });

    const forms = ['authOtpFormContainer', 'authEmailFormContainer', 'authRegisterFormContainer'];
    forms.forEach(fId => {
      const el = document.getElementById(fId);
      if (el) el.style.display = (fId.toLowerCase().includes(tabName)) ? 'block' : 'none';
    });
  }

  createAuthModalHTML() {
    const phcs = window.supabaseMock.getPHCs();
    const modalHtml = `
      <div class="modal-overlay" id="authGatewayModal">
        <div class="modal-box" style="max-width: 520px; border: 2px solid var(--primary-500);">
          
          <div style="text-align: center; margin-bottom: 20px;">
            <div class="logo-icon" style="margin: 0 auto 10px auto; width: 54px; height: 54px; font-size: 1.4rem;">TN</div>
            <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--primary-600);" data-i18n="authModalTitle">Tamil Nadu Rural Telemedicine Portal</h2>
            <p style="font-size: 0.85rem; color: var(--text-muted);" data-i18n="authModalSubtitle">Secure Supabase OAuth 2.0 & Mobile OTP Gateway</p>
          </div>

          <!-- Auth Tab Switcher -->
          <div style="display: flex; background: #F3F4F6; padding: 4px; border-radius: 8px; margin-bottom: 20px;">
            <button type="button" class="auth-tab-btn persona-btn active" data-tab="otp" onclick="authManager.switchAuthTab('otp')" style="flex:1; justify-content:center;">
              📱 Mobile OTP
            </button>
            <button type="button" class="auth-tab-btn persona-btn" data-tab="email" onclick="authManager.switchAuthTab('email')" style="flex:1; justify-content:center;">
              🔑 Email / Doctor Login
            </button>
            <button type="button" class="auth-tab-btn persona-btn" data-tab="register" onclick="authManager.switchAuthTab('register')" style="flex:1; justify-content:center;">
              ✨ Create Account
            </button>
          </div>

          <!-- 1. Mobile OTP Login Form (Patient / ANM) -->
          <div id="authOtpFormContainer">
            <form onsubmit="authManager.handleOtpSubmit(event)">
              <div class="form-group">
                <label class="form-label">Mobile Number</label>
                <div style="display: flex; gap: 8px;">
                  <span style="display: flex; align-items: center; padding: 0 12px; background: #E2E8F0; border-radius: 6px; font-weight: 700; color: #334155;">+91</span>
                  <input type="tel" class="form-control" id="authMobileInput" placeholder="9876543210" value="9876543210" required>
                  <button type="button" class="btn btn-secondary btn-sm" onclick="authManager.sendOTPMessage()">Send OTP</button>
                </div>
              </div>

              <div class="form-group" id="otpCodeGroup" style="display: block;">
                <label class="form-label">Enter 6-Digit OTP Code</label>
                <input type="text" class="form-control" id="authOtpCodeInput" placeholder="123456" value="123456" maxlength="6" required style="letter-spacing: 4px; font-weight: 700; text-align: center; font-size: 1.2rem;">
                <p style="font-size: 0.75rem; color: var(--secondary-600); margin-top: 4px;">✔ Test OTP Code generated: <strong>123456</strong></p>
              </div>

              <div class="form-group">
                <label class="form-label">Select Account Role</label>
                <select class="form-control" id="authRoleSelect">
                  <option value="HealthWorker">Health Worker (ANM / Village Nurse Devi)</option>
                  <option value="Patient">Rural Patient (Kamala)</option>
                </select>
              </div>

              <button type="submit" class="btn btn-primary btn-lg" style="width: 100%; margin-top: 10px;">
                🔓 Verify OTP & Enter Portal
              </button>
            </form>
          </div>

          <!-- 2. Email & Password Login (Doctor / District Admin) -->
          <div id="authEmailFormContainer" style="display: none;">
            <form onsubmit="authManager.handleEmailLoginSubmit(event)">
              <div class="form-group">
                <label class="form-label">Government Email / Username</label>
                <input type="email" class="form-control" id="authEmailInput" value="dr.suresh@tnhealth.gov.in" placeholder="dr.suresh@tnhealth.gov.in" required>
              </div>
              <div class="form-group">
                <label class="form-label">Password</label>
                <input type="password" class="form-control" id="authPasswordInput" value="password123" required>
              </div>

              <div class="form-group">
                <label class="form-label">Portal Role</label>
                <select class="form-control" id="authEmailRoleSelect">
                  <option value="Doctor">Specialist Doctor (Dr. Suresh, MD)</option>
                  <option value="Admin">District Health Administrator (DHO Rajan)</option>
                </select>
              </div>

              <button type="submit" class="btn btn-primary btn-lg" style="width: 100%; margin-top: 10px;">
                🔐 Login with Supabase OAuth
              </button>

              <div style="margin-top: 16px; text-align: center;">
                <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px;">Or sign in using Single Sign-On:</p>
                <button type="button" class="btn btn-secondary btn-sm" onclick="authManager.loginWithGoogle()" style="width: 100%;">
                  <svg width="18" height="18" viewBox="0 0 24 24" style="margin-right: 6px;"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
                  Sign in with Google OAuth 2.0
                </button>
              </div>
            </form>
          </div>

          <!-- 3. Create Account Form (New Patient / ANM / Doctor) -->
          <div id="authRegisterFormContainer" style="display: none;">
            <form onsubmit="authManager.handleCreateAccountSubmit(event)">
              <div class="form-group">
                <label class="form-label">Full Name</label>
                <input type="text" class="form-control" id="regFullName" placeholder="e.g. Dr. K. Ramesh or Kamala" required>
              </div>

              <div class="grid-2">
                <div class="form-group">
                  <label class="form-label">Mobile Number</label>
                  <input type="tel" class="form-control" id="regMobile" placeholder="9876543299" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Register As Role</label>
                  <select class="form-control" id="regRoleSelect" onchange="authManager.toggleRegisterFields(this.value)">
                    <option value="Patient">Rural Patient</option>
                    <option value="HealthWorker">Village Nurse (ANM/VHN)</option>
                    <option value="Doctor">Specialist Doctor</option>
                  </select>
                </div>
              </div>

              <div id="regPatientFields">
                <div class="grid-2">
                  <div class="form-group">
                    <label class="form-label">Age</label>
                    <input type="number" class="form-control" id="regAgeInput" placeholder="35" min="1" max="120">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Gender</label>
                    <select class="form-control" id="regGenderSelect">
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div class="grid-2">
                  <div class="form-group">
                    <label class="form-label">Village / Taluk</label>
                    <input type="text" class="form-control" id="regVillageInput" placeholder="Harur, Dharmapuri">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Mapped PHC</label>
                    <select class="form-control" id="regPHCSelect">
                      ${phcs.map(p => `<option value="${p.phc_id}">${p.name}</option>`).join('')}
                    </select>
                  </div>
                </div>
              </div>

              <div id="regDoctorFields" style="display: none;">
                <div class="grid-2">
                  <div class="form-group">
                    <label class="form-label">Medical Specialty</label>
                    <input type="text" class="form-control" id="regSpecialty" placeholder="e.g. Dermatology / Pediatrics">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Qualifications & Hospital</label>
                    <input type="text" class="form-control" id="regQualifications" placeholder="e.g. MD, MMC Chennai">
                  </div>
                </div>
              </div>

              <button type="submit" class="btn btn-secondary btn-lg" style="width: 100%; margin-top: 10px;">
                ✨ Create Account & Start Session
              </button>
            </form>
          </div>

        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  toggleRegisterFields(role) {
    const ptFields = document.getElementById('regPatientFields');
    const docFields = document.getElementById('regDoctorFields');
    if (role === 'Doctor') {
      if (ptFields) ptFields.style.display = 'none';
      if (docFields) docFields.style.display = 'block';
    } else {
      if (ptFields) ptFields.style.display = 'block';
      if (docFields) docFields.style.display = 'none';
    }
  }

  sendOTPMessage() {
    const phone = document.getElementById('authMobileInput').value;
    alert(`📲 SMS Gateway: OTP sent to +91 ${phone}.\nEnter code '123456' to proceed.`);
  }

  handleOtpSubmit(e) {
    e.preventDefault();
    const phone = document.getElementById('authMobileInput').value;
    const otp = document.getElementById('authOtpCodeInput').value;
    const role = document.getElementById('authRoleSelect').value;

    if (otp !== '123456') {
      alert("Invalid OTP code! Please use '123456'");
      return;
    }

    const allUsers = window.supabaseMock.getUsers();
    let user = allUsers.find(u => u.phone === phone && u.role === role);
    if (!user) {
      user = allUsers.find(u => u.role === role) || allUsers[0];
    }

    this.setCurrentUser(user);
    alert(`✅ Welcome back, ${user.name}! OTP verified via Supabase Auth.`);
  }

  handleEmailLoginSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('authEmailInput').value;
    const role = document.getElementById('authEmailRoleSelect').value;

    const allUsers = window.supabaseMock.getUsers();
    let user = allUsers.find(u => u.email === email);
    if (!user) {
      user = allUsers.find(u => u.role === role) || allUsers[4];
    }

    this.setCurrentUser(user);
    alert(`✅ Login Successful! Signed in as ${user.name} (${user.role}).`);
  }

  async handleCreateAccountSubmit(e) {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '⏳ Creating Account & Syncing Supabase...';
    }

    const name = document.getElementById('regFullName').value;
    const phone = document.getElementById('regMobile').value;
    const role = document.getElementById('regRoleSelect').value;

    let newUser;
    let sbRes = null;

    if (role === 'Doctor') {
      const specialty = document.getElementById('regSpecialty').value || 'General Medicine';
      const qualifications = document.getElementById('regQualifications').value || 'MBBS';
      newUser = {
        user_id: "usr-" + Date.now(),
        name: name,
        role: "Doctor",
        phone: phone,
        email: `${name.toLowerCase().replace(/\s+/g, '.')}@tnhealth.gov.in`,
        specialty: specialty,
        qualifications: qualifications
      };
      window.supabaseMock.db.users.push(newUser);
    } else {
      const village = document.getElementById('regVillageInput').value || 'Dharmapuri';
      const phc_id = document.getElementById('regPHCSelect').value || 'phc-101';
      const ageVal = document.getElementById('regAgeInput') ? document.getElementById('regAgeInput').value : '';
      const age = ageVal ? parseInt(ageVal, 10) : 35;
      const genderSelect = document.getElementById('regGenderSelect');
      const gender = genderSelect ? genderSelect.value : "Female";
      
      // Insert into Supabase 'patients' table if role is Patient
      if (role === 'Patient') {
        sbRes = await window.supabaseClient.insertPatient({
          name,
          age,
          gender,
          village,
          phone,
          phc_id,
          emergency_contact: phone
        });
      }

      const ptId = window.supabaseMock.addPatient({ age, gender, village: village, phc_id: phc_id }, phone, name);
      newUser = window.supabaseMock.db.users.find(u => u.phone === phone) || {
        user_id: "usr-" + Date.now(),
        name: name,
        role: role,
        phone: phone
      };
    }

    this.setCurrentUser(newUser);

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }

    if (sbRes) {
      if (sbRes.success) {
        alert(`🎉 Account created & inserted into Supabase 'patients' table successfully for ${name}!`);
      } else if (sbRes.isFallback) {
        alert(`🎉 Account created locally for ${name}!\n\nℹ️ Supabase Note: ${sbRes.error}`);
      } else {
        alert(`🎉 Account created locally for ${name}, but Supabase insertion failed:\n\n❌ ${sbRes.error}\n\nCheck Browser Console (F12) for detailed diagnostic logs.`);
      }
    } else {
      alert(`🎉 Account created successfully for ${name}! Welcome to TN Telemedicine Network.`);
    }
  }

  loginWithGoogle() {
    const docUser = window.supabaseMock.db.users.find(u => u.role === 'Doctor') || window.supabaseMock.db.users[4];
    this.setCurrentUser(docUser);
    alert(`🌐 Google OAuth 2.0 Authenticated successfully as ${docUser.email}`);
  }
}

window.authManager = new AuthManager();
