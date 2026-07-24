/**
 * Supabase Data & Auth Service Mock (PostgreSQL Schema & RLS Simulation)
 * Tamil Nadu Telemedicine Access Platform (PRD v1.0)
 */

class SupabaseMockStore {
  constructor() {
    this.storageKey = 'tn_telemed_db_v1';
    this.initDatabase();
  }

  initDatabase() {
    const existing = localStorage.getItem(this.storageKey);
    if (existing) {
      this.db = JSON.parse(existing);
    } else {
      this.db = this.getInitialSeedData();
      this.saveDB();
    }
  }

  saveDB() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.db));
  }

  getInitialSeedData() {
    return {
      phcs: [
        { phc_id: "phc-101", name: "Dharmapuri Central PHC", district: "Dharmapuri", taluk: "Harur", contact: "+91 4346 220100" },
        { phc_id: "phc-102", name: "Pennagaram Sub-Centre", district: "Dharmapuri", taluk: "Pennagaram", contact: "+91 4346 220101" },
        { phc_id: "phc-103", name: "Omalur Primary Health Centre", district: "Salem", taluk: "Omalur", contact: "+91 427 234100" },
        { phc_id: "phc-104", name: "Kumbakonam Rural PHC", district: "Thanjavur", taluk: "Kumbakonam", contact: "+91 435 240100" },
        { phc_id: "phc-105", name: "Valparai Tribal Sub-Centre", district: "Coimbatore", taluk: "Valparai", contact: "+91 422 250100" }
      ],

      users: [
        { user_id: "usr-p1", name: "Kamala", role: "Patient", phone: "9876543210", email: "kamala@rural.tn", lang: "ta" },
        { user_id: "usr-p2", name: "Arumugam", role: "Patient", phone: "9876543211", email: "arumugam@rural.tn", lang: "ta" },
        { user_id: "usr-p3", name: "Meena", role: "Patient", phone: "9876543212", email: "meena@rural.tn", lang: "ta" },
        { user_id: "usr-anm1", name: "Devi (ANM Nurse)", role: "HealthWorker", phone: "9123456789", email: "devi.vhn@phc.tn.gov.in", phc_id: "phc-101" },
        { user_id: "usr-doc1", name: "Dr. Suresh, MD", role: "Doctor", phone: "9443322110", email: "dr.suresh@tnhealth.gov.in", specialty: "Cardiology", qualifications: "MD (Cardio), MMC Chennai", languages: ["Tamil", "English"] },
        { user_id: "usr-doc2", name: "Dr. Anitha, DGO", role: "Doctor", phone: "9443322111", email: "dr.anitha@tnhealth.gov.in", specialty: "Gynecology", qualifications: "MS (OBG), GMC Coimbatore", languages: ["Tamil", "English"] },
        { user_id: "usr-doc3", name: "Dr. Vikram, MBBS", role: "Doctor", phone: "9443322112", email: "dr.vikram@tnhealth.gov.in", specialty: "General Medicine", qualifications: "MBBS, Govt Stanley College", languages: ["Tamil", "English"] },
        { user_id: "usr-admin1", name: "Thiru K. Rajan (DHO)", role: "Admin", phone: "9944001122", email: "dho.dharmapuri@tnhealth.gov.in" }
      ],

      patient_profiles: [
        { patient_id: "pt-101", user_id: "usr-p1", age: 45, gender: "Female", village: "Nallampalli", phc_id: "phc-101", emergency_contact: "9876543210" },
        { patient_id: "pt-102", user_id: "usr-p2", age: 62, gender: "Male", village: "Omalur", phc_id: "phc-103", emergency_contact: "9876543211" },
        { patient_id: "pt-103", user_id: "usr-p3", age: 28, gender: "Female", village: "Kumbakonam", phc_id: "phc-104", emergency_contact: "9876543212" }
      ],

      vitals: [
        { vitals_id: "vit-1", patient_id: "pt-101", bp_systolic: 142, bp_diastolic: 92, sugar: 185, temp: 98.4, weight: 64, recorded_by: "usr-anm1", recorded_at: "2026-07-20 09:30" },
        { vitals_id: "vit-2", patient_id: "pt-102", bp_systolic: 150, bp_diastolic: 96, sugar: 210, temp: 99.1, weight: 70, recorded_by: "usr-anm1", recorded_at: "2026-07-19 14:15" }
      ],

      appointments: [
        {
          appointment_id: "apt-201",
          patient_id: "pt-101",
          doctor_id: "usr-doc1",
          phc_id: "phc-101",
          scheduled_time: "Today, 10:30 AM",
          mode: "video",
          status: "Scheduled",
          reason: "Chest discomfort and high blood pressure follow-up",
          created_by: "usr-anm1"
        },
        {
          appointment_id: "apt-202",
          patient_id: "pt-102",
          doctor_id: "usr-doc3",
          phc_id: "phc-103",
          scheduled_time: "Today, 11:15 AM",
          mode: "video",
          status: "Scheduled",
          reason: "Uncontrolled diabetes and fatigue",
          created_by: "usr-anm1"
        }
      ],

      consultations: [
        {
          consultation_id: "con-301",
          appointment_id: "apt-199",
          patient_id: "pt-101",
          doctor_id: "usr-doc1",
          start_time: "2026-07-10 10:00",
          end_time: "2026-07-10 10:14",
          notes: "Patient advised to reduce salt intake and continue BP medication.",
          referral_flag: false
        }
      ],

      prescriptions: [
        {
          prescription_id: "rx-401",
          consultation_id: "con-301",
          patient_id: "pt-101",
          doctor_name: "Dr. Suresh, MD (Cardiology)",
          date: "2026-07-10",
          medicines: [
            { name: "Amlodipine 5mg (அம்லோடிபைன்)", dosage: "1-0-0 (Morning)", duration: "30 Days", instructions: "After food" },
            { name: "Metformin 500mg (மெட்ஃபார்மின்)", dosage: "1-0-1 (Morning & Night)", duration: "30 Days", instructions: "Before food" }
          ],
          special_notes: "Follow up after 30 days at PHC for BP check.",
          verification_hash: "TN-RX-2026-9871"
        }
      ],

      audit_logs: [
        { log_id: "log-1", actor: "Devi (ANM)", action: "CREATE_PATIENT_RECORD", resource: "Kamala (pt-101)", timestamp: "2026-07-20 09:30:12" },
        { log_id: "log-2", actor: "Dr. Suresh", action: "ACCESS_EHR_RECORD", resource: "pt-101 Vitals & History", timestamp: "2026-07-20 09:45:00" },
        { log_id: "log-3", actor: "System Auth", action: "DPDP_CONSENT_VERIFIED", resource: "Mobile OTP Auth Verified (9876543210)", timestamp: "2026-07-20 09:30:05" }
      ]
    };
  }

  // --- API HELPER METHODS ---

  async syncWithSupabase() {
    if (window.supabaseClient && window.supabaseClient.isConfigured()) {
      try {
        const res = await window.supabaseClient.fetchPatients();
        if (res.success && Array.isArray(res.data) && res.data.length > 0) {
          res.data.forEach(sbPt => {
            const exists = this.db.patient_profiles.some(p => p.patient_id === sbPt.id || p.phone === sbPt.phone);
            if (!exists) {
              const uId = "usr-sb-" + (sbPt.id || Date.now());
              const pId = "pt-sb-" + (sbPt.id || Date.now());
              this.db.users.push({
                user_id: uId,
                name: sbPt.name || sbPt.full_name || 'Village Patient',
                role: 'Patient',
                phone: sbPt.phone || '9876543210',
                email: 'patient@rural.tn'
              });
              this.db.patient_profiles.push({
                patient_id: pId,
                user_id: uId,
                age: sbPt.age || 40,
                gender: sbPt.gender || 'Unknown',
                village: sbPt.village || sbPt.address || 'Rural PHC',
                phc_id: sbPt.phc_id || 'phc-101',
                emergency_contact: sbPt.emergency_contact || sbPt.phone || ''
              });
            }
          });
          this.saveDB();
        }
      } catch (err) {
        console.warn("⚠️ Failed to auto-sync with Supabase:", err);
      }
    }
  }

  getPHCs() { return this.db.phcs; }
  getUsers() { return this.db.users; }
  getPatients() {
    return this.db.patient_profiles.map(pt => {
      const usr = this.db.users.find(u => u.user_id === pt.user_id) || {};
      const phc = this.db.phcs.find(p => p.phc_id === pt.phc_id) || {};
      const vit = this.db.vitals.filter(v => v.patient_id === pt.patient_id).pop() || {};
      return { ...pt, name: usr.name, phone: usr.phone, phc_name: phc.name, latest_vitals: vit };
    });
  }

  getDoctors() {
    return this.db.users.filter(u => u.role === 'Doctor');
  }

  getAppointments() {
    return this.db.appointments.map(apt => {
      const patient = this.getPatients().find(p => p.patient_id === apt.patient_id) || {};
      const doctor = this.db.users.find(u => u.user_id === apt.doctor_id) || {};
      return { ...apt, patient_name: patient.name, patient_age: patient.age, patient_gender: patient.gender, doctor_name: doctor.name, doctor_specialty: doctor.specialty, latest_vitals: patient.latest_vitals };
    });
  }

  addPatient(patientData, userPhone, userName) {
    const userId = "usr-" + Date.now();
    const patientId = "pt-" + Date.now();

    this.db.users.push({ user_id: userId, name: userName, role: "Patient", phone: userPhone, email: `${userName.toLowerCase()}@rural.tn`, lang: "ta" });
    const newPt = { patient_id: patientId, user_id: userId, age: patientData.age, gender: patientData.gender, village: patientData.village, phc_id: patientData.phc_id, emergency_contact: userPhone };
    this.db.patient_profiles.push(newPt);

    const sbStatus = window.supabaseClient && window.supabaseClient.isConfigured() ? 'Live Supabase Sync' : 'Local Backup';
    this.logAudit("HealthWorker", "REGISTER_NEW_PATIENT", `${userName} (${patientId}) | ${sbStatus}`);
    this.saveDB();
    return patientId;
  }

  async recordVitals(vitalsData) {
    const vitId = "vit-" + Date.now();
    const newVit = { vitals_id: vitId, ...vitalsData, recorded_at: new Date().toLocaleString() };
    this.db.vitals.push(newVit);

    if (window.supabaseClient) {
      await window.supabaseClient.insertVitals(newVit);
    }

    this.logAudit("HealthWorker", "RECORD_VITALS", `Patient ID: ${vitalsData.patient_id}`);
    this.saveDB();
    return vitId;
  }

  bookAppointment(aptData) {
    const aptId = "apt-" + Date.now();
    const newApt = { appointment_id: aptId, ...aptData, status: "Scheduled" };
    this.db.appointments.push(newApt);
    this.logAudit(aptData.created_by, "BOOK_APPOINTMENT", `Apt ID: ${aptId}`);
    this.saveDB();
    return aptId;
  }

  createPrescription(rxData) {
    const rxId = "rx-" + Date.now();
    const newRx = { prescription_id: rxId, ...rxData, date: new Date().toLocaleDateString(), verification_hash: "TN-RX-" + Math.floor(1000 + Math.random() * 9000) };
    this.db.prescriptions.push(newRx);
    
    // Update appointment status to completed
    const apt = this.db.appointments.find(a => a.patient_id === rxData.patient_id && a.status === 'Scheduled');
    if (apt) apt.status = "Completed";

    this.logAudit("Doctor", "ISSUE_E_PRESCRIPTION", `Rx ID: ${rxId} for Patient: ${rxData.patient_id}`);
    this.saveDB();
    return newRx;
  }

  getPrescriptionsForPatient(patientId) {
    return this.db.prescriptions.filter(rx => rx.patient_id === patientId);
  }

  getAuditLogs() {
    return this.db.audit_logs;
  }

  logAudit(actor, action, resource) {
    this.db.audit_logs.unshift({
      log_id: "log-" + Date.now(),
      actor: actor,
      action: action,
      resource: resource,
      timestamp: new Date().toLocaleString()
    });
  }
}

window.supabaseMock = new SupabaseMockStore();
