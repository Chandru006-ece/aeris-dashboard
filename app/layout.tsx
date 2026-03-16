import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "../components/AuthProvider";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "AERIS — Rover Mission Control",
    description:
        "Real-time monitoring and control dashboard for the AERIS Autonomous Agricultural Rover. Smart farming powered by ROS2, Supabase, and Next.js.",
    keywords: ["agriculture", "rover", "dashboard", "IoT", "smart farming", "ROS2"],
    authors: [{ name: "AERIS Team" }],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <head>
                <link
                    rel="stylesheet"
                    href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
                    integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
                    crossOrigin=""
                />
            </head>
            <body className={`${inter.variable} font-sans`}>
                <AuthProvider>{children}</AuthProvider>
            </body>
        </html>
    );
}
