/**
 * ChronosAI Real-Time Scanning & Dual-Factor Validation Loop
 */

class BiometricScannerController {
  constructor() {
    this.videoElement = document.getElementById("webcamVideo");
    this.canvasOverlay = document.getElementById("canvasOverlay");
    this.hiddenCanvas = document.createElement("canvas");
    this.ctxOverlay = this.canvasOverlay ? this.canvasOverlay.getContext("2d") : null;
    
    // UI Elements
    this.hudReticle = document.getElementById("hudReticle");
    this.hudStatusText = document.getElementById("hudStatusText");
    this.btnManualScan = document.getElementById("btnManualScan");
    this.chkAutoScan = document.getElementById("chkAutoScan");
    this.chkAudioFeedback = document.getElementById("chkAudioFeedback");
    
    // Telemetry Display Targets
    this.valFactor1Match = document.getElementById("valFactor1Match");
    this.barFactor1 = document.getElementById("barFactor1");
    this.valFactor2Live = document.getElementById("valFactor2Live");
    this.barFactor2 = document.getElementById("barFactor2");
    this.valTextureVar = document.getElementById("valTextureVar");
    this.badgeShiftVerdict = document.getElementById("badgeShiftVerdict");
    
    // Last Verified Profile Box
    this.cardLastIdentity = document.getElementById("cardLastIdentity");
    this.lastUserName = document.getElementById("lastUserName");
    this.lastUserId = document.getElementById("lastUserId");
    this.lastUserDept = document.getElementById("lastUserDept");
    this.lastUserTime = document.getElementById("lastUserTime");

    this.scanInterval = null;
    this.isProcessing = false;
    this.lastCheckinId = null;
    this.lastCheckinTime = 0;
    this.audioContext = null;

    this.init();
  }

  async init() {
    this.bindEvents();
    await this.setupCamera();
    this.startAutoScanLoop();
  }

  bindEvents() {
    if (this.btnManualScan) {
      this.btnManualScan.addEventListener("click", () => this.performBiometricScan(true));
    }

    if (this.chkAutoScan) {
      this.chkAutoScan.addEventListener("change", (e) => {
        if (e.target.checked) {
          this.startAutoScanLoop();
        } else {
          this.stopAutoScanLoop();
        }
      });
    }
  }

  // Web Audio Chime Synthesizer for Zero-Asset Production Sound Cues
  initAudioContext() {
    if (!this.audioContext) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioContext = new AudioContextClass();
      }
    }
  }

  playAudioFeedback(type = "success") {
    if (!this.chkAudioFeedback || !this.chkAudioFeedback.checked) return;
    try {
      this.initAudioContext();
      if (!this.audioContext) return;
      if (this.audioContext.state === "suspended") {
        this.audioContext.resume();
      }

      const now = this.audioContext.currentTime;
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.connect(gain);
      gain.connect(this.audioContext.destination);

      if (type === "success") {
        // High-pitched double confirmation chime
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, now); // D5
        osc.frequency.setValueAtTime(880, now + 0.1); // A5
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === "spoof") {
        // Low discord alert beep
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, now); // A3
        osc.frequency.setValueAtTime(146.83, now + 0.15); // D3
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.45);
      } else if (type === "warning") {
        // Mid neutral chime
        osc.type = "triangle";
        osc.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (e) {
      console.warn("Audio chime playback suppressed:", e);
    }
  }

  async setupCamera() {
    try {
      if (this.hudStatusText) {
        this.hudStatusText.textContent = i18n ? i18n.translate("scan.webcam_connecting") : "Initializing Optical Stream...";
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user"
        },
        audio: false
      });

      this.videoElement.srcObject = stream;
      
      await new Promise((resolve) => {
        this.videoElement.onloadedmetadata = () => {
          this.videoElement.play();
          if (this.canvasOverlay) {
            this.canvasOverlay.width = this.videoElement.videoWidth || 640;
            this.canvasOverlay.height = this.videoElement.videoHeight || 480;
          }
          this.hiddenCanvas.width = this.videoElement.videoWidth || 640;
          this.hiddenCanvas.height = this.videoElement.videoHeight || 480;
          resolve();
        };
      });

      if (this.hudStatusText) {
        this.hudStatusText.textContent = i18n ? i18n.translate("scan.hud_standby") : "READY FOR BIOMETRIC SCAN";
      }
    } catch (err) {
      console.error("Camera access error:", err);
      if (this.hudStatusText) {
        this.hudStatusText.textContent = i18n ? i18n.translate("scan.camera_permission_err") : "Camera access denied. Please grant permissions.";
      }
    }
  }

  startAutoScanLoop() {
    this.stopAutoScanLoop();
    this.scanInterval = setInterval(() => {
      if (this.chkAutoScan && this.chkAutoScan.checked) {
        this.performBiometricScan(false);
      }
    }, 2800);
  }

  stopAutoScanLoop() {
    if (this.scanInterval) {
      clearInterval(this.scanInterval);
      this.scanInterval = null;
    }
  }

  captureFrameAsBase64() {
    if (!this.videoElement || this.videoElement.readyState !== 4) return null;
    const ctx = this.hiddenCanvas.getContext("2d");
    ctx.drawImage(this.videoElement, 0, 0, this.hiddenCanvas.width, this.hiddenCanvas.height);
    return this.hiddenCanvas.toDataURL("image/jpeg", 0.82);
  }

  drawBoundingBox(bbox, isSpoof = false) {
    if (!this.ctxOverlay || !this.canvasOverlay) return;
    this.ctxOverlay.clearRect(0, 0, this.canvasOverlay.width, this.canvasOverlay.height);

    if (!bbox) return;

    this.ctxOverlay.strokeStyle = isSpoof ? "#EF4444" : "#10B981";
    this.ctxOverlay.lineWidth = 3;
    this.ctxOverlay.strokeRect(bbox.x, bbox.y, bbox.w, bbox.h);

    // Corner Accents
    const lineLen = 20;
    this.ctxOverlay.strokeStyle = isSpoof ? "#F87171" : "#34D399";
    this.ctxOverlay.lineWidth = 5;

    // Top-Left
    this.ctxOverlay.beginPath();
    this.ctxOverlay.moveTo(bbox.x, bbox.y + lineLen);
    this.ctxOverlay.lineTo(bbox.x, bbox.y);
    this.ctxOverlay.lineTo(bbox.x + lineLen, bbox.y);
    this.ctxOverlay.stroke();

    // Top-Right
    this.ctxOverlay.beginPath();
    this.ctxOverlay.moveTo(bbox.x + bbox.w - lineLen, bbox.y);
    this.ctxOverlay.lineTo(bbox.x + bbox.w, bbox.y);
    this.ctxOverlay.lineTo(bbox.x + bbox.w, bbox.y + lineLen);
    this.ctxOverlay.stroke();

    // Bottom-Left
    this.ctxOverlay.beginPath();
    this.ctxOverlay.moveTo(bbox.x, bbox.y + bbox.h - lineLen);
    this.ctxOverlay.lineTo(bbox.x, bbox.y + bbox.h);
    this.ctxOverlay.lineTo(bbox.x + lineLen, bbox.y + bbox.h);
    this.ctxOverlay.stroke();

    // Bottom-Right
    this.ctxOverlay.beginPath();
    this.ctxOverlay.moveTo(bbox.x + bbox.w - lineLen, bbox.y + bbox.h);
    this.ctxOverlay.lineTo(bbox.x + bbox.w, bbox.y + bbox.h);
    this.ctxOverlay.lineTo(bbox.x + bbox.w, bbox.y + bbox.h - lineLen);
    this.ctxOverlay.stroke();
  }

  async performBiometricScan(isManual = false) {
    if (this.isProcessing) return;

    const base64Data = this.captureFrameAsBase64();
    if (!base64Data) return;

    this.isProcessing = true;

    if (this.hudReticle) {
      this.hudReticle.className = "target-reticle active-scan";
    }
    if (this.hudStatusText) {
      this.hudStatusText.textContent = i18n ? i18n.translate("scan.hud_analyzing") : "ANALYZING DUAL-FACTOR SIGNALS...";
    }

    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64Data })
      });

      const result = await response.json();
      this.updateTelemetryAndFeedback(result);
    } catch (err) {
      console.error("Biometric scan request error:", err);
      if (this.hudStatusText) {
        this.hudStatusText.textContent = "SERVER COMMUNICATION ERROR";
      }
    } finally {
      this.isProcessing = false;
      setTimeout(() => {
        if (!this.isProcessing && this.hudReticle) {
          this.hudReticle.className = "target-reticle";
        }
      }, 1500);
    }
  }

  updateTelemetryAndFeedback(result) {
    if (!result.success || !result.face_detected) {
      if (this.ctxOverlay) this.ctxOverlay.clearRect(0, 0, this.canvasOverlay.width, this.canvasOverlay.height);
      if (this.hudStatusText) {
        this.hudStatusText.textContent = i18n ? i18n.translate("scan.hud_standby") : "READY FOR BIOMETRIC SCAN";
      }
      return;
    }

    const liveness = result.liveness || {};
    const rec = result.recognition || {};
    const shift = result.shift_compliance || {};

    const isSpoof = !liveness.is_live;
    const isRecognized = rec.is_recognized;

    // Draw visual bounding box
    this.drawBoundingBox(result.bounding_box, isSpoof);

    // Update Factor 1 (Match Score)
    const matchScore = rec.match_score ? Math.round(rec.match_score * 100) : 0;
    if (this.valFactor1Match) this.valFactor1Match.textContent = `${matchScore}%`;
    if (this.barFactor1) {
      this.barFactor1.style.width = `${matchScore}%`;
      this.barFactor1.className = isRecognized ? "progress-bar-fill fill-emerald" : "progress-bar-fill fill-amber";
    }

    // Update Factor 2 (Liveness Score)
    const liveScore = liveness.liveness_score ? Math.round(liveness.liveness_score * 100) : 0;
    if (this.valFactor2Live) this.valFactor2Live.textContent = `${liveScore}%`;
    if (this.barFactor2) {
      this.barFactor2.style.width = `${liveScore}%`;
      this.barFactor2.className = liveness.is_live ? "progress-bar-fill fill-emerald" : "progress-bar-fill fill-crimson";
    }

    // Texture Variance
    if (this.valTextureVar) {
      this.valTextureVar.textContent = liveness.texture_variance ? `${liveness.texture_variance} σ²` : "N/A";
    }

    // Update Shift Status Badge
    if (this.badgeShiftVerdict) {
      const status = shift.status || (isSpoof ? "SPOOF_REJECTED" : "ON_TIME");
      this.badgeShiftVerdict.textContent = status.replace("_", " ");
      if (status === "ON_TIME") {
        this.badgeShiftVerdict.className = "badge badge-ontime";
      } else if (status === "LATE" || status === "LATE_ARRIVAL") {
        this.badgeShiftVerdict.className = "badge badge-late";
      } else if (status === "SPOOF_REJECTED") {
        this.badgeShiftVerdict.className = "badge badge-spoof";
      } else {
        this.badgeShiftVerdict.className = "badge badge-early";
      }
    }

    // Feedback Routing
    if (isSpoof) {
      if (this.hudReticle) this.hudReticle.className = "target-reticle active-spoof";
      if (this.hudStatusText) {
        this.hudStatusText.textContent = i18n ? i18n.translate("scan.hud_spoof_alert") : "SECURITY ALERT: SPOOF DETECTED";
      }
      this.playAudioFeedback("spoof");
    } else if (isRecognized && rec.user) {
      if (this.hudReticle) this.hudReticle.className = "target-reticle active-scan";
      if (this.hudStatusText) {
        this.hudStatusText.textContent = `${i18n ? i18n.translate("scan.hud_verified") : "VERIFIED"}: ${rec.user.name}`;
      }

      // Play audio chime once per new attendance checkin
      const now = Date.now();
      if (this.lastCheckinId !== rec.user.id || (now - this.lastCheckinTime > 10000)) {
        this.playAudioFeedback("success");
        this.lastCheckinId = rec.user.id;
        this.lastCheckinTime = now;
      }

      // Update Verified Profile Card
      if (this.lastUserName) this.lastUserName.textContent = rec.user.name;
      if (this.lastUserId) this.lastUserId.textContent = rec.user.id;
      if (this.lastUserDept) this.lastUserDept.textContent = `${rec.user.dept} • ${rec.user.role}`;
      if (this.lastUserTime) this.lastUserTime.textContent = shift.timestamp || new Date().toLocaleTimeString();
    } else {
      if (this.hudStatusText) {
        this.hudStatusText.textContent = "UNRECOGNIZED IDENTITY - PLEASE ENROLL";
      }
      this.playAudioFeedback("warning");
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("webcamVideo")) {
    window.biometricScanner = new BiometricScannerController();
  }
});
