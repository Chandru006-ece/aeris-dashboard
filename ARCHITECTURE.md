# AERIS Rover — System Architecture

## Overview

The AERIS (Autonomous Environmental Reconnaissance and Intelligent Surveying) system is a full-stack smart agriculture platform connecting a Raspberry Pi + ROS2 powered rover to a real-time web dashboard.

## Data Flow

```
Rover Sensors → Raspberry Pi (ROS2) → HTTP POST API → Supabase Database → Web Dashboard
                                      (/api/rover/ingest)  (Realtime)     (Next.js + Leaflet + Chart.js)
```

## Architecture Diagram

```mermaid
graph TB
    subgraph Rover["🤖 AERIS Rover (Raspberry Pi)"]
        SM["Soil Moisture Sensor"]
        PH["Soil pH Sensor"]
        NPK["NPK Nutrient Sensor"]
        TH["Temp/Humidity Sensor (DHT22)"]
        GPS["GPS Module (NEO-6M)"]
        LID["LiDAR (RPLiDAR A1)"]
        CAM["Camera Module (Pi Cam v3)"]
        ROS["ROS2 Humble + Nav2"]
    end

    subgraph Backend["☁️ Backend (Supabase)"]
        DB["PostgreSQL Database"]
        RT["Realtime Subscriptions"]
        AUTH["Supabase Auth"]
        RLS["Row Level Security"]
    end

    subgraph Frontend["🌐 Web Dashboard (Vercel)"]
        NEXT["Next.js 14 (App Router)"]
        DASH["Dashboard Component"]
        CHART["Chart.js Visualizations"]
        MAP["Leaflet GPS Map"]
        CTRL["Control Panel"]
        VID["Camera Feed (MJPEG)"]
    end

    SM & PH & NPK & TH & GPS & LID --> ROS
    ROS -->|"HTTP POST /api/rover/ingest"| NEXT
    NEXT -->|"Insert Data"| DB
    DB -->|"Realtime Events"| RT
    RT -->|"WebSocket"| DASH
    AUTH -->|"JWT Tokens"| NEXT
    DASH --> CHART & MAP & CTRL & VID
    CTRL -->|"POST /api/command"| DB
    CAM -->|"MJPEG Stream"| VID
```

## Database Schema

| Table | Purpose | Key Columns |
|-------|---------|-------------|
| `rover_telemetry` | Latest rover state snapshots | mode, status, battery, speed, GPS |
| `sensor_history` | Time-series sensor readings | moisture, pH, NPK, temp, humidity, GPS |
| `rover_commands` | Command log from dashboard | action, payload, issued_by, acknowledged |

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend Framework | Next.js 14 (React, App Router) |
| Styling | Tailwind CSS v3 |
| Charts | Chart.js + react-chartjs-2 |
| Maps | Leaflet + react-leaflet |
| Backend/DB | Supabase (PostgreSQL + Realtime) |
| Authentication | Supabase Auth |
| Rover OS | ROS2 Humble (Ubuntu 22.04) |
| Rover Hardware | Raspberry Pi 4/5 |
| Hosting | Vercel (frontend) + Supabase (backend) |

## Component Map

```
app/
├── layout.tsx          ← Root layout (AuthProvider, Leaflet CSS)
├── page.tsx            ← Auth-gated dashboard entry
├── globals.css         ← Tailwind + custom design tokens
├── login/page.tsx      ← Login/signup page
├── api/
│   ├── telemetry/route.ts  ← GET latest, POST rover data
│   ├── command/route.ts    ← POST rover commands
│   └── rover/ingest/route.ts ← Dedicated Pi ingestion endpoint
├── middleware.ts       ← Auth redirect middleware
components/
├── AuthProvider.tsx    ← Supabase auth context
├── Dashboard.tsx       ← Main dashboard orchestrator
├── Sidebar.tsx         ← Navigation sidebar
├── SensorCards.tsx     ← Metric card grid (8 cards)
├── TelemetryChart.tsx  ← Chart.js (line + bar + pH gauge)
├── MapView.tsx         ← Leaflet map with GPS trail
├── ControlPanel.tsx    ← D-pad + mode toggle + E-stop
└── VideoFeed.tsx       ← MJPEG camera with HUD overlay
lib/
├── types.ts            ← TypeScript interfaces
├── supabase.ts         ← Supabase client singleton
└── mockData.ts         ← Demo/mock data engine
supabase/
└── schema.sql          ← Database migration script
```

## Rover → Dashboard Communication

### Sensor Data Ingestion
The Raspberry Pi sends HTTP POST requests to `/api/rover/ingest` with the payload:

```json
{
  "rover_id": "AERIS-X1",
  "battery_level": 87.5,
  "speed_kmh": 4.2,
  "mode": "autonomous",
  "status": "driving",
  "gps": { "lat": 17.385, "lng": 78.4867 },
  "sensors": {
    "soil_moisture": 42.5,
    "soil_ph": 6.8,
    "nitrogen": 140,
    "phosphorus": 45,
    "potassium": 210,
    "temperature": 28.5,
    "humidity": 65.2
  }
}
```

### Command Transmission
Dashboard sends commands via POST to `/api/command`:

```json
{
  "action": "forward",
  "timestamp": "2026-03-16T23:30:00Z"
}
```

Available actions: `forward`, `backward`, `left`, `right`, `stop`, `toggle_mode`, `emergency_stop`

### Camera Feed
The rover streams MJPEG video via `http://<rover-ip>:8080/stream`. Set `NEXT_PUBLIC_CAMERA_URL` to connect.
