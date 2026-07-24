/**
 * WebRTC Video/Audio Tele-Consultation Studio Controller
 * Telemedicine Access for Rural Healthcare in Tamil Nadu (PRD v1.0)
 */

class WebRTCStudio {
  constructor() {
    this.isMuted = false;
    this.isVideoOff = false;
    this.isAudioOnly = false;
    this.callTimerInterval = null;
    this.callSeconds = 0;
  }

  openStudio(appointmentId, userRole = 'Doctor') {
    const appointments = window.supabaseMock.getAppointments();
    const apt = appointments.find(a => a.appointment_id === appointmentId) || appointments[0];

    const studioHtml = `
      <div class="modal-overlay active" id="webrtcStudioModal" style="padding: 10px;">
        <div class="modal-box" style="max-width: 1200px; width: 98%; padding: 0; background: #090D16; border-color: rgba(255,255,255,0.15);">
          
          <!-- Top Studio Bar -->
          <div style="background: #0F172A; color: #FFFFFF; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1);">
            <div style="display: flex; align-items: center; gap: 12px;">
              <span class="network-badge"><span class="network-dot" id="studioSignalDot"></span> Signal: <strong id="studioSignalText">4G (Adaptive 1.2 Mbps)</strong></span>
              <h3 style="font-size: 1.1rem; font-weight: 700; color: #F8FAFC;">
                📹 Tele-Consultation: ${apt.patient_name} & ${apt.doctor_name}
              </h3>
            </div>
            <div style="display: flex; align-items: center; gap: 16px;">
              <span style="font-family: monospace; font-size: 1rem; color: var(--accent-gold); font-weight: 700;" id="callTimer">00:00</span>
              <button onclick="webrtcStudio.endCall()" class="btn btn-danger btn-sm">End Call</button>
            </div>
          </div>

          <!-- Studio Body: Video Grid & Side Drawer -->
          <div style="display: grid; grid-template-columns: 3fr 1fr; height: 560px;">
            
            <!-- Video Grid Container -->
            <div style="background: #090D16; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
              
              <!-- Audio-Only Warning Banner -->
              <div id="audioOnlyBanner" style="display: none; background: var(--accent-gold); color: #000000; padding: 8px 16px; border-radius: 6px; font-weight: 700; font-size: 0.85rem; margin-bottom: 12px; text-align: center;">
                📶 Low Bandwidth Mode Active: WebRTC switched to Audio-Only fallback (150 kbps)
              </div>

              <!-- Main Video Grid -->
              <div class="video-grid" id="mainVideoGrid">
                <!-- Doctor / Remote Feed -->
                <div class="video-box" id="doctorVideoBox">
                  <div class="video-placeholder" id="remotePlaceholder">
                    <div style="width: 80px; height: 80px; border-radius: 50%; background: var(--primary-500); display: flex; align-items: center; justify-content: center; font-size: 2rem; color: #FFF; font-weight: 700;">
                      ${apt.doctor_name.charAt(4) || 'D'}
                    </div>
                    <p style="font-weight: 600;">${apt.doctor_name}</p>
                    <span class="badge badge-success">Live WebRTC Feed (Connected)</span>
                  </div>
                  <div class="video-label">${apt.doctor_name} (${apt.doctor_specialty})</div>
                </div>

                <!-- Patient Feed (Small Picture in Picture) -->
                <div class="video-box" id="patientVideoBox">
                  <div class="video-placeholder" id="localPlaceholder">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: var(--secondary-500); display: flex; align-items: center; justify-content: center; font-size: 1.2rem; color: #FFF;">
                      ${apt.patient_name.charAt(0)}
                    </div>
                    <p style="font-size: 0.8rem;">${apt.patient_name} (PHC Kiosk)</p>
                  </div>
                  <div class="video-label">Patient: ${apt.patient_name}</div>
                </div>
              </div>

              <!-- In-Call Action Control Bar -->
              <div class="call-controls-bar">
                <div style="display: flex; gap: 10px;">
                  <button class="btn-call-action ${this.isMuted ? 'off' : ''}" id="btnMute" onclick="webrtcStudio.toggleMute()" title="Mute/Unmute Mic">
                    🎤
                  </button>
                  <button class="btn-call-action ${this.isVideoOff ? 'off' : ''}" id="btnVideo" onclick="webrtcStudio.toggleVideo()" title="Camera On/Off">
                    📹
                  </button>
                  <button class="btn-call-action ${this.isAudioOnly ? 'off' : ''}" id="btnAudioOnly" onclick="webrtcStudio.toggleAudioOnly()" title="Toggle Low-Bandwidth Audio Fallback">
                    📶
                  </button>
                </div>

                <div style="color: #94A3B8; font-size: 0.85rem;">
                  Encrypted Peer-to-Peer TLS 1.3 | TURN Relay Enabled
                </div>

                <button class="btn btn-danger btn-lg end-call" onclick="webrtcStudio.endCall()">
                  📞 End
                </button>
              </div>
            </div>

            <!-- Side Chat & Vitals Panel -->
            <div class="chat-drawer">
              <div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px; margin-bottom: 10px;">
                <h4 style="font-size: 0.95rem; font-weight: 700;" data-i18n="inCallChat">💬 In-Call Clinical Chat</h4>
                <p style="font-size: 0.75rem; color: #94A3B8;">Share dosage details in English / Tamil</p>
              </div>

              <div class="chat-messages" id="chatMessagesBox">
                <div class="chat-bubble received">
                  <strong>Devi (ANM):</strong> Hello Doctor. Patient Kamala is present here. BP reading is 142/92.
                </div>
                <div class="chat-bubble sent">
                  <strong>Dr. Suresh:</strong> Hello Devi & Kamala. I am reviewing the vitals now.
                </div>
              </div>

              <!-- Chat Input Box -->
              <form onsubmit="webrtcStudio.sendChatMessage(event)" style="display: flex; gap: 6px; margin-top: 10px;">
                <input type="text" id="chatInput" class="form-control" placeholder="Type message..." style="min-height: 38px; font-size: 0.85rem; background: #0F172A; color: #FFF; border-color: #334155;" required>
                <button type="submit" class="btn btn-primary btn-sm">Send</button>
              </form>
            </div>

          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', studioHtml);
    this.startTimer();
    window.supabaseMock.logAudit(userRole, "START_WEBRTC_CONSULTATION", `Apt ID: ${appointmentId}`);

    // If global low-bandwidth mode is on, auto activate audio-only
    if (document.body.classList.contains('low-bandwidth-mode')) {
      this.toggleAudioOnly(true);
    }
  }

  startTimer() {
    this.callSeconds = 0;
    this.callTimerInterval = setInterval(() => {
      this.callSeconds++;
      const mins = String(Math.floor(this.callSeconds / 60)).padStart(2, '0');
      const secs = String(this.callSeconds % 60).padStart(2, '0');
      const el = document.getElementById('callTimer');
      if (el) el.textContent = `${mins}:${secs}`;
    }, 1000);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    const btn = document.getElementById('btnMute');
    if (btn) btn.classList.toggle('off', this.isMuted);
  }

  toggleVideo() {
    this.isVideoOff = !this.isVideoOff;
    const btn = document.getElementById('btnVideo');
    if (btn) btn.classList.toggle('off', this.isVideoOff);
    const box = document.getElementById('doctorVideoBox');
    if (box) box.style.opacity = this.isVideoOff ? '0.3' : '1';
  }

  toggleAudioOnly(forceState) {
    this.isAudioOnly = forceState !== undefined ? forceState : !this.isAudioOnly;
    const banner = document.getElementById('audioOnlyBanner');
    const signalDot = document.getElementById('studioSignalDot');
    const signalText = document.getElementById('studioSignalText');
    const btn = document.getElementById('btnAudioOnly');

    if (this.isAudioOnly) {
      if (banner) banner.style.display = 'block';
      if (signalDot) signalDot.className = 'network-dot low';
      if (signalText) signalText.textContent = '2G (150 kbps Audio-Only)';
      if (btn) btn.classList.add('off');
    } else {
      if (banner) banner.style.display = 'none';
      if (signalDot) signalDot.className = 'network-dot';
      if (signalText) signalText.textContent = '4G (Adaptive 1.2 Mbps)';
      if (btn) btn.classList.remove('off');
    }
  }

  sendChatMessage(e) {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    const box = document.getElementById('chatMessagesBox');
    if (!input || !input.value.trim()) return;

    const user = window.authManager.getCurrentUser();
    const msgHtml = `
      <div class="chat-bubble sent">
        <strong>${user.name}:</strong> ${input.value}
      </div>
    `;
    box.insertAdjacentHTML('beforeend', msgHtml);
    box.scrollTop = box.scrollHeight;
    input.value = '';
  }

  endCall() {
    if (this.callTimerInterval) clearInterval(this.callTimerInterval);
    const modal = document.getElementById('webrtcStudioModal');
    if (modal) modal.remove();
    window.supabaseMock.logAudit(window.authManager.getCurrentUser().name, "END_WEBRTC_CONSULTATION", `Duration: ${this.callSeconds}s`);
    alert(`📞 Call ended. Total consultation duration: ${Math.floor(this.callSeconds / 60)}m ${this.callSeconds % 60}s.`);
  }
}

window.webrtcStudio = new WebRTCStudio();
