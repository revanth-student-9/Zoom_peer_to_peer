# PeerStream: Next-Gen WebRTC Video Conferencing

> A real-time, peer-to-peer video conferencing platform with a **Retro-Futurism / Synthwave** aesthetic and a cinematic **narrative unboxing** authentication UI.

![PeerStream Banner](./frontend/public/auth_character.png)

---

## ✨ Features (Review/Presentation Format)

### 🔥 Core Features
✅ **1. Real-Time Video Calling** — Communicate through live video using WebRTC.
✅ **2. Real-Time Audio Communication** — Enables clear audio conversation with low latency.
✅ **3. Peer-to-Peer Connection** — Direct browser-to-browser communication without server load.
✅ **4. Secure Communication** — Uses DTLS and SRTP encryption for secure data transfer.

### 🌟 Advanced Features
🎥 **5. Camera On/Off Control** — Users can enable or disable video during call.
🎙️ **6. Mute/Unmute Audio** — Users can control microphone easily.
👥 **7. Room-Based Communication** — Users can create or join a room using room ID.
💬 **8. Real-Time Chat** — Users can send messages during video call using Socket.IO.
📶 **9. Network Handling** — Uses ICE, STUN, TURN to maintain connection in different networks.
🔐 **10. Secure Authentication** — User login system with bcrypt password hashing.
📱 **11. Responsive UI** — Works on mobile, tablet, and desktop.
⚡ **12. Low Latency Communication** — Direct peer-to-peer reduces delay.

### 💎 Premium-Level Features (Future Scope)
🖥️ **13. Screen Sharing** — Users can share screen during call.
👨‍👩‍👧 **14. Group Video Calling** — Multiple users in one room.
📂 **15. File Sharing** — Send files using WebRTC data channel.
🔇 **16. Noise Cancellation** — Reduce background noise using filters.
📊 **17. Call Quality Monitoring** — Show network quality, bitrate, etc.

---

## 🎯 How to Pitch in Review (Instructor Talking Points)

**Pro Tip (The impressive one-liner):**
> _"My project is a secure, low-latency, peer-to-peer real-time communication system with authentication and signaling."_

**The Detailed Answer:**
> _"My project includes real-time video and audio communication using WebRTC with peer-to-peer architecture. It supports room-based calling, secure authentication, and encrypted communication. Additional features include camera and microphone control, low latency performance, and responsive UI. Future enhancements include screen sharing, group calling, and file transfer."_

**The Short Version:**
> _"My project provides video calling, audio communication, secure login, room-based connection, and low-latency peer-to-peer communication using WebRTC."_

---

## 🏗️ Step-by-Step Implementation Guide & Architecture

### Backend (Signaling Server)
**1. Setup & Installation**
```bash
npm init -y
npm install express socket.io cors
```

**2. Basic Server Code**
```javascript
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("offer", (data) => {
    socket.broadcast.emit("offer", data);
  });

  socket.on("answer", (data) => {
    socket.broadcast.emit("answer", data);
  });

  socket.on("ice-candidate", (data) => {
    socket.broadcast.emit("ice-candidate", data);
  });
});

server.listen(5000, () => console.log("Server running on 5000"));
```

### Frontend (WebRTC Setup)
**3. Capture Local Video**
```javascript
const stream = await navigator.mediaDevices.getUserMedia({
  video: true,
  audio: true
});
videoRef.current.srcObject = stream;
```

**4. Create Peer Connection**
```javascript
const peer = new RTCPeerConnection();
stream.getTracks().forEach(track => peer.addTrack(track, stream));
```

**5. Offer & Answer Flow**
_Create Offer:_
```javascript
const offer = await peer.createOffer();
await peer.setLocalDescription(offer);
socket.emit("offer", offer);
```
_Receive Offer & Send Answer:_
```javascript
socket.on("offer", async (offer) => {
  await peer.setRemoteDescription(offer);
  const answer = await peer.createAnswer();
  await peer.setLocalDescription(answer);
  socket.emit("answer", answer);
});
```

**6. ICE Candidates Configuration**
```javascript
peer.onicecandidate = (event) => {
  if (event.candidate) {
    socket.emit("ice-candidate", event.candidate);
  }
};

socket.on("ice-candidate", (candidate) => {
  peer.addIceCandidate(candidate);
});
```

**7. Show Remote Video**
```javascript
peer.ontrack = (event) => {
  remoteVideoRef.current.srcObject = event.streams[0];
};
```

---

## 🧠 Final Project Flow Summary

1. User opens app
2. Camera & mic enabled 
3. Connect to Socket.IO signaling server
4. Send WebRTC offer
5. Receive WebRTC answer
6. Exchange ICE candidates
7. Video call starts

> **⚠️ Important Architectural Tip:** Always start with a simple one-to-one video call logic. Once functioning, scale by adding _Rooms_, _Authentication_, and _Advanced UI_. 

---

## 💼 What You Can Say in Your Resume

> **"Built a WebRTC-based real-time video communication system using React, Node.js, and Socket.IO with peer-to-peer architecture and secure signaling."**

---

### Frontend
| Technology | Role |
|---|---|
| **React 18** | Component-based UI framework |
| **React Router v6** | Client-side routing |
| **Material UI (MUI v5)** | Icon library & base UI primitives |
| **WebRTC** | Browser-native peer-to-peer video/audio streams |
| **Socket.io Client** | Real-time signaling and chat |
| **CSS Modules** | Scoped, collision-free component styles |
| **Google Fonts — Rajdhani, Inter** | Synthwave & modern typography |

### Backend
| Technology | Role |
|---|---|
| **Node.js + Express** | REST API server |
| **Socket.io** | WebRTC signaling server & chat relay |
| **MongoDB + Mongoose** | User accounts & meeting history persistence |
| **JSON Web Tokens (JWT)** | Stateless authentication |
| **bcrypt** | Password hashing |

---

## 📁 Project Structure

```
Zoom-main/
├── frontend/               # React app (Create React App)
│   ├── public/
│   │   └── auth_character.png   # Synthwave mascot
│   └── src/
│       ├── pages/
│       │   ├── LandingPage.js   # Retro-Futurism Synthwave landing
│       │   ├── Auth.js          # Unboxing animation auth page
│       │   ├── VideoMeet.jsx    # Video call + chat room
│       │   ├── home.jsx         # User dashboard
│       │   └── history.jsx      # Meeting history
│       ├── contexts/
│       │   └── AuthContext.jsx  # Global auth state + API calls
│       └── styles/
│           └── videoComponent.module.css
└── backend/                # Node.js / Express server
    ├── app.js
    └── ...
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v16+ and **npm** installed
- A running **MongoDB** instance (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/PeerStream.git
cd PeerStream
```

### 2. Configure environment variables
Create a `.env` file inside the `backend/` folder:
```env
MONGO_URI=mongodb://localhost:27017/peerstream
JWT_SECRET=your_super_secret_key
PORT=8000
```

### 3. Install & run the Backend
```bash
cd backend
npm install
npm start
```
> Backend runs on `http://localhost:8000`

### 4. Install & run the Frontend
```bash
cd ../frontend
npm install
npm start
```
> Frontend runs on `http://localhost:3000`

---

## 🔑 Usage

| Action | How |
|---|---|
| **Register / Login** | Visit `/auth` — watch the unboxing animation, then fill in credentials |
| **Join as Guest** | Click "Join as Guest" on the landing page — cinematic transition takes you straight to a room |
| **Start a Meeting** | Log in → Home → create or enter a meeting code |
| **In-Call Controls** | Toggle camera 📷, mic 🎙️, screen share 🖥️, and chat 💬 from the bottom bar |

---

## 🎨 Design Philosophy

PeerStream's UI is built around two themes working in harmony:

**Retro-Futurism (Synthwave)** on the Landing Page:
- Infinite 3D perspective neon grid floor (`perspective(600px) rotateX(75deg)`)
- Deep space gradient (`#0b001a → #290042 → #ff007f`)
- Floating cyan wireframe polyhedrons with independent rotation axes
- CRT scanline overlay for authentic retro feel

**Premium Dark Glassmorphism** throughout the app:
- Ultra-dark base (`#050505 / #0D0D0D`)
- Neon green accents (`#00ff88`) for interactive elements
- Heavy `backdrop-filter: blur()` panels with neon pink borders (`#ff007f`)
- Physics-based spring animations (`cubic-bezier(0.34, 1.56, 0.64, 1)`)

---

## 📄 License

MIT © PeerStream Contributors
