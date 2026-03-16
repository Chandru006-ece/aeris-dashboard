"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { isSupabaseConfigured, supabase } from "../lib/supabase";
import type { User, Session } from "@supabase/supabase-js";

interface AuthContextType {
    user: User | null;
    session: Session | null;
    loading: boolean;
    isDemoMode: boolean;
    signIn: (email: string, password: string) => Promise<{ error: string | null }>;
    signUp: (email: string, password: string) => Promise<{ error: string | null }>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    session: null,
    loading: true,
    isDemoMode: false,
    signIn: async () => ({ error: null }),
    signUp: async () => ({ error: null }),
    signOut: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);
    const isDemoMode = !isSupabaseConfigured();

    useEffect(() => {
        if (isDemoMode) {
            // Demo mode: skip auth entirely
            setLoading(false);
            return;
        }

        // Get initial session
        supabase!.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setUser(session?.user ?? null);
            setLoading(false);
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase!.auth.onAuthStateChange(
            (_event, session) => {
                setSession(session);
                setUser(session?.user ?? null);
            }
        );

        return () => subscription.unsubscribe();
    }, [isDemoMode]);

    const signIn = useCallback(async (email: string, password: string) => {
        if (isDemoMode) return { error: null };
        const { error } = await supabase!.auth.signInWithPassword({ email, password });
        return { error: error?.message ?? null };
    }, [isDemoMode]);

    const signUp = useCallback(async (email: string, password: string) => {
        if (isDemoMode) return { error: null };
        const { error } = await supabase!.auth.signUp({ email, password });
        return { error: error?.message ?? null };
    }, [isDemoMode]);

    const signOut = useCallback(async () => {
        if (isDemoMode) return;
        await supabase!.auth.signOut();
    }, [isDemoMode]);

    return (
        <AuthContext.Provider value={{ user, session, loading, isDemoMode, signIn, signUp, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}
