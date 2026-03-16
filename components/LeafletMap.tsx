"use client";

import React, { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import type { GPSTrailPoint } from "../lib/types";

// Fix default marker icon issue with Webpack/Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
    iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface LeafletMapProps {
    lat: number;
    lng: number;
    trail: GPSTrailPoint[];
}

function MapRecenter({ lat, lng }: { lat: number; lng: number }) {
    const map = useMap();
    useEffect(() => {
        map.setView([lat, lng], map.getZoom(), { animate: true });
    }, [lat, lng, map]);
    return null;
}

export default function LeafletMap({ lat, lng, trail }: LeafletMapProps) {
    const trailPositions: [number, number][] = trail.map((p) => [p.lat, p.lng]);

    return (
        <MapContainer
            center={[lat, lng]}
            zoom={18}
            scrollWheelZoom={true}
            className="h-full w-full z-0"
            style={{ height: "100%", width: "100%", minHeight: "300px" }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapRecenter lat={lat} lng={lng} />

            {/* Rover path trail */}
            {trailPositions.length > 1 && (
                <Polyline
                    positions={trailPositions}
                    pathOptions={{
                        color: "#3b82f6",
                        weight: 3,
                        opacity: 0.7,
                        dashArray: "5, 8",
                    }}
                />
            )}

            {/* Rover marker */}
            <Marker position={[lat, lng]}>
                <Popup>
                    <div className="text-sm">
                        <strong>AERIS-X1</strong>
                        <br />
                        Lat: {lat.toFixed(6)}
                        <br />
                        Lng: {lng.toFixed(6)}
                    </div>
                </Popup>
            </Marker>
        </MapContainer>
    );
}
