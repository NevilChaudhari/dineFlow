import { createSupabaseServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import TablesSkeleton from "./loading";
import TablesUI from "./TablesUI";

export default async function DashboardPage() {
    const supabase = await createSupabaseServerClient();

    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
        redirect("/login");
    }

    return (
        <Suspense fallback={<TablesSkeleton />}>
            <TablesUI />
        </Suspense>
    );
}
