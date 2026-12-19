import { createSupabaseServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import DashboardUI from "./dashboardUI";
import { Suspense } from "react";
import DashboardSkeleton from "./loading";
import NewDashboardUI from "./newDashboardUI";

export default async function DashboardPage() {
    const supabase = await createSupabaseServerClient();

    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
        redirect("/login");
    }

    const { data, error: fetchError } = await supabase.from("users").select("*").eq("id", user.id).single();

    if (fetchError) {
        console.log(fetchError);
    }

    return (
        <Suspense fallback={<DashboardSkeleton />}>
            {/* <DashboardUI user={user} userName={data.username} /> */}
            <NewDashboardUI />
        </Suspense>
    );
}
