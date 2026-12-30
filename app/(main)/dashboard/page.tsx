import { createSupabaseServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import DashboardSkeleton from "./loading";
import NewDashboardUI from "./newDashboardUI";

export default async function DashboardPage() {
    const supabase = await createSupabaseServerClient();

    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
        redirect("/login");
    }

    return (
        <Suspense fallback={<DashboardSkeleton />}>
            <NewDashboardUI />
        </Suspense>
    );
}
