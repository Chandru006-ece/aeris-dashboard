// =============================================================================
// AERIS Rover Dashboard — Type Definitions
// =============================================================================

// --- Sensor Data ---
export interface SensorData {
    soilMoisture: number;   // percentage (0-100)
    soilPH: number;         // pH scale (0-14)
    nitrogen: number;       // ppm
    phosphorus: number;     // ppm
    potassium: number;      // ppm
    temperature: number;    // celsius
    humidity: number;       // percentage (0-100)
}

// --- GPS Coordinates ---
export interface GPSCoordinates {
    lat: number;
    lng: number;
}

// --- Rover Telemetry (full state) ---
export type RoverMode = "manual" | "autonomous";
export type RoverStatus = "idle" | "driving" | "hovering" | "charging" | "emergency_stop";

export interface RoverTelemetry {
    id?: string;
    timestamp: string;
    roverId: string;
    mode: RoverMode;
    status: RoverStatus;
    batteryLevel: number;
    speedKmh: number;
    gps: GPSCoordinates;
    sensors: SensorData;
}

// --- Rover Command ---
export type RoverAction =
    | "forward"
    | "backward"
    | "left"
    | "right"
    | "stop"
    | "toggle_mode"
    | "emergency_stop";

export interface RoverCommand {
    id?: string;
    action: RoverAction;
    payload?: Record<string, unknown>;
    timestamp?: string;
    issuedBy?: string;
    acknowledged?: boolean;
}

// --- Sensor History Point (for charts) ---
export interface SensorHistoryPoint {
    time: string;
    soilMoisture: number;
    soilPH: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    temperature: number;
    humidity: number;
}

// --- GPS Trail Point ---
export interface GPSTrailPoint {
    lat: number;
    lng: number;
    timestamp: string;
}

// --- Database Row Types (matching Supabase schema) ---
export interface DBTelemetryRow {
    id: string;
    rover_id: string;
    mode: RoverMode;
    status: RoverStatus;
    battery_level: number;
    speed_kmh: number;
    gps_lat: number;
    gps_lng: number;
    created_at: string;
}

export interface DBSensorRow {
    id: string;
    rover_id: string;
    soil_moisture: number;
    soil_ph: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    temperature: number;
    humidity: number;
    gps_lat: number;
    gps_lng: number;
    created_at: string;
}

export interface DBCommandRow {
    id: string;
    rover_id: string;
    action: RoverAction;
    payload: Record<string, unknown> | null;
    issued_by: string | null;
    acknowledged: boolean;
    created_at: string;
}
