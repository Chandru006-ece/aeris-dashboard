import { NextResponse } from "next/server";
import { executeCommand } from "../../../lib/mockData";

export async function POST(req: Request) {
    try {
        const cmd = await req.json();

        // In demo mode: process locally
        const result = executeCommand(cmd);

        // In production with Supabase:
        // await supabase.from('rover_commands').insert({
        //     rover_id: 'AERIS-X1',
        //     action: cmd.action,
        //     payload: cmd.payload || null,
        //     issued_by: session?.user?.id,
        // });

        return NextResponse.json({ success: true, result });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: "Invalid command payload" },
            { status: 400 }
        );
    }
}
