-- =============================================================================
-- AERIS Rover Dashboard — Supabase Database Schema
-- Run this SQL in the Supabase SQL Editor to create all required tables
-- =============================================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================================
-- 1. Rover Telemetry (latest state snapshot)
-- =============================================================================
CREATE TABLE IF NOT EXISTS rover_telemetry (
    id              UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    rover_id        TEXT NOT NULL DEFAULT 'AERIS-X1',
    mode            TEXT NOT NULL DEFAULT 'manual' CHECK (mode IN ('manual', 'autonomous')),
    status          TEXT NOT NULL DEFAULT 'idle' CHECK (status IN ('idle', 'driving', 'hovering', 'charging', 'emergency_stop')),
    battery_level   REAL NOT NULL DEFAULT 100.0,
    speed_kmh       REAL NOT NULL DEFAULT 0.0,
    gps_lat         DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    gps_lng         DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Index for fast latest-row queries
CREATE INDEX idx_telemetry_created ON rover_telemetry (created_at DESC);

-- =============================================================================
-- 2. Sensor History (time-series data)
-- =============================================================================
CREATE TABLE IF NOT EXISTS sensor_history (
    id              UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    rover_id        TEXT NOT NULL DEFAULT 'AERIS-X1',
    soil_moisture   REAL,
    soil_ph         REAL,
    nitrogen        REAL,
    phosphorus      REAL,
    potassium       REAL,
    temperature     REAL,
    humidity        REAL,
    gps_lat         DOUBLE PRECISION,
    gps_lng         DOUBLE PRECISION,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sensor_created ON sensor_history (created_at DESC);
CREATE INDEX idx_sensor_rover ON sensor_history (rover_id, created_at DESC);

-- =============================================================================
-- 3. Rover Commands (control log)
-- =============================================================================
CREATE TABLE IF NOT EXISTS rover_commands (
    id              UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    rover_id        TEXT NOT NULL DEFAULT 'AERIS-X1',
    action          TEXT NOT NULL CHECK (action IN (
                        'forward', 'backward', 'left', 'right',
                        'stop', 'toggle_mode', 'emergency_stop'
                    )),
    payload         JSONB,
    issued_by       UUID REFERENCES auth.users(id),
    acknowledged    BOOLEAN DEFAULT FALSE,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_commands_created ON rover_commands (created_at DESC);
CREATE INDEX idx_commands_ack ON rover_commands (acknowledged) WHERE acknowledged = FALSE;

-- =============================================================================
-- 4. Row Level Security (RLS) Policies
-- =============================================================================

-- Enable RLS on all tables
ALTER TABLE rover_telemetry ENABLE ROW LEVEL SECURITY;
ALTER TABLE sensor_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE rover_commands ENABLE ROW LEVEL SECURITY;

-- Telemetry: Authenticated users can read all, rover API can insert
CREATE POLICY "Authenticated users can read telemetry"
    ON rover_telemetry FOR SELECT
    TO authenticated
    USING (true);

CREATE POLICY "Service role can insert telemetry"
    ON rover_telemetry FOR INSERT
    TO authenticated
    WITH CHECK (true);

-- Sensor history: Authenticated users can read, rover API can insert
CREATE POLICY "Authenticated users can read sensor history"
    ON sensor_history FOR SELECT
    TO authenticated
    USING (true);

CREATE POLICY "Service role can insert sensor history"
    ON sensor_history FOR INSERT
    TO authenticated
    WITH CHECK (true);

-- Commands: Authenticated users can read and insert
CREATE POLICY "Authenticated users can read commands"
    ON rover_commands FOR SELECT
    TO authenticated
    USING (true);

CREATE POLICY "Authenticated users can insert commands"
    ON rover_commands FOR INSERT
    TO authenticated
    WITH CHECK (true);

-- =============================================================================
-- 5. Enable Realtime on key tables
-- =============================================================================
ALTER PUBLICATION supabase_realtime ADD TABLE rover_telemetry;
ALTER PUBLICATION supabase_realtime ADD TABLE sensor_history;
ALTER PUBLICATION supabase_realtime ADD TABLE rover_commands;
