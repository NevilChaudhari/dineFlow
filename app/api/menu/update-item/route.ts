import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const supabase = await createSupabaseServerClient()
        const { newValue, id } = await req.json()

        console.log('start')
        console.log(newValue)

        const { data, error } = await supabase.from('restaurant_menu').update({ enable: newValue }).eq('id', id).select().single()
        if (error || !data) {
            return NextResponse.json(
                { error: "Cant update enable of menu item" },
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