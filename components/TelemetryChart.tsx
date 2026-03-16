"use client";

import React, { useEffect, useRef, useState } from "react";
import { Chart, registerables } from "chart.js";
import { Line, Bar } from "react-chartjs-2";
import { RoverTelemetry, SensorHistoryPoint } from "../lib/types";
import { Droplets, BarChart3 } from "lucide-react";

// Register Chart.js components globally
Chart.register(...registerables);

interface TelemetryChartProps {
    data: RoverTelemetry;
}

const MAX_POINTS = 30;

const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 300 } as const,
    scales: {
        x: {
            ticks: { color: "#64748b", font: { size: 10 }, maxTicksLimit: 8 },
            grid: { color: "rgba(255,255,255,0.04)" },
            border: { display: false },
        },
        y: {
            ticks: { color: "#64748b", font: { size: 10 } },
            grid: { color: "rgba(255,255,255,0.04)" },
            border: { display: false },
        },
    },
    plugins: {
        legend: {
            display: true,
            position: "top" as const,
            labels: {
                color: "#94a3b8",
                boxWidth: 8,
                boxHeight: 8,
                usePointStyle: true,
                pointStyle: "circle" as const,
                font: { size: 11 },
            },
        },
        tooltip: {
            backgroundColor: "rgba(15, 23, 42, 0.95)",
            borderColor: "rgba(255,255,255,0.1)",
            borderWidth: 1,
            titleColor: "#fff",
            bodyColor: "#94a3b8",
            cornerRadius: 8,
            padding: 10,
        },
    },
    elements: {
        point: { radius: 0, hoverRadius: 4 },
        line: { tension: 0.4 },
    },
};

export default function TelemetryChart({ data }: TelemetryChartProps) {
    const [history, setHistory] = useState<SensorHistoryPoint[]>([]);
    const [activeChart, setActiveChart] = useState<"moisture" | "npk">("moisture");

    useEffect(() => {
        setHistory((prev) => {
            const now = new Date();
            const time = `${now.getHours().toString().padStart(2, "0")}:${now
                .getMinutes()
                .toString()
                .padStart(2, "0")}:${now.getSeconds().toString().padStart(2, "0")}`;

            const point: SensorHistoryPoint = {
                time,
                soilMoisture: data.sensors.soilMoisture,
                soilPH: data.sensors.soilPH,
                nitrogen: data.sensors.nitrogen,
                phosphorus: data.sensors.phosphorus,
                potassium: data.sensors.potassium,
                temperature: data.sensors.temperature,
                humidity: data.sensors.humidity,
            };
            const updated = [...prev, point];
            if (updated.length > MAX_POINTS) return updated.slice(-MAX_POINTS);
            return updated;
        });
    }, [data]);

    const labels = history.map((p) => p.time);

    const moistureChartData = {
        labels,
        datasets: [
            {
                label: "Soil Moisture (%)",
                data: history.map((p) => p.soilMoisture),
                borderColor: "#3b82f6",
                backgroundColor: "rgba(59, 130, 246, 0.1)",
                fill: true,
                borderWidth: 2,
            },
            {
                label: "Temperature (°C)",
                data: history.map((p) => p.temperature),
                borderColor: "#f97316",
                backgroundColor: "rgba(249, 115, 22, 0.1)",
                fill: true,
                borderWidth: 2,
            },
            {
                label: "Humidity (%)",
                data: history.map((p) => p.humidity),
                borderColor: "#06b6d4",
                backgroundColor: "rgba(6, 182, 212, 0.1)",
                fill: true,
                borderWidth: 2,
            },
        ],
    };

    const npkChartData = {
        labels: ["Nitrogen (N)", "Phosphorus (P)", "Potassium (K)"],
        datasets: [
            {
                label: "NPK Levels (ppm)",
                data: [
                    data.sensors.nitrogen,
                    data.sensors.phosphorus,
                    data.sensors.potassium,
                ],
                backgroundColor: [
                    "rgba(6, 182, 212, 0.7)",
                    "rgba(245, 158, 11, 0.7)",
                    "rgba(16, 185, 129, 0.7)",
                ],
                borderColor: [
                    "#06b6d4",
                    "#f59e0b",
                    "#10b981",
                ],
                borderWidth: 2,
                borderRadius: 8,
            },
        ],
    };

    return (
        <div className="glass-panel flex flex-col">
            {/* Tab header */}
            <div className="widget-header">
                <div className="widget-title">
                    {activeChart === "moisture" ? (
                        <Droplets size={20} />
                    ) : (
                        <BarChart3 size={20} />
                    )}
                    {activeChart === "moisture"
                        ? "Environment Trends"
                        : "NPK Nutrient Levels"}
                </div>
                <div className="flex gap-1 bg-black/20 p-1 rounded-lg">
                    <button
                        onClick={() => setActiveChart("moisture")}
                        className={`px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${activeChart === "moisture"
                                ? "bg-blue-500/20 text-blue-400"
                                : "text-slate-500 hover:text-white"
                            }`}
                    >
                        Trends
                    </button>
                    <button
                        onClick={() => setActiveChart("npk")}
                        className={`px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${activeChart === "npk"
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "text-slate-500 hover:text-white"
                            }`}
                    >
                        NPK
                    </button>
                </div>
            </div>

            <div className="flex-1 min-h-[260px] w-full">
                {activeChart === "moisture" ? (
                    <Line data={moistureChartData} options={chartOptions} />
                ) : (
                    <Bar
                        data={npkChartData}
                        options={{
                            ...chartOptions,
                            scales: {
                                ...chartOptions.scales,
                                y: {
                                    ...chartOptions.scales.y,
                                    beginAtZero: true,
                                },
                            },
                            plugins: {
                                ...chartOptions.plugins,
                                legend: { display: false },
                            },
                        }}
                    />
                )}
            </div>

            {/* pH gauge inline */}
            <div className="mt-4 flex items-center gap-4 px-2 py-3 bg-black/20 rounded-xl border border-white/5">
                <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 uppercase tracking-wider">
                        Soil pH
                    </span>
                    <span className="text-lg font-bold text-purple-400 tabular-nums">
                        {data.sensors.soilPH.toFixed(2)}
                    </span>
                </div>
                <div className="flex-1 h-2 bg-gradient-to-r from-red-500 via-yellow-400 via-green-500 to-blue-500 rounded-full relative">
                    <div
                        className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full border-2 border-purple-400 shadow-lg transition-all duration-500"
                        style={{
                            left: `${(data.sensors.soilPH / 14) * 100}%`,
                            transform: "translate(-50%, -50%)",
                        }}
                    />
                </div>
                <div className="flex gap-2 text-[10px] text-slate-500">
                    <span>0</span>
                    <span>7</span>
                    <span>14</span>
                </div>
            </div>
        </div>
    );
}
