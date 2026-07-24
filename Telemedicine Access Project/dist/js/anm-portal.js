/**
 * ANM / Village Health Nurse Facilitator Portal Controller
 * Telemedicine Access for Rural Healthcare in Tamil Nadu (PRD v1.0)
 */

class ANMPortal {
  constructor() {
    this.container = document.getElementById('anmPortalView');
  }

  async render() {
    if (!this.container) return;
    await window.supabaseMock.syncWithSupabase();
    const currentUser = window.authManager.getCurrentUser();
    const phcs = window.supabaseMock.getPHCs();
    const patients = window.supabaseMock.getPatients();
    const appointments = window.supabaseMock.getAppointments();

    this.container.innerHTML = `
      <!-- Kiosk Banner -->
      <div class="card" style="background: var(--primary-600); color: #FFFFFF;">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          <div>
            <span class="badge badge-success" style="margin-bottom: 6px;">PHC KIOSK FACILITATOR MODE</span>
            <h2 style="font-size: 1.35rem; font-weight: 700;" data-i18n="anmKioskTitle">Dharmapuri Central PHC - ANM Facilitator Desk</h2>
            <p style="font-size: 0.85rem; color: var(--primary-100);">Facilitator: ${currentUser.name} | PHC ID: phc-101 (Harur Taluk)</p>
          </div>
          <div style="display: flex; gap: 10px;">
            <button class="btn btn-secondary" onclick="anmPortal.openRegisterPatientModal()" data-i18n="registerPatient">
              ➕ Register New Patient
            </button>
          </div>
        </div>
      </div>

      <!-- Quick Patient Queue & Vitals Entry Grid -->
      <div class="grid-2">
        <!-- Daily PHC Queue -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title" data-i18n="phcQueue">📋 Today's PHC Consultation Queue</h3>
            <span class="badge badge-info">${appointments.length} Patients Waiting</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            ${appointments.map(apt => `
              <div style="border: 1px solid #E5E7EB; border-radius: 8px; padding: 14px; background: var(--bg-card);">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                  <div>
                    <h4 style="font-weight: 700; color: var(--primary-600);">${apt.patient_name} (${apt.patient_age}y, ${apt.patient_gender})</h4>
                    <p style="font-size: 0.8rem; color: var(--text-muted);">Assigned Doctor: <strong>${apt.doctor_name}</strong> (${apt.doctor_specialty})</p>
                    <p style="font-size: 0.85rem; margin-top: 4px;"><strong>Time Slot:</strong> ${apt.scheduled_time}</p>
                  </div>
                  <span class="badge badge-${apt.status === 'Completed' ? 'success' : 'warning'}">${apt.status}</span>
                </div>

                <!-- Patient Latest Vitals Bar -->
                ${apt.latest_vitals && apt.latest_vitals.bp_systolic ? `
                  <div style="margin-top: 10px; background: #F3F4F6; padding: 8px; border-radius: 6px; display: flex; gap: 12px; font-size: 0.8rem; flex-wrap: wrap;">
                    <span style="${apt.latest_vitals.bp_systolic > 139 ? 'color: var(--danger-500); font-weight:700;' : ''}">BP: ${apt.latest_vitals.bp_systolic}/${apt.latest_vitals.bp_diastolic} mmHg</span>
                    <span style="${apt.latest_vitals.sugar > 140 ? 'color: var(--warning-500); font-weight:700;' : ''}">Sugar: ${apt.latest_vitals.sugar} mg/dL</span>
                    <span>Temp: ${apt.latest_vitals.temp}°F</span>
                  </div>
                ` : '<p style="font-size:0.75rem; color:var(--danger-500); margin-top:6px;">⚠️ No Vitals Recorded Yet</p>'}

                <div style="margin-top: 12px; display: flex; gap: 8px; flex-wrap: wrap;">
                  <button class="btn btn-secondary btn-sm" onclick="anmPortal.openVitalsModal('${apt.patient_id}', '${apt.patient_name}')">
                    🩸 Record Vitals
                  </button>
                  <button class="btn btn-primary btn-sm" onclick="webrtcStudio.openStudio('${apt.appointment_id}', 'ANM')">
                    📹 Assist Video Call
                  </button>
                  <button class="btn btn-outline btn-sm" onclick="anmPortal.printLatestPrescription('${apt.patient_id}')">
                    🖨️ Print Rx
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Patient Directory & Vitals History -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">👥 Registered Village Patients</h3>
            <input type="text" class="form-control" placeholder="Search patient name..." style="width: 200px; min-height: 36px;" onkeyup="anmPortal.filterPatients(this.value)">
          </div>
          <div style="overflow-x: auto;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Patient Name</th>
                  <th>Age/Gender</th>
                  <th>Village</th>
                  <th>Latest Vitals</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody id="anmPatientTableBody">
                ${this.renderPatientRows(patients)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    window.i18n.updateDOM();
  }

  renderPatientRows(patientsList) {
    return patientsList.map(p => `
      <tr>
        <td><strong>${p.name}</strong><br><span style="font-size:0.75rem; color:var(--text-muted);">${p.phone}</span></td>
        <td>${p.age} / ${p.gender}</td>
        <td>${p.village}</td>
        <td>
          ${p.latest_vitals && p.latest_vitals.bp_systolic ? `
            <span class="badge ${p.latest_vitals.bp_systolic > 139 ? 'badge-danger' : 'badge-success'}">
              BP ${p.latest_vitals.bp_systolic}/${p.latest_vitals.bp_diastolic}
            </span>
          ` : '<span class="badge badge-warning">Pending</span>'}
        </td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="anmPortal.bookForPatient('${p.patient_id}', '${p.name}')">
            + Book Apt
          </button>
        </td>
      </tr>
    `).join('');
  }

  filterPatients(searchTerm) {
    const allPatients = window.supabaseMock.getPatients();
    const filtered = allPatients.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.phone.includes(searchTerm)
    );
    const tbody = document.getElementById('anmPatientTableBody');
    if (tbody) {
      tbody.innerHTML = this.renderPatientRows(filtered);
    }
  }

  openRegisterPatientModal() {
    const phcs = window.supabaseMock.getPHCs();
    const modalHtml = `
      <div class="modal-overlay active" id="registerPatientModal">
        <div class="modal-box">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <h3 style="font-weight: 700; color: var(--primary-600);">Register New Village Patient</h3>
            <button onclick="document.getElementById('registerPatientModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
          </div>
          <form onsubmit="anmPortal.handleRegisterSubmit(event)">
            <div class="form-group">
              <label class="form-label">Patient Full Name</label>
              <input type="text" class="form-control" id="regName" placeholder="e.g. Periasamy" required>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Age</label>
                <input type="number" class="form-control" id="regAge" placeholder="52" required>
              </div>
              <div class="form-group">
                <label class="form-label">Gender</label>
                <select class="form-control" id="regGender" required>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Village / Taluk</label>
                <input type="text" class="form-control" id="regVillage" placeholder="Nallampalli, Harur" required>
              </div>
              <div class="form-group">
                <label class="form-label">Mobile Number</label>
                <input type="tel" class="form-control" id="regPhone" placeholder="9876543219" required>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Mapped PHC</label>
              <select class="form-control" id="regPHC">
                ${phcs.map(p => `<option value="${p.phc_id}">${p.name} (${p.district})</option>`).join('')}
              </select>
            </div>
            <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 20px;">
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('registerPatientModal').remove()">Cancel</button>
              <button type="submit" class="btn btn-primary">Save Patient Profile</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  async handleRegisterSubmit(e) {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '⏳ Inserting into Supabase...';
    }

    const name = document.getElementById('regName').value;
    const age = document.getElementById('regAge').value;
    const gender = document.getElementById('regGender').value;
    const village = document.getElementById('regVillage').value;
    const phone = document.getElementById('regPhone').value;
    const phc_id = document.getElementById('regPHC').value;

    const patientPayload = { name, age, gender, village, phone, phc_id, emergency_contact: phone };

    // 1. Insert into live Supabase patients table
    const sbResult = await window.supabaseClient.insertPatient(patientPayload);

    // 2. Add to local state/cache for instant UI reactivity
    window.supabaseMock.addPatient({ age, gender, village, phc_id }, phone, name);

    const modal = document.getElementById('registerPatientModal');
    if (modal) modal.remove();

    if (sbResult.success) {
      alert(`✅ Patient ${name} inserted successfully into Supabase 'patients' table!`);
    } else if (sbResult.isFallback) {
      alert(`✅ Patient ${name} registered locally!\n\nℹ️ ${sbResult.error}`);
    } else {
      alert(`⚠️ Patient registered locally, but Supabase insert returned an error:\n${sbResult.error}`);
    }

    this.render();
  }

  openVitalsModal(patientId, patientName) {
    const modalHtml = `
      <div class="modal-overlay active" id="vitalsModal">
        <div class="modal-box">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <h3 style="font-weight: 700; color: var(--primary-600);">🩸 Record Vitals - ${patientName}</h3>
            <button onclick="document.getElementById('vitalsModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
          </div>
          <form onsubmit="anmPortal.handleVitalsSubmit(event, '${patientId}')">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label" data-i18n="vitalsBP">Blood Pressure (Systolic / Diastolic)</label>
                <div style="display: flex; gap: 8px;">
                  <input type="number" class="form-control" id="vitSys" placeholder="138" required>
                  <input type="number" class="form-control" id="vitDia" placeholder="88" required>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label" data-i18n="vitalsSugar">Blood Sugar (Random mg/dL)</label>
                <input type="number" class="form-control" id="vitSugar" placeholder="165" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label" data-i18n="vitalsTemp">Temperature (°F)</label>
                <input type="number" step="0.1" class="form-control" id="vitTemp" placeholder="98.6" required>
              </div>
              <div class="form-group">
                <label class="form-label" data-i18n="vitalsWeight">Weight (kg)</label>
                <input type="number" class="form-control" id="vitWeight" placeholder="62" required>
              </div>
            </div>
            <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 20px;">
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('vitalsModal').remove()">Cancel</button>
              <button type="submit" class="btn btn-primary" data-i18n="btnSave">Save Vitals</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    window.i18n.updateDOM();
  }

  handleVitalsSubmit(e, patientId) {
    e.preventDefault();
    const bpSys = document.getElementById('vitSys').value;
    const bpDia = document.getElementById('vitDia').value;
    const sugar = document.getElementById('vitSugar').value;
    const temp = document.getElementById('vitTemp').value;
    const weight = document.getElementById('vitWeight').value;

    window.supabaseMock.recordVitals({
      patient_id: patientId,
      bp_systolic: parseInt(bpSys),
      bp_diastolic: parseInt(bpDia),
      sugar: parseInt(sugar),
      temp: parseFloat(temp),
      weight: parseFloat(weight),
      recorded_by: "ANM Devi"
    });

    document.getElementById('vitalsModal').remove();
    alert("✅ Vitals recorded successfully!");
    this.render();
  }

  bookForPatient(patientId, patientName) {
    patientPortal.openBookingModal();
  }

  printLatestPrescription(patientId) {
    const rxList = window.supabaseMock.getPrescriptionsForPatient(patientId);
    if (rxList.length === 0) {
      alert("No prescriptions issued yet for this patient.");
      return;
    }
    this.printPrescription(rxList[rxList.length - 1].prescription_id);
  }

  printPrescription(rxId) {
    const allRx = window.supabaseMock.db.prescriptions;
    const rx = allRx.find(r => r.prescription_id === rxId);
    if (!rx) return;

    const modalHtml = `
      <div class="modal-overlay active" id="rxPrintModal">
        <div class="modal-box" style="max-width: 750px;">
          <div class="no-print" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <h3 style="font-weight: 700;">Printable E-Prescription Document</h3>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-primary btn-sm" onclick="window.print()">🖨️ Print Now</button>
              <button onclick="document.getElementById('rxPrintModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
            </div>
          </div>

          <div class="prescription-paper">
            <div class="rx-header">
              <div>
                <h2 class="rx-title">HEALTH & FAMILY WELFARE DEPT, GOVT OF TAMIL NADU</h2>
                <p style="font-size: 0.85rem; color: #475569;">E-TELEMEDICINE CLINICAL PRESCRIPTION TICKET</p>
                <p style="font-size: 0.8rem; margin-top: 4px;"><strong>Issued By:</strong> ${rx.doctor_name}</p>
              </div>
              <div style="text-align: right;">
                <div class="rx-symbol">℞</div>
                <p style="font-size: 0.8rem;"><strong>Date:</strong> ${rx.date}</p>
                <p style="font-size: 0.8rem;"><strong>Rx ID:</strong> ${rx.prescription_id}</p>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 16px; background: #F8FAFC; padding: 10px; border-radius: 6px;">
              <div><strong>Patient ID:</strong> ${rx.patient_id}</div>
              <div><strong>Verification Code:</strong> <span style="font-family: monospace; color: var(--primary-600); font-weight:700;">${rx.verification_hash}</span></div>
            </div>

            <h4 style="font-size: 1rem; font-weight: 700; color: var(--primary-600); margin-bottom: 10px;">Prescribed Medications</h4>
            <table class="rx-table">
              <thead>
                <tr>
                  <th>Medicine Name</th>
                  <th>Dosage</th>
                  <th>Duration</th>
                  <th>Instructions</th>
                </tr>
              </thead>
              <tbody>
                ${rx.medicines.map(m => `
                  <tr>
                    <td><strong>${m.name}</strong></td>
                    <td>${m.dosage}</td>
                    <td>${m.duration}</td>
                    <td>${m.instructions}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>

            <div style="margin-top: 20px;">
              <p style="font-size: 0.85rem;"><strong>Special Doctor Notes:</strong> ${rx.special_notes || 'None'}</p>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 40px; border-top: 1px dashed #CBD5E1; padding-top: 20px;">
              <div class="rx-qr-placeholder">
                QR CODE<br>${rx.verification_hash}
              </div>
              <div style="text-align: center;">
                <p style="font-size: 0.85rem; font-weight: 700; color: var(--primary-600);">Digitally Verified & Signed</p>
                <p style="font-size: 0.75rem; color: #64748B;">TN Government Telemedicine Network</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }
}

window.anmPortal = new ANMPortal();
