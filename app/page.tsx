"use client";

import { useAuth } from "../components/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Dashboard from "../components/Dashboard";

export default function Home() {
    const { user, loading, isDemoMode } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !isDemoMode && !user) {
            router.push("/login");
        }
    }, [user, loading, isDemoMode, router]);

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
                    <p className="text-slate-400 text-sm font-mono">Loading AERIS Systems...</p>
                </div>
            </div>
        );
    }

    if (!isDemoMode && !user) {
        return null; // Redirecting to login
    }

    return (
        <main>
            <Dashboard />
        </main>
    );
}
