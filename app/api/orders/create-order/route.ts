import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

interface Item {
    id: string;
    name: string;
    quantity: number;
    price: number;
}

export async function POST(req: NextRequest) {
    try {
        const { cartItems: items, tableId } = await req.json();

        if (!tableId || !Array.isArray(items) || items.length === 0) {
            return NextResponse.json(
                { error: "Invalid table ID or cart items" },
                { status: 400 }
            );
        }

        const supabase = await createSupabaseServerClient();

        const { data: existingOrder, error: fetchError } = await supabase.from("restaurant_order").select("id").eq("table_id", tableId).maybeSingle();

        if (fetchError) {
            return NextResponse.json(
                { error: fetchError.message },
                { status: 400 }
            );
        }

        let orderId = existingOrder?.id;

        if (!orderId) {
            const { data: newOrder, error: createError } = await supabase.from("restaurant_order").insert({ table_id: tableId }).select("id").single();

            if (createError || !newOrder) {
                return NextResponse.json(
                    { error: createError?.message || "Could not create order" },
                    { status: 400 }
                );
            }

            orderId = newOrder.id;
        }

        const orderItems = items.map((item: Item) => ({
            item_id: item.id,
            order_id: orderId,
            item_quantity: item.quantity,
        }));

        const { data, error } = await supabase.from("order_items").insert(orderItems).select();

        if (error) {
            return NextResponse.json(
                { error: error.message },
                { status: 400 }
            );
        }

        return NextResponse.json({
            message: "Order placed successfully",
            orderId,
            data,
        });

    } catch (error) {
        console.error("Create order error:", error);

        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
