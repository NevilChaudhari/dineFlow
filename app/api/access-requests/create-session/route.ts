import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const supabase = await createSupabaseServerClient()
        const { qr_token, table_id } = await request.json();

        if (!qr_token || !table_id) {
            return NextResponse.json(
                { message: "QR token is required" },
                { status: 400 }
            );
        }

        if (typeof qr_token !== "string") {
            return NextResponse.json(
                { error: "Invalid QR token" },
                { status: 400 }
            );
        }

        const { data: table, error: tableError } = await supabase.from("restaurant_tables").select("id, table_number, status").eq("qr_token", qr_token).single();

        if (tableError || !table || table.status !== "available") {
            return NextResponse.json(
                { error: "Table is unavailable" },
                { status: 403 }
            );
        }

        const { data, error } = await supabase.from('access_requests').insert({ tableId: table_id, status: 'pending' }).select('id, status').single();

        if (error) {
            console.error("Supabase insert error:", error);

            return NextResponse.json(
                { message: "Failed to create access request" },
                { status: 500 }
            );
        }

        return NextResponse.json(data);

    } catch (error) {
        console.error("Access request error:", error);

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}