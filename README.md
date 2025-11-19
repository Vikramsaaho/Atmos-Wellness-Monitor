# 🌤️ Atmos — Real-time Team Wellness Monitor

**Subtitle:**  
A live, continuous wellness tracking system that helps remote teams stay healthy, engaged, and connected.

---

## 📌 Problem Statement  
Remote-first companies struggle to maintain team morale and prevent burnout.  
Traditional surveys are infrequent and often intrusive, giving managers delayed or incomplete insights.  
Teams need a **real-time, non-invasive, continuous way** to check the team's emotional pulse and employee experience (EX).

**Atmos solves this by providing a live dashboard that reflects team wellness signals in real time.**

---

## 🚀 Solution Overview  
Atmos is a lightweight, real-time platform where employees can submit quick wellness inputs like:

- Stress level  
- Mood  
- Pulse (from smart devices or manually)  
- Kudos (peer appreciation messages)

Managers can instantly view live updates on a central dashboard, allowing them to:

- Detect early signs of burnout  
- Improve team communication  
- Boost psychological safety  
- Build a more supportive, productive work environment  

Atmos is non-invasive, easy to use, and designed for **daily micro check-ins**, not long surveys.

---

## 🧩 Key Features

### 📝 Wellness Form  
Employees can quickly submit:
- Name  
- Stress Score (1–10)  
- Mood description  
- Pulse (BPM)  
- Kudos / appreciation notes  

### 📊 Real-time Dashboard  
- Displays all team submissions  
- Receives live updates via WebSockets  
- Shows mood, stress trends, and kudos feed  
- Auto-refreshing without page reload

### 💬 Kudos Stream  
- Real-time appreciation messages  
- Encourages positivity in remote teams

### 🔔 Pulse Updates  
- Latest heart/pulse data pushed in real time  
- Helps identify stress spikes

### 🔗 Secure & Lightweight API  
- Simple REST endpoints for wellness form  
- WebSocket events for dashboard sync  

---

## 🏗️ Tech Stack

### **Frontend**
- React.js  
- React Router  
- Socket.io Client  
- Tailwind / Custom CSS  

### **Backend**
- Node.js  
- Express.js  
- Socket.io (WebSocket real-time layer)
- MongoDB / JSON storage (depending on implementation)

---

## 📁 Project Structure (Recommended)

/atmos
│── /backend
│ ├── server.js
│ ├── /routes
│ ├── /models
│ └── /socket
│
│── /frontend
│ ├── /src
│ │ ├── App.js
│ │ ├── /components
│ │ │ ├── AtmosHome.jsx
│ │ │ ├── WellnessForm.jsx
│ │ │ ├── Dashboard.jsx
│ │ │ └── ActionsPanel.jsx
│ │ └── index.js
│ └── public
│
│── README.md
