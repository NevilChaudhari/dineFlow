import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
    try {
        const supabase = await createSupabaseServerClient()

        const { data, error } = await supabase.from('restaurant_order').select('*, restaurant_tables(*)');

        if (error || !data) {
            return NextResponse.json(
                { error: `Cant get orders: ${error.message}` },
                { status: 400 }
            );
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}