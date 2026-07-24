/**
 * Rural Patient Portal Controller
 * Telemedicine Access for Rural Healthcare in Tamil Nadu (PRD v1.0)
 */

class PatientPortal {
  constructor() {
    this.container = document.getElementById('patientPortalView');
  }

  render() {
    if (!this.container) return;
    const currentUser = window.authManager.getCurrentUser();
    const doctors = window.supabaseMock.getDoctors();
    const appointments = window.supabaseMock.getAppointments().filter(a => a.patient_name.includes("Kamala") || a.patient_id === "pt-101");
    const prescriptions = window.supabaseMock.getPrescriptionsForPatient("pt-101");

    this.container.innerHTML = `
      <!-- Welcome Banner -->
      <div class="card" style="background: linear-gradient(135deg, var(--primary-600) 0%, var(--accent-teal) 100%); color: #FFFFFF;">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
          <div>
            <h2 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 4px;" data-i18n="patientWelcome">Welcome, ${currentUser.name} (Kamala)</h2>
            <p style="font-size: 0.9rem; color: var(--accent-green);">Mapped Primary Health Centre: <strong>Dharmapuri Central PHC (Harur)</strong></p>
          </div>
          <button class="btn btn-accent btn-lg" onclick="patientPortal.openBookingModal()" data-i18n="btnBook">
            📅 Schedule Tele-Consultation
          </button>
        </div>
      </div>

      <div class="grid-2">
        <!-- Upcoming Appointments -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title" data-i18n="myAppointments">📅 My Upcoming Consultations</h3>
          </div>
          <div id="patientAppointmentsList">
            ${appointments.length === 0 ? '<p style="color: var(--text-muted);">No active upcoming consultations.</p>' : ''}
            ${appointments.map(apt => `
              <div style="background: rgba(0, 92, 83, 0.05); border-left: 4px solid var(--primary-500); padding: 14px; border-radius: 6px; margin-bottom: 12px;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                  <div>
                    <h4 style="font-weight: 700; color: var(--primary-600);">${apt.doctor_name}</h4>
                    <p style="font-size: 0.85rem; color: var(--text-muted);">${apt.doctor_specialty} • ${apt.scheduled_time}</p>
                    <p style="font-size: 0.85rem; margin-top: 6px;"><strong>Reason:</strong> ${apt.reason}</p>
                  </div>
                  <span class="badge badge-success">${apt.status}</span>
                </div>
                <div style="margin-top: 12px; display: flex; gap: 10px;">
                  <button class="btn btn-primary btn-sm" onclick="webrtcStudio.openStudio('${apt.appointment_id}', 'Patient')">
                    📹 Join Video Call
                  </button>
                  <button class="btn btn-secondary btn-sm" onclick="alert('SMS Reminder resent to 9876543210')">
                    🔔 SMS Reminder
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Available Specialist Doctors -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title" data-i18n="availableDoctors">👨‍⚕️ Available Specialist Doctors</h3>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            ${doctors.map(doc => `
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 1px solid #E2E8F0; border-radius: 8px;">
                <div>
                  <h4 style="font-weight: 700;">${doc.name}</h4>
                  <p style="font-size: 0.8rem; color: var(--primary-500); font-weight: 600;">${doc.specialty}</p>
                  <p style="font-size: 0.75rem; color: var(--text-muted);">${doc.qualifications}</p>
                </div>
                <button class="btn btn-secondary btn-sm" onclick="patientPortal.bookWithDoctor('${doc.user_id}', '${doc.name}')">
                  Book Slot
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Past Prescriptions & Medical History -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title" data-i18n="pastPrescriptions">📋 Past Visit History & E-Prescriptions</h3>
        </div>
        <div>
          ${prescriptions.length === 0 ? '<p style="color: var(--text-muted);">No past prescriptions found.</p>' : ''}
          ${prescriptions.map(rx => `
            <div style="border: 1px solid rgba(0, 92, 83, 0.2); border-radius: 8px; padding: 16px; margin-bottom: 12px; background: #FFFFFF;">
              <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #E2E8F0; padding-bottom: 10px; margin-bottom: 10px;">
                <div>
                  <h4 style="font-weight: 700; color: var(--primary-600);">${rx.doctor_name}</h4>
                  <p style="font-size: 0.8rem; color: var(--text-muted);">Date: ${rx.date} | Hash: ${rx.verification_hash}</p>
                </div>
                <button class="btn btn-primary btn-sm" onclick="anmPortal.printPrescription('${rx.prescription_id}')">
                  🖨️ View & Print Prescription
                </button>
              </div>
              <p style="font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Prescribed Medicines:</p>
              <ul style="padding-left: 20px; font-size: 0.85rem;">
                ${rx.medicines.map(m => `<li><strong>${m.name}</strong> - ${m.dosage} (${m.duration}) - <em>${m.instructions}</em></li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    window.i18n.updateDOM();
  }

  openBookingModal() {
    const doctors = window.supabaseMock.getDoctors();
    const modalHtml = `
      <div class="modal-overlay active" id="bookingModal">
        <div class="modal-box">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <h3 style="font-weight: 700; color: var(--primary-600);">Schedule Tele-Consultation</h3>
            <button onclick="document.getElementById('bookingModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
          </div>
          <form id="bookingForm" onsubmit="patientPortal.handleBookingSubmit(event)">
            <div class="form-group">
              <label class="form-label" data-i18n="selectSpecialty">Select Specialty & Doctor</label>
              <select class="form-control" id="aptDoctorSelect" required>
                ${doctors.map(d => `<option value="${d.user_id}">${d.name} (${d.specialty})</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Preferred Time Slot</label>
              <input type="text" class="form-control" value="Today, 02:00 PM" required id="aptTimeInput">
            </div>
            <div class="form-group">
              <label class="form-label" data-i18n="symptomPrompt">Describe your symptoms (Tamil or English)</label>
              <textarea class="form-control" rows="3" placeholder="e.g. Mild headache, chest pain, blood pressure check..." id="aptReasonInput" required></textarea>
            </div>
            <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 20px;">
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('bookingModal').remove()">Cancel</button>
              <button type="submit" class="btn btn-primary">Confirm Booking & Send SMS</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  bookWithDoctor(docId, docName) {
    this.openBookingModal();
    const sel = document.getElementById('aptDoctorSelect');
    if (sel) sel.value = docId;
  }

  async handleBookingSubmit(e) {
    e.preventDefault();
    const docId = document.getElementById('aptDoctorSelect').value;
    const time = document.getElementById('aptTimeInput').value;
    const reason = document.getElementById('aptReasonInput').value;

    const aptPayload = {
      patient_id: "pt-101",
      doctor_id: docId,
      phc_id: "phc-101",
      scheduled_time: time,
      mode: "video",
      reason: reason,
      status: "Scheduled",
      created_by: "Patient Self-Service"
    };

    // Insert into Supabase 'appointments' table if configured
    await window.supabaseClient.insertAppointment(aptPayload);

    window.supabaseMock.bookAppointment(aptPayload);

    const modal = document.getElementById('bookingModal');
    if (modal) modal.remove();
    alert("✅ Appointment successfully booked! SMS confirmation sent to 9876543210.");
    this.render();
  }
}

window.patientPortal = new PatientPortal();
