import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const supabase = await createSupabaseServerClient();

        const {
            data: { user },
            error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const body = await request.json();
        const { username } = body;

        if (typeof username !== "string" || !username.trim()) {
            return NextResponse.json(
                { message: "Username is required" },
                { status: 400 }
            );
        }

        const { data, error } = await supabase
            .from("users")
            .insert({
                username: username.trim(),
            })
            .select()
            .single();

        if (error) {
            return NextResponse.json(
                { message: error.message },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { message: "User created successfully", data },
            { status: 201 }
        );
    } catch (error) {
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}