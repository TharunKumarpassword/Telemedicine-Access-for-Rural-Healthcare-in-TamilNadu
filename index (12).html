/**
 * Supabase Real API Client & Database Engine
 * Telemedicine Access for Rural Healthcare in Tamil Nadu
 */

class SupabaseClientManager {
  constructor() {
    this.storageUrlKey = 'tn_telemed_supabase_url';
    this.storageAnonKey = 'tn_telemed_supabase_anon_key';
    
    // Load existing credentials from localStorage or global defaults
    this.url = localStorage.getItem(this.storageUrlKey) || window.SUPABASE_URL || '';
    this.anonKey = localStorage.getItem(this.storageAnonKey) || window.SUPABASE_ANON_KEY || '';
    
    this.client = null;
    this.initClient();
  }

  initClient() {
    if (this.url && this.anonKey && window.supabase && typeof window.supabase.createClient === 'function') {
      try {
        this.client = window.supabase.createClient(this.url, this.anonKey);
        console.log("⚡ [Supabase API] Initialized successfully for:", this.url);
      } catch (err) {
        console.warn("⚠️ [Supabase API] Failed to initialize client:", err.message);
        this.client = null;
      }
    } else {
      this.client = null;
    }
  }

  isConfigured() {
    return !!(this.url && this.anonKey && this.client);
  }

  setCredentials(url, anonKey) {
    this.url = (url || '').trim();
    this.anonKey = (anonKey || '').trim();

    localStorage.setItem(this.storageUrlKey, this.url);
    localStorage.setItem(this.storageAnonKey, this.anonKey);

    this.initClient();
  }

  /**
   * Diagnostic logger helper
   */
  logErrorDiagnostics(actionName, tableName, error, payload = null) {
    console.group(`❌ [Supabase Error Diagnostics] Action: ${actionName} | Table: ${tableName}`);
    console.error("Error Object:", error);
    console.error("PostgREST Code:", error.code || 'N/A');
    console.error("Error Message:", error.message || 'N/A');
    console.error("Error Details:", error.details || 'N/A');
    console.error("Error Hint:", error.hint || 'N/A');
    if (payload) console.error("Attempted Payload:", payload);

    // RLS Policy Check (Code 42501)
    if (error.code === '42501' || (error.message && error.message.toLowerCase().includes('row-level security'))) {
      console.warn(`
=================== 🚨 SUPABASE RLS POLICY ERROR DETECTED 🚨 ===================
Row Level Security (RLS) is active on table '${tableName}' but no INSERT policy exists for the 'anon' role.

To resolve this issue, open your Supabase Dashboard -> SQL Editor and execute:

  ALTER TABLE ${tableName} ENABLE ROW LEVEL SECURITY;

  CREATE POLICY "Allow public insert to ${tableName}" 
  ON ${tableName} FOR INSERT 
  TO anon, authenticated 
  WITH CHECK (true);

  CREATE POLICY "Allow public select from ${tableName}" 
  ON ${tableName} FOR SELECT 
  TO anon, authenticated 
  USING (true);
=================================================================================
      `);
    }

    // Missing Table Error (Code 42P01)
    if (error.code === '42P01' || (error.message && error.message.toLowerCase().includes('does not exist'))) {
      console.warn(`
=================== 🚨 TABLE NOT FOUND ERROR 🚨 ===================
Table '${tableName}' does not exist in your Supabase database schema.
Please check your Supabase Dashboard -> Table Editor to confirm the table name (e.g. 'patients' or 'Patients').
====================================================================
      `);
    }

    // Missing Column Error (Code 42703)
    if (error.code === '42703') {
      console.warn(`
=================== 🚨 COLUMN MISMATCH ERROR 🚨 ===================
One or more columns in payload do not exist in table '${tableName}'.
Message: ${error.message}
Hint: ${error.hint || 'Check table schema for correct column names.'}

To fix all missing columns at once in Supabase Dashboard -> SQL Editor:
  ALTER TABLE public.${tableName} ADD COLUMN IF NOT EXISTS age INTEGER;
  ALTER TABLE public.${tableName} ADD COLUMN IF NOT EXISTS gender TEXT DEFAULT 'Unknown';
  ALTER TABLE public.${tableName} ADD COLUMN IF NOT EXISTS village TEXT DEFAULT '';
  ALTER TABLE public.${tableName} ADD COLUMN IF NOT EXISTS phone TEXT DEFAULT '';
  ALTER TABLE public.${tableName} ADD COLUMN IF NOT EXISTS phc_id TEXT;
  ALTER TABLE public.${tableName} ADD COLUMN IF NOT EXISTS emergency_contact TEXT DEFAULT '';
====================================================================
      `);
    }

    console.groupEnd();
  }

  // =========================================================================
  // PATIENTS CRUD OPERATIONS
  // =========================================================================

  /**
   * Insert patient record into Supabase 'patients' or 'Patients' table
   */
  /**
   * Insert patient record into Supabase 'patients' or 'Patients' table
   */
  async insertPatient(patientData) {
    console.log("📝 [Supabase API] Executing insertPatient...", patientData);

    if (!this.isConfigured()) {
      const msg = "Supabase credentials not configured. Click '⚡ Supabase Config' in the top header to set your Project URL & Anon Key.";
      console.warn("⚠️ " + msg);
      return { success: false, isFallback: true, error: msg };
    }

    // Table names to try (handles case sensitivity 'patients' vs 'Patients')
    const tableCandidates = ['patients', 'Patients'];
    
    // Primary payload matching full database schema
    const primaryPayload = {
      name: patientData.name || patientData.full_name || '',
      age: patientData.age !== undefined && patientData.age !== null && patientData.age !== '' ? parseInt(patientData.age, 10) : null,
      gender: patientData.gender || 'Unknown',
      village: patientData.village || patientData.address || '',
      phone: patientData.phone || '',
      phc_id: patientData.phc_id || null,
      emergency_contact: patientData.emergency_contact || patientData.phone || ''
    };

    // Core fallback payload if optional columns like phc_id/emergency_contact are absent in remote table
    const fallbackPayload = {
      name: primaryPayload.name,
      age: primaryPayload.age,
      gender: primaryPayload.gender,
      village: primaryPayload.village,
      phone: primaryPayload.phone
    };

    let lastError = null;

    for (const tableName of tableCandidates) {
      console.log(`📡 [Supabase API] Attempting insert into table: '${tableName}'...`);

      // Try 1: Primary payload with all schema columns
      const { data, error } = await this.client
        .from(tableName)
        .insert([primaryPayload])
        .select();

      if (!error) {
        console.log(`✅ [Supabase API] Patient inserted successfully into table '${tableName}':`, data);
        return { success: true, data: data, tableName: tableName };
      }

      lastError = error;
      this.logErrorDiagnostics('insertPatient', tableName, error, primaryPayload);

      // If column error (42703), retry with core fields fallback payload
      if (error.code === '42703') {
        console.warn(`⚠️ Column mismatch on '${tableName}'. Retrying with core fields payload...`);
        const { data: fbData, error: fbError } = await this.client
          .from(tableName)
          .insert([fallbackPayload])
          .select();

        if (!fbError) {
          console.log(`✅ [Supabase API] Patient inserted successfully with core fields into table '${tableName}':`, fbData);
          return { success: true, data: fbData, tableName: tableName };
        }
        lastError = fbError;
        this.logErrorDiagnostics('insertPatient (fallback)', tableName, fbError, fallbackPayload);
      }

      // If error is not a "table does not exist" error (42P01), break candidate loop
      if (error.code !== '42P01' && (!error.message || !error.message.includes('does not exist'))) {
        break;
      }
    }

    return {
      success: false,
      error: lastError ? (lastError.message || "Failed to insert into patients table.") : "Unknown database error",
      details: lastError
    };
  }

  /**
   * Fetch all patients from Supabase
   */
  async fetchPatients() {
    if (!this.isConfigured()) return { success: false, data: [] };

    const tableCandidates = ['patients', 'Patients'];
    for (const tableName of tableCandidates) {
      try {
        const { data, error } = await this.client.from(tableName).select('*');
        if (!error && data) {
          console.log(`✅ [Supabase API] Fetched ${data.length} patients from '${tableName}'`);
          return { success: true, data: data };
        }
      } catch (err) {
        // Continue to next candidate
      }
    }
    return { success: false, data: [] };
  }

  /**
   * Update patient record
   */
  async updatePatient(patientId, updateData) {
    if (!this.isConfigured()) return { success: false, error: "Not configured" };

    const tableCandidates = ['patients', 'Patients'];
    for (const tableName of tableCandidates) {
      // Try update with 'id' column
      const { data, error } = await this.client
        .from(tableName)
        .update(updateData)
        .eq('id', patientId)
        .select();

      if (!error && data && data.length > 0) return { success: true, data };

      // Try update with 'patient_id' column
      const res2 = await this.client
        .from(tableName)
        .update(updateData)
        .eq('patient_id', patientId)
        .select();

      if (!res2.error && res2.data && res2.data.length > 0) return { success: true, data: res2.data };
    }
    return { success: false, error: "Update failed" };
  }

  /**
   * Delete patient record
   */
  async deletePatient(patientId) {
    if (!this.isConfigured()) return { success: false, error: "Not configured" };

    const tableCandidates = ['patients', 'Patients'];
    for (const tableName of tableCandidates) {
      const { data, error } = await this.client
        .from(tableName)
        .delete()
        .eq('id', patientId);

      if (!error) return { success: true, data };
    }
    return { success: false, error: "Delete failed" };
  }

  // =========================================================================
  // APPOINTMENTS CRUD
  // =========================================================================

  async insertAppointment(aptData) {
    if (!this.isConfigured()) return { success: false, isFallback: true };

    const tableCandidates = ['appointments', 'Appointments'];
    for (const tableName of tableCandidates) {
      const { data, error } = await this.client.from(tableName).insert([aptData]).select();
      if (!error) {
        console.log(`✅ [Supabase API] Appointment inserted into '${tableName}':`, data);
        return { success: true, data };
      }
      this.logErrorDiagnostics('insertAppointment', tableName, error, aptData);
    }
    return { success: false, error: "Failed to insert appointment into Supabase" };
  }

  async fetchAppointments() {
    if (!this.isConfigured()) return { success: false, data: [] };
    const tableCandidates = ['appointments', 'Appointments'];
    for (const tableName of tableCandidates) {
      const { data, error } = await this.client.from(tableName).select('*');
      if (!error && data) return { success: true, data };
    }
    return { success: false, data: [] };
  }

  // =========================================================================
  // VITALS CRUD
  // =========================================================================

  async insertVitals(vitalsData) {
    if (!this.isConfigured()) return { success: false, isFallback: true };
    const tableCandidates = ['vitals', 'Vitals'];
    for (const tableName of tableCandidates) {
      const { data, error } = await this.client.from(tableName).insert([vitalsData]).select();
      if (!error) {
        console.log(`✅ [Supabase API] Vitals recorded in '${tableName}':`, data);
        return { success: true, data };
      }
      this.logErrorDiagnostics('insertVitals', tableName, error, vitalsData);
    }
    return { success: false, error: "Failed to record vitals" };
  }

  // =========================================================================
  // PRESCRIPTIONS CRUD
  // =========================================================================

  async insertPrescription(rxData) {
    if (!this.isConfigured()) return { success: false, isFallback: true };
    const tableCandidates = ['prescriptions', 'Prescriptions'];
    for (const tableName of tableCandidates) {
      const { data, error } = await this.client.from(tableName).insert([rxData]).select();
      if (!error) {
        console.log(`✅ [Supabase API] Prescription saved to '${tableName}':`, data);
        return { success: true, data };
      }
      this.logErrorDiagnostics('insertPrescription', tableName, error, rxData);
    }
    return { success: false, error: "Failed to save prescription" };
  }

  // =========================================================================
  // SETTINGS MODAL UI
  // =========================================================================

  openConfigModal() {
    const existing = document.getElementById('supabaseConfigModal');
    if (existing) existing.remove();

    const modalHtml = `
      <div class="modal-overlay active" id="supabaseConfigModal">
        <div class="modal-box" style="max-width: 540px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <h3 style="font-weight: 800; color: var(--primary-600); display: flex; align-items: center; gap: 8px;">
              <span>⚡</span> Supabase Project Connection
            </h3>
            <button onclick="document.getElementById('supabaseConfigModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
          </div>
          
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">
            Connect your live Supabase database. Registered patients are directly inserted into your <code>patients</code> or <code>Patients</code> table with live error diagnostics in your Browser Console (F12).
          </p>

          <form onsubmit="window.supabaseClient.handleConfigSubmit(event)">
            <div class="form-group">
              <label class="form-label">Supabase Project URL</label>
              <input type="url" class="form-control" id="sbProjectUrl" 
                     placeholder="https://xyzcompany.supabase.co" 
                     value="${this.url}" required>
              <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">Found in Supabase Dashboard &gt; Project Settings &gt; API</p>
            </div>

            <div class="form-group">
              <label class="form-label">Supabase Anon (Publishable) Key</label>
              <input type="text" class="form-control" id="sbAnonKey" 
                     placeholder="eyJhbGciOiJIUzI1NiIsInR5..." 
                     value="${this.anonKey}" required>
              <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">Project Public Anon Key ('anon' key)</p>
            </div>

            <div style="background: ${this.isConfigured() ? '#DEF7EC' : '#FEF3C7'}; border: 1px solid ${this.isConfigured() ? '#31C48D' : '#F59E0B'}; border-radius: 8px; padding: 12px; margin-bottom: 20px; font-size: 0.8rem;">
              <strong>Connection Status:</strong> ${this.isConfigured() ? '🟢 Connected & Client Initialized' : '🔴 Not Connected (Using local storage backup)'}
            </div>

            <div style="display: flex; gap: 12px; justify-content: flex-end;">
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('supabaseConfigModal').remove()">Close</button>
              <button type="submit" class="btn btn-primary">Save & Verify Connection</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  handleConfigSubmit(e) {
    e.preventDefault();
    const url = document.getElementById('sbProjectUrl').value;
    const anonKey = document.getElementById('sbAnonKey').value;
    
    this.setCredentials(url, anonKey);
    document.getElementById('supabaseConfigModal').remove();
    
    if (this.isConfigured()) {
      alert("✅ Supabase Credentials Saved & Client Connected!\nNew patient registrations will now be inserted into your Supabase 'patients' table.");
    } else {
      alert("⚠️ Saved credentials, but client initialization failed. Please check the browser console for details.");
    }
  }
}

// Global Singleton Instance
window.supabaseClient = new SupabaseClientManager();
