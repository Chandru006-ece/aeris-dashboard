"use client";

import React, { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import dynamic from "next/dynamic";
import type { GPSTrailPoint } from "../lib/types";

// Dynamically import the full map component to avoid SSR issues
const LeafletMap = dynamic(() => import("./LeafletMap"), {
    ssr: false,
    loading: () => (
        <div className="h-full w-full flex items-center justify-center bg-[#0a0f16] rounded-xl">
            <div className="flex flex-col items-center gap-3 text-slate-500">
                <MapPin size={32} className="animate-pulse" />
                <span className="text-sm">Loading Map...</span>
            </div>
        </div>
    ),
});

interface MapViewProps {
    lat: number;
    lng: number;
    trail: GPSTrailPoint[];
}

export default function MapView({ lat, lng, trail }: MapViewProps) {
    return (
        <div className="glass-panel flex flex-col overflow-hidden">
            <div className="widget-header">
                <div className="widget-title">
                    <MapPin size={20} /> GPS Location & Path
                </div>
                <div className="flex items-center gap-2 bg-black/30 px-3 py-1 rounded-full border border-white/10">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-xs font-mono text-slate-400">
                        {lat.toFixed(6)}, {lng.toFixed(6)}
                    </span>
                </div>
            </div>

            <div className="relative flex-1 min-h-[300px] rounded-xl overflow-hidden border border-white/5">
                <LeafletMap lat={lat} lng={lng} trail={trail} />
            </div>
        </div>
    );
}
