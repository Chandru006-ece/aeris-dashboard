"use client";

import React, { useEffect, useState, useCallback } from "react";
import { RoverTelemetry, GPSTrailPoint } from "../lib/types";
import ControlPanel from "./ControlPanel";
import TelemetryChart from "./TelemetryChart";
import VideoFeed from "./VideoFeed";
import MapView from "./MapView";
import SensorCards from "./SensorCards";
import Sidebar from "./Sidebar";
import {
    Activity,
    Navigation,
    Wifi,
    Clock,
    AlertTriangle,
} from "lucide-react";

export default function Dashboard() {
    const [telemetry, setTelemetry] = useState<RoverTelemetry | null>(null);
    const [gpsTrail, setGpsTrail] = useState<GPSTrailPoint[]>([]);
    const [activeTab, setActiveTab] = useState("dashboard");
    const [connectionStatus, setConnectionStatus] = useState<"connected" | "reconnecting" | "error">("connected");
    const [lastUpdate, setLastUpdate] = useState<string>("");

    const fetchTelemetry = useCallback(async () => {
        try {
            const res = await fetch("/api/telemetry");
            if (!res.ok) throw new Error("Fetch failed");
            const data = await res.json();
            setTelemetry(data.telemetry || data);
            if (data.trail) {
                setGpsTrail(data.trail);
            } else if (data.gps || data.telemetry?.gps) {
                const gps = data.gps || data.telemetry?.gps;
                setGpsTrail((prev) => {
                    const point: GPSTrailPoint = {
                        lat: gps.lat,
                        lng: gps.lng,
                        timestamp: new Date().toISOString(),
                    };
                    const updated = [...prev, point];
                    return updated.length > 200 ? updated.slice(-200) : updated;
                });
            }
            setConnectionStatus("connected");
            setLastUpdate(new Date().toLocaleTimeString());
        } catch (err) {
            console.error("Telemetry fetch error:", err);
            setConnectionStatus("reconnecting");
        }
    }, []);

    useEffect(() => {
        fetchTelemetry();
        const interval = setInterval(fetchTelemetry, 1000);
        return () => clearInterval(interval);
    }, [fetchTelemetry]);

    if (!telemetry) {
        return (
            <div className="flex h-screen items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
                    <p className="text-slate-400 text-sm font-mono">
                        Initializing AERIS Core Systems...
                    </p>
                </div>
            </div>
        );
    }

    const getStatusBadgeClass = () => {
        switch (telemetry.status) {
            case "emergency_stop":
                return "badge-emergency";
            case "driving":
                return "badge-driving";
            case "idle":
            case "hovering":
                return "badge-active";
            default:
                return "badge-idle";
        }
    };

    return (
        <div className="flex min-h-screen">
            {/* Sidebar */}
            <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

            {/* Main Content */}
            <main className="flex-1 ml-[72px] lg:ml-[240px] p-4 lg:p-6 flex flex-col gap-5 overflow-y-auto">
                {/* Top Header Bar */}
                <header className="glass-panel flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 px-6 py-4">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3">
                            <Activity
                                size={24}
                                className="text-blue-500"
                            />
                            <div>
                                <h1 className="text-xl font-bold text-gradient">
                                    AERIS Mission Control
                                </h1>
                                <p className="text-xs text-slate-500">
                                    Rover ID: {telemetry.roverId} • Smart Agricultural Monitoring
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap">
                        {/* Speed */}
                        <div className="flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-full border border-white/5">
                            <Navigation size={14} className="text-blue-400" />
                            <span className="text-xs font-mono text-slate-300">
                                {telemetry.speedKmh.toFixed(1)} km/h
                            </span>
                        </div>

                        {/* Connection */}
                        <div className="flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-full border border-white/5">
                            <Wifi
                                size={14}
                                className={
                                    connectionStatus === "connected"
                                        ? "text-emerald-400"
                                        : "text-amber-400 animate-pulse"
                                }
                            />
                            <span className="text-xs font-mono text-slate-300">
                                {connectionStatus === "connected" ? "Live" : "Reconnecting"}
                            </span>
                        </div>

                        {/* Last update */}
                        <div className="flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-full border border-white/5">
                            <Clock size={14} className="text-slate-500" />
                            <span className="text-xs font-mono text-slate-400">
                                {lastUpdate}
                            </span>
                        </div>

                        {/* Status badge */}
                        <div className={`status-badge ${getStatusBadgeClass()}`}>
                            {telemetry.status.replace("_", " ").toUpperCase()}
                        </div>

                        {/* Mode badge */}
                        <div
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${telemetry.mode === "autonomous"
                                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                                    : "bg-blue-500/10 text-blue-400 border-blue-500/30"
                                }`}
                        >
                            {telemetry.mode.toUpperCase()}
                        </div>
                    </div>
                </header>

                {/* Emergency Banner */}
                {telemetry.status === "emergency_stop" && (
                    <div className="flex items-center gap-3 px-6 py-3 bg-red-500/10 border border-red-500/30 rounded-2xl animate-pulse">
                        <AlertTriangle size={20} className="text-red-400" />
                        <span className="text-sm text-red-300 font-medium">
                            Emergency Stop Active — All rover systems halted.
                            Toggle mode to resume operations.
                        </span>
                    </div>
                )}

                {/* Dashboard View */}
                {activeTab === "dashboard" && (
                    <div className="flex flex-col gap-5 animate-fade-in">
                        {/* Sensor Cards */}
                        <SensorCards
                            sensors={telemetry.sensors}
                            batteryLevel={telemetry.batteryLevel}
                        />

                        {/* Charts + Map Row */}
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                            <TelemetryChart data={telemetry} />
                            <MapView
                                lat={telemetry.gps.lat}
                                lng={telemetry.gps.lng}
                                trail={gpsTrail}
                            />
                        </div>

                        {/* Camera + Controls Row */}
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                            <VideoFeed />
                            <ControlPanel
                                currentMode={telemetry.mode}
                                currentStatus={telemetry.status}
                            />
                        </div>
                    </div>
                )}

                {/* Map View (full) */}
                {activeTab === "map" && (
                    <div className="flex-1 animate-fade-in">
                        <MapView
                            lat={telemetry.gps.lat}
                            lng={telemetry.gps.lng}
                            trail={gpsTrail}
                        />
                    </div>
                )}

                {/* Controls View (full) */}
                {activeTab === "controls" && (
                    <div className="max-w-lg mx-auto w-full animate-fade-in">
                        <ControlPanel
                            currentMode={telemetry.mode}
                            currentStatus={telemetry.status}
                        />
                    </div>
                )}

                {/* Camera View (full) */}
                {activeTab === "camera" && (
                    <div className="flex-1 animate-fade-in">
                        <VideoFeed />
                    </div>
                )}
            </main>
        </div>
    );
}
