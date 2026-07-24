/**
 * District Health Administrator & System Admin Portal Controller
 * Telemedicine Access for Rural Healthcare in Tamil Nadu (PRD v1.0)
 */

class AdminPortal {
  constructor() {
    this.container = document.getElementById('adminPortalView');
  }

  render() {
    if (!this.container) return;
    const phcs = window.supabaseMock.getPHCs();
    const doctors = window.supabaseMock.getDoctors();
    const auditLogs = window.supabaseMock.getAuditLogs();

    this.container.innerHTML = `
      <!-- Admin Header Banner -->
      <div class="card" style="background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%); color: #FFFFFF; border: 1px solid var(--accent-gold);">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          <div>
            <span class="badge badge-accent" style="margin-bottom: 6px;">DISTRICT HEALTH ADMINISTRATION</span>
            <h2 style="font-size: 1.4rem; font-weight: 700;" data-i18n="adminTitle">Dharmapuri District Telemedicine Command Centre</h2>
            <p style="font-size: 0.85rem; color: #CBD5E1;">Directorate of Public Health & Preventive Medicine, Govt. of Tamil Nadu</p>
          </div>
          <button class="btn btn-accent btn-sm" onclick="alert('Exporting District Telemedicine Compliance Report (CSV/PDF)...')">
            📥 Export Government Report (PDF/CSV)
          </button>
        </div>
      </div>

      <!-- KPI Summary Stat Cards -->
      <div class="grid-4">
        <div class="card" style="border-left: 4px solid var(--primary-500);">
          <div style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;" data-i18n="totalConsultations">Total Tele-Consultations</div>
          <div style="font-size: 2.2rem; font-weight: 800; color: var(--primary-600);">1,428</div>
          <div style="font-size: 0.75rem; color: var(--success-500); font-weight: 600;">↑ 18% from last month</div>
        </div>

        <div class="card" style="border-left: 4px solid var(--accent-green);">
          <div style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;" data-i18n="activePHCs">Active Rural PHCs</div>
          <div style="font-size: 2.2rem; font-weight: 800; color: var(--primary-600);">${phcs.length}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">Phase 1 Pilot Coverage</div>
        </div>

        <div class="card" style="border-left: 4px solid var(--accent-gold);">
          <div style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">Specialist Doctors Empaneled</div>
          <div style="font-size: 2.2rem; font-weight: 800; color: var(--primary-600);">${doctors.length}</div>
          <div style="font-size: 0.75rem; color: var(--success-500); font-weight: 600;">100% Verified</div>
        </div>

        <div class="card" style="border-left: 4px solid var(--info-500);">
          <div style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">Unnecessary Travel Saved</div>
          <div style="font-size: 2.2rem; font-weight: 800; color: var(--primary-600);">34.2%</div>
          <div style="font-size: 0.75rem; color: var(--success-500); font-weight: 600;">Target PRD: ≥30% Achieved</div>
        </div>
      </div>

      <div class="grid-2">
        <!-- Master PHC Network Status -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🏥 Mapped Primary Health Centres (PHCs)</h3>
            <button class="btn btn-secondary btn-sm" onclick="alert('Adding new PHC Master Entry...')">+ Add PHC</button>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th>PHC Name</th>
                <th>District / Taluk</th>
                <th>Status</th>
                <th>Contact</th>
              </tr>
            </thead>
            <tbody>
              ${phcs.map(p => `
                <tr>
                  <td><strong>${p.name}</strong></td>
                  <td>${p.district} (${p.taluk})</td>
                  <td><span class="badge badge-success">Online (4G Kiosk)</span></td>
                  <td>${p.contact}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <!-- Doctor Onboarding & Credential Verification -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">👨‍⚕️ Empaneled Specialist Doctors</h3>
            <button class="btn btn-primary btn-sm" onclick="alert('Launching Doctor Onboarding Workflow...')">+ Onboard Doctor</button>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th>Doctor Name</th>
                <th>Specialty</th>
                <th>Qualifications</th>
                <th>Verification</th>
              </tr>
            </thead>
            <tbody>
              ${doctors.map(d => `
                <tr>
                  <td><strong>${d.name}</strong></td>
                  <td><span class="badge badge-info">${d.specialty}</span></td>
                  <td style="font-size: 0.8rem;">${d.qualifications}</td>
                  <td><span class="badge badge-success">Verified</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- DPDP Act Compliance & Security Audit Log -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title" data-i18n="dpdpAuditLog">🔒 DPDP Act 2023 Compliance & Security Audit Trail</h3>
          <span class="badge badge-accent">Immutable Postgres Log</span>
        </div>
        <div style="overflow-x: auto;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Log ID</th>
                <th>Actor / User</th>
                <th>Action Type</th>
                <th>Resource Accessed</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              ${auditLogs.map(log => `
                <tr>
                  <td style="font-family: monospace; font-size: 0.8rem;">${log.log_id}</td>
                  <td><strong>${log.actor}</strong></td>
                  <td><span class="badge badge-info">${log.action}</span></td>
                  <td>${log.resource}</td>
                  <td style="font-size: 0.8rem; color: var(--text-muted);">${log.timestamp}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    window.i18n.updateDOM();
  }
}

window.adminPortal = new AdminPortal();
