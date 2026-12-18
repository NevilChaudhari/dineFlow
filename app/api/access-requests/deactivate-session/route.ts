import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    const { tableId, requestId } = await request.json()

    if (!tableId || !requestId) {
        console.log(tableId, requestId);

        return NextResponse.json(
            { message: "Invalid Decision Data" },
            { status: 400 }
        );
    }

    const supabase = await createSupabaseServerClient();

    const { data: restaurant_tables, error: restaurant_tables_error } = await supabase.from("restaurant_tables").update({ status: 'available' }).eq("id", tableId).eq('status', 'occupied').select().single();
    if (restaurant_tables_error || !restaurant_tables) {
        console.log("Unable to deactivate session (restaurant_tables)", restaurant_tables_error);
        return NextResponse.json(
            { error: "Unable to deactivate session (restaurant_tables)" },
            { status: 409 }
        );
    }

    const { data: restaurant_orders, error: restaurant_orders_error } = await supabase.from("restaurant_order").select('id').eq("table_id", tableId).maybeSingle();

    if (restaurant_orders) {
        const { data: restaurant_orders, error: restaurant_orders_error } = await supabase.from("restaurant_order").delete().eq("table_id", tableId);

        if (restaurant_orders_error) {
            console.log("Unable to deactivate session (restaurant_orders)", restaurant_orders_error);
            return NextResponse.json(
                { error: "Unable to deactivate session (restaurant_orders)" },
                { status: 409 }
            );
        }
    }

    const { data, error } = await supabase.from("access_requests").delete().eq("id", requestId).eq('status', 'approved');

    if (error) {
        console.log("Unable to deactivate session (access_request)", error);
        return NextResponse.json(
            { error: "Unable to deactivate session (access_request)" },
            { status: 409 }
        );
    }

    return NextResponse.json({
        success: true,
        decision: "deactivated",
    });
}