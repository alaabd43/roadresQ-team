<p align="center">
  <img src="roadresq-banner.png" alt="RoadResQ Banner" width="100%">
</p>

<h1 align="center">RoadResQ</h1>

<p align="center">
  <b>AI-Based Traffic Accident Detection &amp; Emergency Alert System</b><br>
  <i>Smarter Detection. Faster Response. Safer Roads.</i>
</p>

<p align="center">
  <a href="https://roadguard-azure.vercel.app/"><img src="https://img.shields.io/badge/Live%20Demo-roadguard--azure.vercel.app-e3232b?style=for-the-badge" alt="Live Demo"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/YOLO26-Ultralytics-111111" alt="YOLO26">
  <img src="https://img.shields.io/badge/ByteTrack-Tracking-555555" alt="ByteTrack">
  <img src="https://img.shields.io/badge/Qwen3--VL-Vision%20Language-6f42c1" alt="Qwen3-VL">
  <img src="https://img.shields.io/badge/Flask-Backend-000000?logo=flask&logoColor=white" alt="Flask">
  <img src="https://img.shields.io/badge/Supabase-Database-3ECF8E?logo=supabase&logoColor=white" alt="Supabase">
  <img src="https://img.shields.io/badge/CARLA-Simulator-1f6feb" alt="CARLA">
  <img src="https://img.shields.io/badge/Vercel-Frontend-000000?logo=vercel&logoColor=white" alt="Vercel">
</p>

---

## 📌 Overview

**RoadResQ** watches street CCTV cameras, detects traffic accidents the moment they happen, and alerts the operations room instantly with a snapshot, a short clip, the exact location, an estimated severity, and the suggested emergency units (ambulance, civil defense, police).

> [!IMPORTANT]
> **Privacy first:** every AI model runs **locally**. Street footage is never sent to any foreign cloud service.

---

## ❗ The Problem

| | |
|---|---|
| 🚗 **~187,000** | traffic accidents in Jordan in 2025 |
| 🕯️ **510** | deaths from traffic accidents in 2025 |
| 💰 **958 M JOD** | cost of accidents in 2024 (≈ 2.8% of GDP) |

- Reporting usually depends on a phone call from passers-by or the people involved.
- Every minute of delay slows the ambulance and builds up traffic and secondary crashes.
- Cameras already exist on the streets, but they are watched **manually**.

<sub>Source: Al-Mamlaka TV, citing the Public Security Directorate traffic report.</sub>

---

## ⚙️ How It Works

```mermaid
flowchart LR
    A[📹 Street Camera] --> B[👁️ Eye<br/>YOLO26 + ByteTrack]
    B --> C[📐 Physics Rule<br/>suspicious moments]
    C --> D[🧠 Brain<br/>Qwen3-VL check]
    D --> E[🖥️ Operations Room<br/>operator confirms]
    E --> F[🚑 Emergency Units]
```

| Layer | What it does |
|---|---|
| 👁️ **Eye** — YOLO26 + ByteTrack | Detects every vehicle and tracks its path and speed frame by frame. |
| 📐 **Physics Rule** | For every pair of close vehicles, scores 4 conditions: **moving → converging fast → touching → sudden change** (hard stop or push). Also checks single-vehicle crashes. Score ≥ 65% = suspect. |
| 🧠 **Brain** — Qwen3-VL | A vision-language model inspects zoomed images of the suspect spot and looks for evidence: damage, debris, overturned car, smoke or fire. |
| 🧑‍💼 **Human** | Confirmed accidents appear instantly; unconfirmed ones appear as **“needs review”**. The operator confirms before the report is sent. |

---

## 🚨 Severity & Suggested Response

| What the system sees | Severity | Suggested units |
|---|:---:|---|
| Fire / smoke, or overturned vehicle | 🔴 **High** | 2 Ambulances + Civil Defense + Police |
| Pedestrian hit, or 3+ vehicles | 🔴 **High** | 2 Ambulances + Police |
| Visible damage, pushed / spun, off-road | 🟠 **Medium** | Ambulance + Police |
| Suspicion without clear visual evidence | ⚪ **Review** | Operator decides from the clip |

---

## 🖥️ Operations Room Website

| Page | Features |
|---|---|
| **Live Cameras** | Instant accident alert with snapshot, location, severity and suggested units |
| **Incidents** | Incident log with video clip, snapshot, vehicle paths, confirm / reject |
| **Map** | Nearest emergency center and fastest route |
| **Tools → Analyze Recording** | Upload a recorded video and let the AI analyze it |
| **Support Center** | Technical support contacts |

Arabic / English interface · real staff login · live updates.

---

## 📊 Testing & Results

| | |
|---|---|
| ✅ **13 / 15** | real CCTV accident videos where the system located the **time and place** of the crash (within ±1.5 s) |
| 🎮 **1,949** | recordings we built in the **CARLA** simulator to train and compare models |
| 🔬 **3** | approaches compared: **Random Forest**, **LSTM**, and **Physics Rule + Vision-Language Model** |

> [!NOTE]
> Models trained only on simulation did not transfer well to real street videos, so we chose a physics rule that works on any camera plus a vision model for confirmation. The visual confirmation layer is still being improved, so a human operator always stays in the loop.

---

## 🛠️ Tech Stack

| Part | Technology |
|---|---|
| Vehicle detection & tracking | YOLO26s, ByteTrack (Ultralytics) |
| Accident confirmation | Qwen3-VL (open-source, runs locally) |
| Simulation & training data | CARLA, scikit-learn (Random Forest), LSTM |
| Backend | Python, Flask, REST API |
| Database & storage | Supabase |
| Frontend | HTML, CSS, JavaScript, Leaflet maps |
| Hosting | Vercel (frontend) |
| Collaboration | Git & GitHub |

---

## 📁 Repository Structure

```text
roadresQ-team/
├── index.html            # Website (start page + operations room)
├── css/style.css         # Design
├── js/app.js             # Pages, language, map, alerts
├── js/jordan-data.js     # Jordan map data (borders, roads, cities)
├── vendor/leaflet/       # Map library
├── assets/               # Images and demo video
└── roadresq-banner.png
```

> Backend + AI code (Flask API, YOLO, physics rule, Qwen3-VL) lives on the **`rand-full-system`** branch.

---

## ▶️ Run It

**Website only**
1. Download the repository.
2. Open `index.html` with **Live Server** in VS Code (or simply visit the live demo).

**Website + AI server** (from the `rand-full-system` branch)
1. Put the private `.env` file inside `roadresq_backend/`.
2. Double-click **`START_ROADGUARD.bat`** — it installs the libraries the first time only, opens the website and starts the AI server.

---

## 🔭 Future Work

- [ ] Complete the digital **crash sketch (kroki)** for police — vehicle paths and directions are already drawn.
- [ ] Connect the website directly to **all emergency entities** (Public Security, Civil Defense, Ambulance, Municipalities).
- [ ] Connect to **live camera streams** instead of recordings.
- [ ] **SMS alerts** to units and supervisors after confirmation.
- [ ] Better detection at **night and in bad weather**.
- [ ] Long-term testing on hours of normal traffic, and a **dangerous-driving** category.

---

## 👥 Team

| Name |
|---|
| Aya Harahsheh — آية حراحشه |
| Alaa Badawi — آلاء بدوي |
| Nagham Samara — نغم سماره |
| Rand Alshorman — رند الشرمان |

**Supervisor:** Dr. Mohammad Al-Oun — د. محمد العون
**Al al-Bayt University** — Graduation Project

<p align="center"><b>Every second counts. 🚑</b></p>
