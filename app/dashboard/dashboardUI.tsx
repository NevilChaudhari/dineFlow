'use client'

import supabase from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

type props = {
    user: User,
    userName: string
}

export default function DashboardUI({user, userName}: props) {
    const router = useRouter();
    async function handleLogout() {
        await supabase.auth.signOut();

        router.push("/login");
        router.refresh();
    }
    return (
        <main>
            <h1>Dashboard</h1>

            <p>
                Welcome, {userName}
            </p>

                <button onClick={handleLogout} type="submit" className="cursor-pointer">Logout</button>
        </main>
    )
}