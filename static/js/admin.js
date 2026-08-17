/**
 * ChronosAI Admin Node, Roster Management & Biometric Enrollment
 */

class AdminRosterController {
  constructor() {
    this.tableBody = document.getElementById("attendanceTableBody");
    this.searchInput = document.getElementById("searchFilterInput");
    this.statusFilter = document.getElementById("statusFilterSelect");
    this.btnExportCSV = document.getElementById("btnExportCSV");
    this.btnExportJSON = document.getElementById("btnExportJSON");
    
    // Modal Components
    this.modalEnroll = document.getElementById("modalEnrollUser");
    this.btnOpenEnroll = document.getElementById("btnOpenEnrollModal");
    this.btnCloseEnroll = document.getElementById("btnCloseEnrollModal");
    this.btnCancelEnroll = document.getElementById("btnCancelEnrollModal");
    this.formEnroll = document.getElementById("formEnrollUser");
    
    // Enrollment Camera Elements
    this.enrollVideo = document.getElementById("enrollWebcam");
    this.enrollCanvas = document.createElement("canvas");
    this.btnCaptureFace = document.getElementById("btnCaptureEnrollFace");
    this.enrollPreviewImg = document.getElementById("enrollPreviewImg");
    this.inputFaceBase64 = document.getElementById("inputFaceBase64");
    this.fileUploadInput = document.getElementById("filePhotoUpload");
    
    this.enrollStream = null;
    this.allLogs = [];

    this.init();
  }

  init() {
    this.bindEvents();
    this.fetchAttendanceLogs();
  }

  bindEvents() {
    if (this.searchInput) {
      this.searchInput.addEventListener("input", () => this.applyFilters());
    }
    if (this.statusFilter) {
      this.statusFilter.addEventListener("change", () => this.applyFilters());
    }
    if (this.btnExportCSV) {
      this.btnExportCSV.addEventListener("click", () => this.exportCSV());
    }
    if (this.btnExportJSON) {
      this.btnExportJSON.addEventListener("click", () => this.exportJSON());
    }

    // Modal Triggers
    if (this.btnOpenEnroll) {
      this.btnOpenEnroll.addEventListener("click", () => this.openEnrollModal());
    }
    if (this.btnCloseEnroll) {
      this.btnCloseEnroll.addEventListener("click", () => this.closeEnrollModal());
    }
    if (this.btnCancelEnroll) {
      this.btnCancelEnroll.addEventListener("click", () => this.closeEnrollModal());
    }

    if (this.btnCaptureFace) {
      this.btnCaptureFace.addEventListener("click", () => this.captureEnrollSnapshot());
    }

    if (this.fileUploadInput) {
      this.fileUploadInput.addEventListener("change", (e) => this.handleFileUpload(e));
    }

    if (this.formEnroll) {
      this.formEnroll.addEventListener("submit", (e) => this.handleEnrollSubmit(e));
    }
  }

  async fetchAttendanceLogs() {
    try {
      const res = await fetch("/api/logs");
      const data = await res.json();
      if (data.success && Array.isArray(data.logs)) {
        this.allLogs = data.logs;
        this.renderTable(this.allLogs);
      }
    } catch (err) {
      console.error("Failed to fetch logs:", err);
    }
  }

  applyFilters() {
    const query = (this.searchInput ? this.searchInput.value.toLowerCase() : "").trim();
    const filter = (this.statusFilter ? this.statusFilter.value : "ALL").toUpperCase();

    const filtered = this.allLogs.filter((log) => {
      const matchQuery =
        !query ||
        (log.user_name && log.user_name.toLowerCase().includes(query)) ||
        (log.user_id && log.user_id.toLowerCase().includes(query)) ||
        (log.department && log.department.toLowerCase().includes(query));

      const matchStatus =
        filter === "ALL" ||
        (log.status_tag && log.status_tag.toUpperCase() === filter);

      return matchQuery && matchStatus;
    });

    this.renderTable(filtered);
  }

  renderTable(logs) {
    if (!this.tableBody) return;
    this.tableBody.innerHTML = "";

    if (logs.length === 0) {
      this.tableBody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 2rem; color: var(--text-muted);">
            No attendance audit records found matching the active criteria.
          </td>
        </tr>
      `;
      return;
    }

    logs.forEach((log) => {
      const tr = document.createElement("tr");

      let badgeClass = "badge-ontime";
      const status = (log.status_tag || "ON_TIME").toUpperCase();
      if (status === "LATE" || status === "LATE_ARRIVAL") badgeClass = "badge-late";
      else if (status === "SPOOF_REJECTED") badgeClass = "badge-spoof";
      else if (status === "EARLY_CHECKIN") badgeClass = "badge-early";

      const simPct = Math.round((log.similarity_score || 0) * 100);
      const livePct = Math.round((log.liveness_score || 0) * 100);

      tr.innerHTML = `
        <td class="font-mono text-secondary">${log.timestamp}</td>
        <td>
          <div style="font-weight: 600; color: var(--text-primary);">${log.user_name || "Unknown"}</div>
          <div class="font-mono text-muted" style="font-size: 0.75rem;">${log.user_id || "N/A"}</div>
        </td>
        <td>${log.department || "Operations"}</td>
        <td class="font-mono">${simPct}%</td>
        <td class="font-mono ${log.is_live ? 'text-emerald' : 'text-crimson'}">${livePct}% ${log.is_live ? '✓' : '✗'}</td>
        <td><span class="badge ${badgeClass}">${status.replace("_", " ")}</span></td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="window.adminController.deleteLog('${log.id}')" title="Delete record">
            ✕
          </button>
        </td>
      `;
      this.tableBody.appendChild(tr);
    });
  }

  async deleteLog(logId) {
    if (!confirm("Are you sure you want to remove this attendance audit record?")) return;
    try {
      const res = await fetch(`/api/logs/delete/${logId}`, { method: "POST" });
      const data = await res.json();
      if (data.success) {
        this.fetchAttendanceLogs();
      }
    } catch (e) {
      console.error("Failed to delete log:", e);
    }
  }

  exportCSV() {
    if (!this.allLogs || this.allLogs.length === 0) {
      alert("No attendance records available to export.");
      return;
    }

    const headers = ["ID", "Timestamp", "Employee ID", "Full Name", "Department", "Role", "Similarity Score", "Liveness Score", "Is Live", "Status Tag"];
    const rows = this.allLogs.map((log) => [
      log.id,
      `"${log.timestamp}"`,
      `"${log.user_id || ''}"`,
      `"${log.user_name || ''}"`,
      `"${log.department || ''}"`,
      `"${log.role || ''}"`,
      log.similarity_score || 0,
      log.liveness_score || 0,
      log.is_live ? "TRUE" : "FALSE",
      `"${log.status_tag || ''}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `ChronosAI_Attendance_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  exportJSON() {
    if (!this.allLogs || this.allLogs.length === 0) {
      alert("No attendance records available to export.");
      return;
    }

    const jsonString = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.allLogs, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute("download", `ChronosAI_Attendance_Vault_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }

  async openEnrollModal() {
    if (this.modalEnroll) {
      this.modalEnroll.classList.add("active");
    }
    await this.startEnrollCamera();
  }

  closeEnrollModal() {
    if (this.modalEnroll) {
      this.modalEnroll.classList.remove("active");
    }
    this.stopEnrollCamera();
  }

  async startEnrollCamera() {
    if (!this.enrollVideo) return;
    try {
      this.enrollStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 480, height: 360, facingMode: "user" },
        audio: false
      });
      this.enrollVideo.srcObject = this.enrollStream;
      this.enrollVideo.play();
    } catch (e) {
      console.warn("Could not start enrollment webcam:", e);
    }
  }

  stopEnrollCamera() {
    if (this.enrollStream) {
      this.enrollStream.getTracks().forEach((track) => track.stop());
      this.enrollStream = null;
    }
  }

  captureEnrollSnapshot() {
    if (!this.enrollVideo) return;
    this.enrollCanvas.width = this.enrollVideo.videoWidth || 480;
    this.enrollCanvas.height = this.enrollVideo.videoHeight || 360;
    const ctx = this.enrollCanvas.getContext("2d");
    ctx.drawImage(this.enrollVideo, 0, 0, this.enrollCanvas.width, this.enrollCanvas.height);
    
    const base64 = this.enrollCanvas.toDataURL("image/jpeg", 0.85);
    if (this.inputFaceBase64) this.inputFaceBase64.value = base64;
    if (this.enrollPreviewImg) {
      this.enrollPreviewImg.src = base64;
      this.enrollPreviewImg.style.display = "block";
    }
  }

  handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target.result;
      if (this.inputFaceBase64) this.inputFaceBase64.value = base64;
      if (this.enrollPreviewImg) {
        this.enrollPreviewImg.src = base64;
        this.enrollPreviewImg.style.display = "block";
      }
    };
    reader.readAsDataURL(file);
  }

  async handleEnrollSubmit(e) {
    e.preventDefault();
    const name = document.getElementById("enrollName").value.trim();
    const id = document.getElementById("enrollId").value.trim();
    const dept = document.getElementById("enrollDept").value.trim();
    const role = document.getElementById("enrollRole").value.trim();
    const faceBase64 = this.inputFaceBase64 ? this.inputFaceBase64.value : "";

    if (!name || !id) {
      alert("Please fill in the full name and employee ID.");
      return;
    }

    try {
      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: id,
          name: name,
          department: dept,
          role: role,
          image: faceBase64
        })
      });

      const data = await res.json();
      if (data.success) {
        alert(`Successfully enrolled biometric profile for ${name}!`);
        this.closeEnrollModal();
        this.formEnroll.reset();
        if (this.enrollPreviewImg) this.enrollPreviewImg.style.display = "none";
        this.fetchAttendanceLogs();
      } else {
        alert("Enrollment failed: " + (data.message || "Unknown error"));
      }
    } catch (err) {
      console.error("Enrollment error:", err);
      alert("Error contacting enrollment API server.");
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("attendanceTableBody")) {
    window.adminController = new AdminRosterController();
  }
});
