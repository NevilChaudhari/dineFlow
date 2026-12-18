import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    interface Item {
        id: string
        name: string
        quantity: number
        price: number
    }
    try {
        const { cartItems: items, tableId } = await req.json()
        const supabase = await createSupabaseServerClient()

        const { data:orderData, error:orderError } = await supabase.from('restaurant_order').insert({table_id: tableId}).select().single();
        if (orderError || !orderData) {
            return NextResponse.json(
                { error: `Cant place your order: ${orderError!.message}` },
                { status: 400 }
            );
        }
        
        const orderItems = items.map((item: Item) => ({
            item_id: item.id,
            order_id: orderData.id,
            item_quantity: item.quantity,
        }));
        console.log(orderItems, tableId);

        const { data, error } = await supabase.from('order_items').insert(orderItems).select();
        if (error || !data) {
            return NextResponse.json(
                { error: `Cant place your order: ${error.message}` },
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