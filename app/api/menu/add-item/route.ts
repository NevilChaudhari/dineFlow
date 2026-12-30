import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const supabase = await createSupabaseServerClient()
        const { name, price, category, description, image_url } = await request.json()

        const { data, error } = await supabase.from('restaurant_menu').insert({ name: name, price: price, category: category, description: description, image_url: image_url }).select().single();

        if (error || !data) {
            return NextResponse.json(
                { error: "Cant add new item to menu" },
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

export async function GET() {
    try {
        const supabase = await createSupabaseServerClient()

        const { data, error } = await supabase.from('restaurant_menu').select('*');

        if (error || !data) {
            return NextResponse.json(
                { error: "Cant get menu items to menu" },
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