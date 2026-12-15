import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    const { decision, tableId, requestId } = await request.json()

    if (!["approved", "rejected"].includes(decision) || !tableId || !requestId) {
        return NextResponse.json(
            { message: "Invalid Decision Data" },
            { status: 400 }
        );
    }

    const supabase = await createSupabaseServerClient();

    if (decision == 'approved') {
        const { data: occupied, error: occupyError } = await supabase.from('restaurant_tables').update({ status: 'occupied', occupied_at: new Date().toISOString() }).eq('id', tableId).eq("status", "available").select("id").maybeSingle();
        if (occupyError || !occupied) {
            console.log("Another request has already occupied this table ", tableId);
            return NextResponse.json(
                { error: "Another request has already occupied this table" },
                { status: 409 }
            );
        }

        const { data: approved, error: approveError } = await supabase.from('access_requests').update({ status: 'approved' }).eq('id', requestId).eq("status", "pending").select("id").maybeSingle();
        if (approveError || !approved) {
            console.log("Approval failed");
            await supabase
                .from("restaurant_tables")
                .update({ status: "available" })
                .eq("id", tableId)
                .eq("status", "occupied");

            return NextResponse.json(
                { error: "Approval failed" },
                { status: 409 }
            );
        }

        const { error: sessionError } = await supabase.from("table_sessions").insert({ table_id: tableId, access_request_id: requestId, status: "active" });

        if (sessionError) {
            console.log("Could not create table session");
            await supabase
                .from("access_requests")
                .update({ status: "pending" })
                .eq("id", requestId)
                .eq("status", "approved");

            await supabase
                .from("restaurant_tables")
                .update({ status: "available" })
                .eq("id", tableId)
                .eq("status", "occupied");

            return NextResponse.json(
                { error: "Could not create table session" },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            decision: "approved",
            message: "Customer access granted",
        });
    }

    if (decision == 'rejected') {
        // const { data, error } = await supabase.from("access_requests").update({ status: "rejected", }).eq("id", requestId).eq("status", "pending").select("id").maybeSingle();
        const { data, error } = await supabase.from("access_requests").delete().eq("id", requestId).eq("status", "pending").select("id").maybeSingle();

        if (error || !data) {
            console.log("Unable to reject request");
            return NextResponse.json(
                { error: "Unable to reject request" },
                { status: 409 }
            );
        }

        return NextResponse.json({
            success: true,
            decision: "rejected",
        });
    }
}