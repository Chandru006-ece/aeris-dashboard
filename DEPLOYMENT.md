# AERIS Rover Dashboard — Deployment Guide

## Prerequisites

- **GitHub** account  
- **Supabase** account ([supabase.com](https://supabase.com))  
- **Vercel** account ([vercel.com](https://vercel.com))  
- **Node.js** 18+ installed locally  

---

## Step 1: Create Supabase Project

1. Go to [app.supabase.com](https://app.supabase.com) → **New Project**
2. Choose a name (e.g., `aeris-rover`) and set a database password
3. Select the region closest to your rover's deployment location
4. Wait for the project to initialize

### Run Database Migrations

1. Open the **SQL Editor** in the Supabase dashboard
2. Copy the contents of `supabase/schema.sql`
3. Paste and click **Run** to create all tables, indexes, and RLS policies

### Get API Credentials

1. Go to **Settings → API**
2. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Enable Realtime

Realtime is enabled in the schema SQL, but verify:
1. Go to **Database → Replication**
2. Ensure `rover_telemetry`, `sensor_history`, and `rover_commands` are listed

---

## Step 2: Push Code to GitHub

```bash
cd aeris-dashboard
git init
git add .
git commit -m "AERIS Dashboard v2.0 — Complete smart agriculture rover control system"
git remote add origin https://github.com/<your-username>/aeris-dashboard.git
git branch -M main
git push -u origin main
```

---

## Step 3: Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your `aeris-dashboard` GitHub repository
3. Configure:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (or `aeris-dashboard` if in a monorepo)
4. Add **Environment Variables**:

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key |
| `ROVER_API_KEY` | A secure random string for rover auth |
| `NEXT_PUBLIC_CAMERA_URL` | _(optional)_ Rover's MJPEG stream URL |

5. Click **Deploy**

---

## Step 4: Connect Rover (Raspberry Pi)

### Install Python Dependencies

```bash
pip3 install requests
```

### Rover Data Publisher Script

Create `rover_publisher.py` on your Raspberry Pi:

```python
import requests
import json
import time

API_URL = "https://your-app.vercel.app/api/rover/ingest"
API_KEY = "your-rover-api-key"

def read_sensors():
    """Read from actual hardware sensors"""
    # Replace with your actual sensor reading code
    return {
        "rover_id": "AERIS-X1",
        "battery_level": 87.5,
        "speed_kmh": 4.2,
        "mode": "autonomous",
        "status": "driving",
        "gps": {"lat": 17.385, "lng": 78.4867},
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

while True:
    try:
        data = read_sensors()
        response = requests.post(
            API_URL,
            json=data,
            headers={"x-api-key": API_KEY, "Content-Type": "application/json"}
        )
        print(f"Sent: {response.status_code}")
    except Exception as e:
        print(f"Error: {e}")
    time.sleep(1)  # Send data every second
```

### Camera Streaming

To stream the Pi Camera as MJPEG for the dashboard:

```bash
# Using mjpg-streamer
mjpg_streamer -i "input_raspicam.so -fps 30 -x 1280 -y 720" \
              -o "output_http.so -p 8080 -w /usr/local/share/mjpg-streamer/www"
```

Then set `NEXT_PUBLIC_CAMERA_URL=http://<rover-ip>:8080/?action=stream` in Vercel.

---

## Step 5: Verify Deployment

1. Visit your Vercel deployment URL
2. Sign up / log in with Supabase Auth
3. Verify all dashboard panels render correctly
4. Run the rover publisher script and confirm real-time data updates

---

## Environment Variables Summary

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon/public key |
| `ROVER_API_KEY` | Recommended | API key for rover data ingestion |
| `NEXT_PUBLIC_CAMERA_URL` | Optional | Rover MJPEG stream URL |

> **Note**: If Supabase environment variables are not set, the app runs in **Demo Mode** with simulated mock data — no login required.
