/**
 * Specialist Doctor Portal Controller
 * Telemedicine Access for Rural Healthcare in Tamil Nadu (PRD v1.0)
 */

class DoctorPortal {
  constructor() {
    this.container = document.getElementById('doctorPortalView');
  }

  render() {
    if (!this.container) return;
    const currentUser = window.authManager.getCurrentUser();
    const appointments = window.supabaseMock.getAppointments();

    this.container.innerHTML = `
      <!-- Doctor Header Banner -->
      <div class="card" style="background: linear-gradient(135deg, #1E40AF 0%, #2563EB 100%); color: #FFFFFF;">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          <div>
            <span class="badge badge-success" style="margin-bottom: 6px;">SPECIALIST CLINICAL DESK</span>
            <h2 style="font-size: 1.4rem; font-weight: 700;">Welcome, ${currentUser.name} (${currentUser.specialty || 'General Specialist'})</h2>
            <p style="font-size: 0.85rem; color: #DBEAFE;">Empaneled Specialist | Rajiv Gandhi Govt General Hospital / TN Telemed Network</p>
          </div>
          <div style="display: flex; gap: 10px; align-items: center;">
            <span class="network-badge"><span class="network-dot"></span> Status: Available Online</span>
          </div>
        </div>
      </div>

      <div class="grid-3" style="grid-template-columns: 1fr 2fr;">
        <!-- Appointment Patient Queue Sidebar -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">📋 Today's Queue</h3>
            <span class="badge badge-info">${appointments.length} Pending</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 10px;" id="doctorQueueList">
            ${appointments.map((apt, idx) => `
              <div onclick="doctorPortal.selectPatient('${apt.appointment_id}')" style="padding: 12px; border-radius: 8px; border: 1px solid ${idx === 0 ? 'var(--primary-500)' : '#E5E7EB'}; background: ${idx === 0 ? 'rgba(37,99,235,0.06)' : 'var(--bg-card)'}; cursor: pointer;">
                <div style="display: flex; justify-content: space-between;">
                  <h4 style="font-weight: 700;">${apt.patient_name}</h4>
                  <span class="badge badge-warning" style="font-size: 0.7rem;">${apt.scheduled_time}</span>
                </div>
                <p style="font-size: 0.8rem; color: var(--text-muted);">${apt.patient_age}y, ${apt.patient_gender} • ${apt.reason}</p>
                ${apt.latest_vitals && apt.latest_vitals.bp_systolic > 139 ? '<span style="font-size:0.75rem; color:var(--danger-500); font-weight:700;">⚠️ Alert: High BP (' + apt.latest_vitals.bp_systolic + '/' + apt.latest_vitals.bp_diastolic + ')</span>' : ''}
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Selected Patient EHR & Consultation Desk -->
        <div class="card" id="doctorConsultationDesk">
          <div class="card-header">
            <h3 class="card-title">🩺 Active Consultation Workspace - Kamala (pt-101)</h3>
            <button class="btn btn-secondary btn-lg" onclick="webrtcStudio.openStudio('apt-201', 'Doctor')">
              📹 Launch WebRTC Video Call
            </button>
          </div>

          <!-- Patient Vitals Alert Banner -->
          <div style="background: #FEF3C7; border: 1px solid #F59E0B; padding: 12px; border-radius: 8px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <h4 style="font-weight: 700; color: #92400E;">⚠️ Clinical Alert: Stage 1 Hypertension & Elevated Glucose</h4>
              <p style="font-size: 0.85rem; color: #78350F;">Recorded by ANM Devi at Harur PHC 1 hour ago.</p>
            </div>
            <div style="display: flex; gap: 12px;">
              <div class="vital-metric-card danger">
                <div class="vital-value">142/92</div>
                <div class="vital-unit">BP (mmHg)</div>
              </div>
              <div class="vital-metric-card warning">
                <div class="vital-value">185</div>
                <div class="vital-unit">Glucose (mg/dL)</div>
              </div>
            </div>
          </div>

          <!-- Doctor E-Prescription Form -->
          <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--primary-600); margin-bottom: 12px;">✏️ Create Digital E-Prescription</h4>
          <form onsubmit="doctorPortal.handleCreatePrescription(event)">
            <div id="medicineRowContainer">
              <div class="grid-4" style="margin-bottom: 10px;">
                <input type="text" class="form-control med-name" value="Amlodipine 5mg" placeholder="Medicine Name" required>
                <select class="form-control med-dosage">
                  <option value="1-0-0 (Morning)">1-0-0 (Morning)</option>
                  <option value="1-0-1 (Morning & Night)">1-0-1 (Morning & Night)</option>
                  <option value="0-0-1 (Night)">0-0-1 (Night)</option>
                </select>
                <input type="text" class="form-control med-duration" value="30 Days" placeholder="Duration" required>
                <input type="text" class="form-control med-instructions" value="After food" placeholder="Instructions">
              </div>
              <div class="grid-4" style="margin-bottom: 10px;">
                <input type="text" class="form-control med-name" value="Metformin 500mg" placeholder="Medicine Name">
                <select class="form-control med-dosage">
                  <option value="1-0-1 (Morning & Night)">1-0-1 (Morning & Night)</option>
                  <option value="1-0-0 (Morning)">1-0-0 (Morning)</option>
                </select>
                <input type="text" class="form-control med-duration" value="30 Days" placeholder="Duration">
                <input type="text" class="form-control med-instructions" value="Before food">
              </div>
            </div>

            <button type="button" class="btn btn-secondary btn-sm" onclick="doctorPortal.addMedicineRow()" style="margin-bottom: 16px;">
              + Add Another Medicine Item
            </button>

            <div class="form-group">
              <label class="form-label">Doctor's Clinical Notes & Lifestyle Advice</label>
              <textarea class="form-control" rows="2" id="docClinicalNotes">Patient advised to maintain salt restriction (<5g/day), daily 30min walk, and repeat BP reading after 2 weeks at PHC.</textarea>
            </div>

            <!-- Referral Checkbox & Flag -->
            <div style="background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.2); padding: 12px; border-radius: 8px; margin-bottom: 16px;">
              <label style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: var(--danger-500); cursor: pointer;">
                <input type="checkbox" id="flagReferralCheck" onchange="document.getElementById('referralBox').style.display = this.checked ? 'block' : 'none'">
                🚨 Flag Patient for Physical Referral to District Tertiary Hospital
              </label>
              <div id="referralBox" style="display: none; margin-top: 10px;">
                <input type="text" class="form-control" id="referralReason" placeholder="Reason for referral (e.g. Echo-Cardiogram & TMT assessment needed at Govt District Hospital Dharmapuri)">
              </div>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 12px;">
              <button type="submit" class="btn btn-primary btn-lg">
                ✍️ Sign & Issue E-Prescription
              </button>
            </div>
          </form>
        </div>
      </div>
    `;

    window.i18n.updateDOM();
  }

  selectPatient(aptId) {
    this.render();
  }

  addMedicineRow() {
    const container = document.getElementById('medicineRowContainer');
    const newRowHtml = `
      <div class="grid-4" style="margin-bottom: 10px;">
        <input type="text" class="form-control med-name" placeholder="Medicine Name" required>
        <select class="form-control med-dosage">
          <option value="1-0-0 (Morning)">1-0-0 (Morning)</option>
          <option value="1-0-1 (Morning & Night)">1-0-1 (Morning & Night)</option>
          <option value="0-0-1 (Night)">0-0-1 (Night)</option>
        </select>
        <input type="text" class="form-control med-duration" placeholder="e.g. 15 Days" required>
        <input type="text" class="form-control med-instructions" placeholder="e.g. After food">
      </div>
    `;
    container.insertAdjacentHTML('beforeend', newRowHtml);
  }

  async handleCreatePrescription(e) {
    e.preventDefault();
    const names = document.querySelectorAll('.med-name');
    const dosages = document.querySelectorAll('.med-dosage');
    const durations = document.querySelectorAll('.med-duration');
    const instructions = document.querySelectorAll('.med-instructions');

    const medicines = [];
    names.forEach((n, idx) => {
      if (n.value.trim() !== '') {
        medicines.push({
          name: n.value,
          dosage: dosages[idx].value,
          duration: durations[idx].value,
          instructions: instructions[idx].value
        });
      }
    });

    const isReferral = document.getElementById('flagReferralCheck').checked;
    const referralReason = document.getElementById('referralReason') ? document.getElementById('referralReason').value : '';

    const rxPayload = {
      patient_id: "pt-101",
      doctor_name: window.authManager.getCurrentUser().name,
      medicines: medicines,
      special_notes: document.getElementById('docClinicalNotes').value + (isReferral ? ` [REFERRAL FLAGGED: ${referralReason}]` : '')
    };

    // Insert into Supabase 'prescriptions' table if configured
    await window.supabaseClient.insertPrescription(rxPayload);

    const rx = window.supabaseMock.createPrescription(rxPayload);

    alert(`✅ E-Prescription issued successfully! Verification Hash: ${rx.verification_hash}`);
    if (isReferral) {
      alert("🚨 Referral notification sent to Dharmapuri District Tertiary Hospital.");
    }
  }
}

window.doctorPortal = new DoctorPortal();
