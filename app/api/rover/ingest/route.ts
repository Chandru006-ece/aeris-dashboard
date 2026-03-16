import { NextResponse } from "next/server";

/**
 * Rover Data Ingestion Endpoint
 *
 * This endpoint receives sensor data from the Raspberry Pi rover.
 * The rover should POST JSON payloads to this URL at regular intervals.
 *
 * Expected payload:
 * {
 *   "rover_id": "AERIS-X1",
 *   "battery_level": 87.5,
 *   "speed_kmh": 4.2,
 *   "mode": "autonomous",
 *   "status": "driving",
 *   "gps": { "lat": 17.385, "lng": 78.4867 },
 *   "sensors": {
 *     "soil_moisture": 42.5,
 *     "soil_ph": 6.8,
 *     "nitrogen": 140,
 *     "phosphorus": 45,
 *     "potassium": 210,
 *     "temperature": 28.5,
 *     "humidity": 65.2
 *   }
 * }
 */
export async function POST(req: Request) {
    try {
        // Validate API key
        const apiKey = req.headers.get("x-api-key");
        const expectedKey = process.env.ROVER_API_KEY;

        if (expectedKey && apiKey !== expectedKey) {
            return NextResponse.json(
                { error: "Unauthorized — Invalid API key" },
                { status: 401 }
            );
        }

        const payload = await req.json();

        // Validate required fields
        if (!payload.rover_id) {
            return NextResponse.json(
                { error: "Missing rover_id" },
                { status: 400 }
            );
        }

        // In production with Supabase:
        // const { createClient } = await import('@supabase/supabase-js');
        // const supabase = createClient(
        //     process.env.NEXT_PUBLIC_SUPABASE_URL!,
        //     process.env.SUPABASE_SERVICE_ROLE_KEY!
        // );
        //
        // // Insert telemetry
        // await supabase.from('rover_telemetry').insert({
        //     rover_id: payload.rover_id,
        //     mode: payload.mode,
        //     status: payload.status,
        //     battery_level: payload.battery_level,
        //     speed_kmh: payload.speed_kmh,
        //     gps_lat: payload.gps?.lat,
        //     gps_lng: payload.gps?.lng,
        // });
        //
        // // Insert sensor data
        // if (payload.sensors) {
        //     await supabase.from('sensor_history').insert({
        //         rover_id: payload.rover_id,
        //         soil_moisture: payload.sensors.soil_moisture,
        //         soil_ph: payload.sensors.soil_ph,
        //         nitrogen: payload.sensors.nitrogen,
        //         phosphorus: payload.sensors.phosphorus,
        //         potassium: payload.sensors.potassium,
        //         temperature: payload.sensors.temperature,
        //         humidity: payload.sensors.humidity,
        //         gps_lat: payload.gps?.lat,
        //         gps_lng: payload.gps?.lng,
        //     });
        // }

        console.log(`[INGEST] Received data from rover: ${payload.rover_id}`);

        return NextResponse.json({
            success: true,
            message: "Data ingested successfully",
            rover_id: payload.rover_id,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        console.error("[INGEST] Error:", error);
        return NextResponse.json(
            { error: "Invalid payload format" },
            { status: 400 }
        );
    }
}
