"use client";

import React from "react";
import {
    LayoutDashboard,
    Map,
    Gamepad2,
    Camera,
    LogOut,
    Leaf,
    Radio,
} from "lucide-react";
import { useAuth } from "./AuthProvider";

interface SidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "map", label: "Map View", icon: Map },
    { id: "controls", label: "Controls", icon: Gamepad2 },
    { id: "camera", label: "Camera", icon: Camera },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
    const { user, isDemoMode, signOut } = useAuth();

    return (
        <aside className="fixed left-0 top-0 h-screen w-[72px] lg:w-[240px] flex flex-col bg-[#0c1119]/80 backdrop-blur-xl border-r border-white/5 z-40">
            {/* Brand */}
            <div className="flex items-center gap-3 px-4 py-5 border-b border-white/5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <Leaf size={20} className="text-white" />
                </div>
                <div className="hidden lg:block">
                    <h1 className="text-base font-bold text-gradient">AERIS</h1>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">
                        Mission Control
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 px-2 space-y-1">
                {navItems.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group cursor-pointer
                                ${isActive
                                    ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                    : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                                }`}
                        >
                            <item.icon
                                size={20}
                                className={`flex-shrink-0 ${isActive ? "text-blue-400" : "text-slate-500 group-hover:text-white"
                                    }`}
                            />
                            <span className="hidden lg:block text-sm font-medium">
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </nav>

            {/* Connection Status */}
            <div className="px-3 py-3 mx-2 mb-2 rounded-xl bg-black/20 border border-white/5">
                <div className="flex items-center gap-2">
                    <Radio size={14} className="text-emerald-400 animate-pulse" />
                    <span className="hidden lg:block text-xs text-emerald-400 font-medium">
                        {isDemoMode ? "Demo Mode" : "Connected"}
                    </span>
                </div>
            </div>

            {/* User / Sign Out */}
            <div className="border-t border-white/5 p-3">
                <button
                    onClick={() => signOut()}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200 cursor-pointer"
                >
                    <LogOut size={18} className="flex-shrink-0" />
                    <span className="hidden lg:block text-sm font-medium">
                        {isDemoMode
                            ? "Demo User"
                            : user?.email?.split("@")[0] ?? "Sign Out"}
                    </span>
                </button>
            </div>
        </aside>
    );
}
