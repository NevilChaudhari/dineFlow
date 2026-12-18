import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const { tableId } = await req.json()
        const supabase = await createSupabaseServerClient()

        const { data:OrderData, error:OrderError } = await supabase.from('restaurant_order').select('id').eq('table_id', tableId).single();
        if (OrderError || !OrderData) {
            return NextResponse.json(
                { error: `Cant get order items: ${OrderError.message}` },
                { status: 401 }
            );
        }

        const { data, error } = await supabase.from('order_items').select('*, restaurant_menu(*), restaurant_order(*)').eq('order_id', OrderData.id);

        if (error || !data) {
            return NextResponse.json(
                { error: `Cant get order items: ${error.message}` },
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