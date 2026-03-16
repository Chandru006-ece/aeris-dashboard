"use client";

import React, { useState } from "react";
import { Camera, Maximize2, Minimize2, Settings } from "lucide-react";

export default function VideoFeed() {
    const [isExpanded, setIsExpanded] = useState(false);
    const cameraUrl = process.env.NEXT_PUBLIC_CAMERA_URL || "";

    return (
        <div
            className={`glass-panel relative flex flex-col overflow-hidden group ${isExpanded ? "fixed inset-4 z-50" : "min-h-[350px]"
                }`}
        >
            {/* Live indicator */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-black/60 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs font-semibold tracking-wider text-white">
                    LIVE — Cam 1
                </span>
            </div>

            {/* Controls */}
            <div className="absolute top-4 right-4 z-10 flex gap-2">
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="p-2 bg-black/60 rounded-full border border-white/10 text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                    {isExpanded ? (
                        <Minimize2 size={16} />
                    ) : (
                        <Maximize2 size={16} />
                    )}
                </button>
            </div>

            {/* Camera Feed / Placeholder */}
            <div className="absolute inset-0 bg-black flex items-center justify-center">
                {cameraUrl ? (
                    /* Real MJPEG stream from rover */
                    <img
                        src={cameraUrl}
                        alt="Rover Camera Feed"
                        className="w-full h-full object-cover"
                    />
                ) : (
                    /* Simulated camera aesthetic */
                    <>
                        <div
                            className="absolute inset-0 opacity-30 bg-cover bg-center"
                            style={{
                                backgroundImage:
                                    'url("https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop")',
                            }}
                        />

                        {/* Scanline overlay */}
                        <div
                            className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-40"
                            style={{
                                backgroundImage:
                                    "linear-gradient(rgba(18,16,16,0) 50%, rgba(0,0,0,0.25) 50%), linear-gradient(90deg, rgba(255,0,0,0.04), rgba(0,255,0,0.02), rgba(0,0,255,0.04))",
                                backgroundSize: "100% 4px, 3px 100%",
                            }}
                        />

                        {/* Center crosshair */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-white/15 rounded-full pointer-events-none">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-white/30" />
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-white/30" />
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-0.5 bg-white/30" />
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-0.5 bg-white/30" />
                        </div>

                        {/* AI detection demo box */}
                        <div className="absolute top-[35%] left-[55%] w-28 h-28 border border-emerald-500/60 animate-pulse bg-emerald-500/5 pointer-events-none rounded">
                            <div className="absolute -top-6 left-0 bg-emerald-500/90 text-white text-[10px] px-1.5 py-0.5 rounded-sm font-mono">
                                CROP 97%
                            </div>
                        </div>

                        <div className="absolute top-[55%] left-[25%] w-20 h-20 border border-red-500/60 animate-pulse bg-red-500/5 pointer-events-none rounded">
                            <div className="absolute -top-6 left-0 bg-red-500/90 text-white text-[10px] px-1.5 py-0.5 rounded-sm font-mono">
                                WEED 94%
                            </div>
                        </div>
                    </>
                )}

                {/* Bottom HUD */}
                <div className="absolute bottom-4 left-4 z-10 flex gap-3">
                    <div className="bg-black/80 px-2.5 py-1 border border-emerald-500/60 text-emerald-400 font-mono text-xs rounded">
                        NDVI: 0.82
                    </div>
                    <div className="bg-black/80 px-2.5 py-1 text-white text-xs border border-white/20 font-mono rounded">
                        30 FPS
                    </div>
                    <div className="bg-black/80 px-2.5 py-1 text-white text-xs border border-white/20 font-mono rounded">
                        12ms LAT
                    </div>
                </div>

                {/* No camera message */}
                {!cameraUrl && (
                    <div className="absolute bottom-4 right-4 z-10">
                        <div className="bg-black/60 px-3 py-1.5 border border-amber-500/30 text-amber-400 text-xs rounded-full flex items-center gap-2">
                            <Settings size={12} />
                            <span>Demo • Set NEXT_PUBLIC_CAMERA_URL</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
