"use client";

import React, { useState } from "react";
import {
    Power,
    ArrowUp,
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ShieldAlert,
    Hand,
    Bot,
    Square,
} from "lucide-react";
import type { RoverMode, RoverStatus } from "../lib/types";

interface ControlPanelProps {
    currentMode: RoverMode;
    currentStatus: RoverStatus;
}

export default function ControlPanel({
    currentMode,
    currentStatus,
}: ControlPanelProps) {
    const [sending, setSending] = useState(false);
    const [lastCommand, setLastCommand] = useState<string | null>(null);

    const sendCommand = async (action: string) => {
        setSending(true);
        setLastCommand(action);
        try {
            await fetch("/api/command", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    action,
                    timestamp: new Date().toISOString(),
                }),
            });
        } catch (err) {
            console.error("Command send error:", err);
        }
        setTimeout(() => setSending(false), 200);
    };

    const isEmergency = currentStatus === "emergency_stop";
    const isAuto = currentMode === "autonomous";
    const controlsDisabled = isAuto || isEmergency;

    return (
        <div className="glass-panel flex flex-col">
            <div className="widget-header">
                <div className="widget-title">
                    <Power size={20} /> Rover Controls
                </div>
                {sending && (
                    <span className="text-xs text-blue-400 animate-pulse font-mono">
                        TX...
                    </span>
                )}
            </div>

            {/* Mode Toggle */}
            <div className="flex items-center justify-between mb-6 px-4 py-3 bg-black/20 rounded-xl border border-white/5">
                <div className="flex items-center gap-2">
                    {isAuto ? (
                        <Bot size={16} className="text-emerald-400" />
                    ) : (
                        <Hand size={16} className="text-blue-400" />
                    )}
                    <span className="text-sm text-slate-300 font-medium">
                        {isAuto ? "Autonomous Mode" : "Manual Control"}
                    </span>
                </div>
                <button
                    onClick={() => sendCommand("toggle_mode")}
                    disabled={isEmergency}
                    className="relative cursor-pointer disabled:cursor-not-allowed"
                >
                    <div
                        className={`toggle-track ${isAuto ? "bg-emerald-500" : "bg-slate-600"
                            }`}
                    >
                        <div
                            className={`toggle-knob ${isAuto ? "translate-x-6" : ""
                                }`}
                        />
                    </div>
                </button>
            </div>

            {/* D-Pad Controls */}
            <div className="flex-1 flex flex-col items-center justify-center gap-2 mb-6">
                <button
                    className="control-btn"
                    onClick={() => sendCommand("forward")}
                    disabled={controlsDisabled}
                    title="Forward"
                >
                    <ArrowUp size={24} />
                </button>

                <div className="flex gap-2">
                    <button
                        className="control-btn"
                        onClick={() => sendCommand("left")}
                        disabled={controlsDisabled}
                        title="Turn Left"
                    >
                        <ArrowLeft size={24} />
                    </button>

                    <button
                        className="control-btn-stop"
                        onClick={() => sendCommand("stop")}
                        disabled={controlsDisabled}
                        title="Stop"
                    >
                        <Square size={16} className="text-red-400" />
                    </button>

                    <button
                        className="control-btn"
                        onClick={() => sendCommand("right")}
                        disabled={controlsDisabled}
                        title="Turn Right"
                    >
                        <ArrowRight size={24} />
                    </button>
                </div>

                <button
                    className="control-btn"
                    onClick={() => sendCommand("backward")}
                    disabled={controlsDisabled}
                    title="Backward"
                >
                    <ArrowDown size={24} />
                </button>
            </div>

            {/* Last Command Indicator */}
            {lastCommand && (
                <div className="text-center mb-4">
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                        Last:{" "}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                        {lastCommand.toUpperCase()}
                    </span>
                </div>
            )}

            {/* Emergency Stop */}
            <button
                className="emergency-btn"
                onClick={() => sendCommand("emergency_stop")}
            >
                <ShieldAlert size={22} />
                EMERGENCY STOP
            </button>

            {/* Info messages */}
            {isAuto && !isEmergency && (
                <p className="text-center text-xs text-slate-500 mt-4 font-mono">
                    Autonomous navigation active (ROS2 Nav2). Manual controls locked.
                </p>
            )}
            {isEmergency && (
                <p className="text-center text-xs text-red-400 mt-4 font-mono animate-pulse">
                    ⚠ EMERGENCY STOP ACTIVE — Toggle mode to resume
                </p>
            )}
        </div>
    );
}
