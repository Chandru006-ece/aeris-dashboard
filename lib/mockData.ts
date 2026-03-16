import { RoverTelemetry, GPSTrailPoint } from "./types";

// =============================================================================
// Mock Data Engine — Used when Supabase is not configured (Demo Mode)
// =============================================================================

let currentTelemetry: RoverTelemetry = {
    timestamp: new Date().toISOString(),
    roverId: "AERIS-X1",
    mode: "autonomous",
    status: "driving",
    batteryLevel: 87,
    speedKmh: 4.2,
    gps: {
        lat: 17.3850,
        lng: 78.4867,
    },
    sensors: {
        soilMoisture: 42.5,
        soilPH: 6.8,
        nitrogen: 140,
        phosphorus: 45,
        potassium: 210,
        temperature: 28.5,
        humidity: 65.2,
    },
};

// GPS trail simulation
const gpsTrail: GPSTrailPoint[] = [
    { lat: 17.3850, lng: 78.4867, timestamp: new Date().toISOString() },
];

// Direction vector for GPS path simulation
let headingRad = 0;

export const generateLiveData = (): RoverTelemetry => {
    // Simulate slight GPS movement along a field path
    headingRad += (Math.random() - 0.48) * 0.05;
    const stepSize = currentTelemetry.status === "driving" ? 0.00002 : 0;
    const newLat = currentTelemetry.gps.lat + Math.cos(headingRad) * stepSize;
    const newLng = currentTelemetry.gps.lng + Math.sin(headingRad) * stepSize;

    currentTelemetry = {
        ...currentTelemetry,
        timestamp: new Date().toISOString(),
        batteryLevel: Math.max(5, currentTelemetry.batteryLevel - 0.005),
        speedKmh:
            currentTelemetry.status === "driving"
                ? 3.5 + Math.random() * 1.5
                : 0,
        gps: { lat: newLat, lng: newLng },
        sensors: {
            soilMoisture: clamp(currentTelemetry.sensors.soilMoisture + (Math.random() - 0.5) * 0.8, 20, 80),
            soilPH: clamp(currentTelemetry.sensors.soilPH + (Math.random() - 0.5) * 0.05, 4, 9),
            nitrogen: clamp(currentTelemetry.sensors.nitrogen + (Math.random() - 0.5) * 3, 50, 300),
            phosphorus: clamp(currentTelemetry.sensors.phosphorus + (Math.random() - 0.5) * 2, 10, 100),
            potassium: clamp(currentTelemetry.sensors.potassium + (Math.random() - 0.5) * 4, 100, 400),
            temperature: clamp(currentTelemetry.sensors.temperature + (Math.random() - 0.5) * 0.2, 15, 45),
            humidity: clamp(currentTelemetry.sensors.humidity + (Math.random() - 0.5) * 0.5, 30, 95),
        },
    };

    // Track GPS trail
    gpsTrail.push({
        lat: newLat,
        lng: newLng,
        timestamp: currentTelemetry.timestamp,
    });
    if (gpsTrail.length > 200) gpsTrail.shift();

    return currentTelemetry;
};

export const getLatestTelemetry = (): RoverTelemetry => currentTelemetry;
export const getGPSTrail = (): GPSTrailPoint[] => [...gpsTrail];

export const executeCommand = (cmd: { action: string }) => {
    console.log("Mock Command Received:", cmd);

    switch (cmd.action) {
        case "toggle_mode":
            currentTelemetry.mode = currentTelemetry.mode === "manual" ? "autonomous" : "manual";
            currentTelemetry.status = currentTelemetry.mode === "autonomous" ? "driving" : "idle";
            break;
        case "emergency_stop":
            currentTelemetry.status = "emergency_stop";
            currentTelemetry.mode = "manual";
            currentTelemetry.speedKmh = 0;
            break;
        case "forward":
        case "backward":
        case "left":
        case "right":
            if (currentTelemetry.status !== "emergency_stop") {
                currentTelemetry.status = "driving";
            }
            break;
        case "stop":
            if (currentTelemetry.status !== "emergency_stop") {
                currentTelemetry.status = "idle";
            }
            break;
    }

    return { success: true, newStatus: currentTelemetry };
};

function clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
}
