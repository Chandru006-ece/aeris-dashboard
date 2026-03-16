# 🌾 AERIS — Autonomous Agricultural Rover Dashboard

A production-ready real-time web dashboard for monitoring and controlling the **AERIS Smart Agriculture Rover**. Built with Next.js 14, Tailwind CSS, Chart.js, Leaflet, and Supabase.

## ✨ Features

- **Real-time Monitoring** — Live telemetry: battery, speed, GPS, status  
- **Sensor Visualization** — Interactive Chart.js charts for soil moisture, pH, NPK, temperature, humidity  
- **GPS Map** — Leaflet map with live rover position and movement path  
- **Remote Controls** — D-pad for Forward/Backward/Left/Right/Stop + Emergency Stop  
- **Mode Switching** — Toggle between Manual Control and Autonomous Mode  
- **Live Camera Feed** — MJPEG stream from rover's onboard camera  
- **Authentication** — Secure login via Supabase Auth  
- **Real-time Streaming** — Supabase Realtime subscriptions  
- **Responsive Design** — Desktop, tablet, and mobile optimized  
- **Demo Mode** — Works without Supabase for local development  

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run in demo mode (no Supabase needed)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app runs in **Demo Mode** with simulated sensor data.

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router) |
| Styling | Tailwind CSS v3 |
| Charts | Chart.js + react-chartjs-2 |
| Maps | Leaflet + react-leaflet |
| Backend | Supabase (PostgreSQL + Realtime) |
| Auth | Supabase Auth |
| Deployment | Vercel + Supabase |

## 📁 Project Structure

```
aeris-dashboard/
├── app/
│   ├── api/
│   │   ├── telemetry/route.ts
│   │   ├── command/route.ts
│   │   └── rover/ingest/route.ts
│   ├── login/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AuthProvider.tsx
│   ├── Dashboard.tsx
│   ├── Sidebar.tsx
│   ├── SensorCards.tsx
│   ├── TelemetryChart.tsx
│   ├── MapView.tsx
│   ├── ControlPanel.tsx
│   └── VideoFeed.tsx
├── lib/
│   ├── types.ts
│   ├── supabase.ts
│   └── mockData.ts
├── supabase/
│   └── schema.sql
├── ARCHITECTURE.md
├── DEPLOYMENT.md
└── middleware.ts
```

## 📖 Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) — System design, data flow, component map
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Deploy to Vercel + Supabase + connect rover

## 📜 License

MIT
