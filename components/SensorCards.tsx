"use client";

import React from "react";
import { SensorData } from "../lib/types";
import {
    Droplets,
    FlaskConical,
    Atom,
    Thermometer,
    CloudRain,
    Leaf,
    Zap,
} from "lucide-react";

interface SensorCardsProps {
    sensors: SensorData;
    batteryLevel: number;
}

interface CardConfig {
    label: string;
    value: string;
    unit: string;
    icon: React.ReactNode;
    colorClass: string;
    barColor: string;
    percent: number;
}

export default function SensorCards({ sensors, batteryLevel }: SensorCardsProps) {
    const cards: CardConfig[] = [
        {
            label: "Soil Moisture",
            value: sensors.soilMoisture.toFixed(1),
            unit: "%",
            icon: <Droplets size={20} />,
            colorClass: "text-blue-400",
            barColor: "bg-blue-500",
            percent: sensors.soilMoisture,
        },
        {
            label: "Soil pH",
            value: sensors.soilPH.toFixed(2),
            unit: "pH",
            icon: <FlaskConical size={20} />,
            colorClass: "text-purple-400",
            barColor: "bg-purple-500",
            percent: (sensors.soilPH / 14) * 100,
        },
        {
            label: "Nitrogen (N)",
            value: sensors.nitrogen.toFixed(0),
            unit: "ppm",
            icon: <Atom size={20} />,
            colorClass: "text-cyan-400",
            barColor: "bg-cyan-500",
            percent: Math.min((sensors.nitrogen / 300) * 100, 100),
        },
        {
            label: "Phosphorus (P)",
            value: sensors.phosphorus.toFixed(0),
            unit: "ppm",
            icon: <Leaf size={20} />,
            colorClass: "text-amber-400",
            barColor: "bg-amber-500",
            percent: Math.min((sensors.phosphorus / 100) * 100, 100),
        },
        {
            label: "Potassium (K)",
            value: sensors.potassium.toFixed(0),
            unit: "ppm",
            icon: <Zap size={20} />,
            colorClass: "text-emerald-400",
            barColor: "bg-emerald-500",
            percent: Math.min((sensors.potassium / 400) * 100, 100),
        },
        {
            label: "Temperature",
            value: sensors.temperature.toFixed(1),
            unit: "°C",
            icon: <Thermometer size={20} />,
            colorClass: "text-orange-400",
            barColor: "bg-orange-500",
            percent: Math.min(((sensors.temperature + 10) / 60) * 100, 100),
        },
        {
            label: "Humidity",
            value: sensors.humidity.toFixed(1),
            unit: "%",
            icon: <CloudRain size={20} />,
            colorClass: "text-sky-400",
            barColor: "bg-sky-500",
            percent: sensors.humidity,
        },
        {
            label: "Battery",
            value: batteryLevel.toFixed(1),
            unit: "%",
            icon: <Zap size={20} />,
            colorClass: batteryLevel > 20 ? "text-green-400" : "text-red-400",
            barColor: batteryLevel > 20 ? "bg-green-500" : "bg-red-500",
            percent: batteryLevel,
        },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {cards.map((card) => (
                <div key={card.label} className="stat-card group">
                    <div className="flex items-center gap-2 mb-2">
                        <span className={card.colorClass}>{card.icon}</span>
                        <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                            {card.label}
                        </span>
                    </div>
                    <div className="flex items-baseline gap-1 mb-3">
                        <span className="text-2xl font-bold text-white tabular-nums">
                            {card.value}
                        </span>
                        <span className="text-sm text-slate-500">{card.unit}</span>
                    </div>
                    {/* Progress bar */}
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-700 ease-out ${card.barColor}`}
                            style={{ width: `${Math.min(card.percent, 100)}%` }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}
