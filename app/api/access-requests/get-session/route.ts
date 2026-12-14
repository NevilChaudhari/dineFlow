import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const supabase = await createSupabaseServerClient()
        const { id } = await request.json();

        if (!id) {
            return NextResponse.json(
                { message: "Session Id is required" },
                { status: 400 }
            );
        }

        const { data, error } = await supabase.from('access_requests').select('id, status').eq('id', id).single();

        if (error) {
            console.error("Supabase insert error:", error);

            return NextResponse.json(
                { message: "Failed to get access request" },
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