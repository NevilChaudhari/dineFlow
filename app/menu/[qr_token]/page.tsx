import { Suspense } from "react";
import MenuUI from "./menuUI";
import MenuLoading from "./loading";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

interface PageProps {
    params: Promise<{
        qr_token: string;
    }>
}

export default async function Menu({ params }: PageProps) {
    const { qr_token } = await params
    const supabase = await createSupabaseServerClient()

    const { data, error } = await supabase.from('restaurant_tables').select('*').eq('qr_token', qr_token).single();

    if (error || !data) {
        console.error("Table not found:", error);
        notFound();
    };

    return (
        <Suspense fallback={<MenuLoading />}>
            <MenuUI table={data} />
        </Suspense>
    )
}