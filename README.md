# ChronosAI: AI-Based Smart Attendance Monitoring System

[![Python](https://img.shields.io/badge/Python-3.10%2B-blue.svg)](https://www.python.org/)
[![Framework](https://img.shields.io/badge/Framework-Flask%203.1-emerald.svg)](https://flask.palletsprojects.com/)
[![Computer Vision](https://img.shields.io/badge/OpenCV-Dual--Factor%20Vision-cyan.svg)](https://opencv.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An enterprise-grade smart attendance monitoring system featuring an automated **Dual-Factor AI Validation Layer**:
1. **Factor 1:** Convolutional & spatial 128-dimensional facial feature vector extraction ($L_2$-norm normalized cosine matching).
2. **Factor 2:** Multi-modal anti-spoofing liveness classifier (Laplacian texture variance $\sigma^2_{\Delta}$, skin chromatic specularity, and 2D-FFT frequency domain analysis) to block photograph replication and screen replay fraud.

---

## 🌟 Key Architecture Highlights

- 🛡️ **Dual-Factor Anti-Spoofing:** Neutralizes 2D printed photos, smartphone video replays, and tablet screens using composite frequency and reflectance analysis.
- ⏱️ **Temporal Shift Compliance Matrix:** Automates shift window validation with configurable grace periods, logging `ON_TIME`, `LATE_ARRIVAL` (with delay delta), and `EARLY_CHECKIN` tags.
- 🌐 **Trilingual Internationalization (i18n):** Instant dynamic localization across **English**, **Devanagari Hindi (हिन्दी)**, and conversational **Hinglish**.
- 📊 **Operational Analytics Dashboard:** Live presence metrics, on-time ratios, spoof attempt blockers, and active shift compliance telemetry.
- 📷 **Real-Time Check-In Hub:** Embedded HTML5 webcam viewport with scanning HUD targeting reticles, radar sweep animations, and synthesized Web Audio chimes.
- 🗄️ **Roster Management & Audit Hub:** Filterable audit logs, 1-click **CSV** and **JSON** data exports, and instant biometric user enrollment with camera snapshots.
- 🛡️ **Zero-Crash Fail-Safe Mode:** Resilient fallbacks prevent 500 crashes if hardware vision devices or weights are uninitialized.

---

## 🏗️ System Architecture

```
chronos_ai_attendance/
├── app.py                     # Master Web Controller, SQLite Ledger & Shift Matrix
├── requirements.txt           # Pinned production dependencies
├── .env                       # Environment & Shift parameters
├── .gitignore                 # Biometric & credential protection
├── Procfile                   # Cloud WSGI runner (Render / Railway / Heroku)
├── models/
│   ├── __init__.py
│   ├── biometric_engine.py    # Dual-Factor Biometric & Anti-Spoofing Core
│   └── README.md              # Biometric weight architecture
├── templates/
│   ├── base.html              # Sticky branded header, dark mode layout, trilingual switcher
│   ├── index.html             # Operational Dashboard Portal & Analytics widgets
│   ├── scan.html              # Real-Time Face Check-In Hub with HTML5 webcam & HUD
│   └── admin.html             # Multilingual Roster Management Node & Audit Log Ledger
└── static/
    ├── css/
    │   └── styles.css         # Glassmorphic Dark Slate (#0B0F17) + Emerald (#10B981) aesthetic
    └── js/
        ├── i18n.js            # Trilingual engine (English, Hindi, Hinglish)
        ├── scan.js            # Webcam stream loop, frame sampler, sound synth, HUD animator
        └── admin.js           # Roster filter, CSV/JSON direct exporter, user enrollment modal
```

---

## 🚀 Quick Start Guide

### 1. Clone the Repository
```bash
git clone https://github.com/swikritisatyam/SMART-AI-ATTENDANCE.git
cd SMART-AI-ATTENDANCE
```

### 2. Install Dependencies
```bash
python -m pip install -r requirements.txt
```

### 3. Configure Environment (`.env`)
```env
PORT=5000
SHIFT_NAME="Morning Logistics & Operations"
SHIFT_START_TIME="09:00"
SHIFT_END_TIME="18:00"
SHIFT_GRACE_MINUTES=15
```

### 4. Run Locally
```bash
python app.py
```
Open **`http://localhost:5000`** in your web browser.

---

## 📡 REST API Documentation

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/scan` | `POST` | Processes Base64 webcam frame through Dual-Factor validation and logs check-in. |
| `/api/logs` | `GET` | Fetches full attendance audit ledger as JSON array. |
| `/api/enroll` | `POST` | Registers new user identity and indexes their 128-d facial embedding. |
| `/api/stats` | `GET` | Returns active dashboard telemetry (Present, On-Time, Late, Spoof Blocked). |
| `/api/logs/delete/<id>` | `POST` | Deletes specific audit log entry. |

---

## 🔒 Biometric Privacy & Ethics

ChronosAI adheres to biometric data privacy best practices:
- Raw images are processed in-memory, converted into mathematical 128-dimensional vector representations, and discarded.
- The repository `.gitignore` ensures no local SQLite databases (`attendance_vault.db`) or raw biometric cache files are committed to public source control.

---

## 📄 License
This project is open-source under the MIT License.
