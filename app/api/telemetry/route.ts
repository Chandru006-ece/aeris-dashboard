import { NextResponse } from "next/server";
import { generateLiveData, getGPSTrail } from "../../../lib/mockData";

export async function GET() {
    // In demo mode: generate mock data
    // In production: fetch from Supabase
    const telemetry = generateLiveData();
    const trail = getGPSTrail();

    return NextResponse.json({ telemetry, trail });
}

export async function POST(req: Request) {
    // Rover ingestion endpoint — receives telemetry from Raspberry Pi
    try {
        const data = await req.json();

        // In production: validate API key and insert into Supabase
        // const apiKey = req.headers.get('x-api-key');
        // if (apiKey !== process.env.ROVER_API_KEY) {
        //     return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        // }
        // await supabase.from('rover_telemetry').insert(data);
        // await supabase.from('sensor_history').insert(data.sensors);

        return NextResponse.json({ success: true, received: data });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: "Invalid payload" },
            { status: 400 }
        );
    }
}
