'use client'

import supabase from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type props = {
    user: User,
    userName: string
}

interface AccessRequest {
    id: string
    status: string
    tableId: string
    created_at: string
    restaurant_tables: RestaurantTables
}

interface RestaurantTables {
    id: string
    table_number: number
    qr_token: string
    status: string
}

interface AccessRequestTable {
    id: string
    status: string
    tableId: string
    created_at: string
}

interface Sessions {
    id: string
    status: string
    table_id: string
    created_at: string
    access_request_id: string
    restaurant_tables: RestaurantTables
    access_requests: AccessRequestTable
}

export default function DashboardUI({ user, userName }: props) {
    const router = useRouter();

    const [requests, setRequests] = useState<AccessRequest[]>([]);
    const [sessions, setSessions] = useState<Sessions[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    async function fetchRequests() {
        const { data, error } = await supabase.from('access_requests').select('*,restaurant_tables(*)').eq('status', 'pending').order("created_at", { ascending: false });

        if (error) {
            console.error(error);
            return;
        }

        setRequests(data as unknown as AccessRequest[]);
    }

    async function fetchActiveSessions() {
        const { data, error } = await supabase.from('table_sessions').select('*, restaurant_tables(*), access_requests(*)').eq('status', 'active').order("created_at", { ascending: false });

        if (error) {
            console.error(error);
            return;
        }

        setSessions(data as unknown as Sessions[]);
    }

    useEffect(() => {
        fetchRequests()
        fetchActiveSessions()

        const channel1 = supabase
            .channel("manager-access-requests")
            .on(
                "postgres_changes",
                {
                    event: "*",
                    schema: "public",
                    table: "access_requests",
                },
                (payload) => {
                    console.log("Access request changed:", payload);
                    fetchRequests();
                }
            )
            .subscribe((status, err) => {
                console.log("Access requests channel:", status);

                if (err) {
                    console.error("Channel error:", err);
                }
            });

        const channel2 = supabase
            .channel("manager-sessions")
            .on(
                "postgres_changes",
                {
                    event: "*",
                    schema: "public",
                    table: "table_sessions",
                },
                (payload) => {
                    console.log("Session changed:", payload);
                    fetchActiveSessions();
                }
            )
            .subscribe((status, err) => {
                console.log("Sessions channel:", status);

                if (err) {
                    console.error("Channel error:", err);
                }
            });

        return () => {
            supabase.removeChannel(channel1);
            supabase.removeChannel(channel2);
        };
    }, [])

    async function handleDecision(tableId: string, requestId: string, decision: string) {
        if (loading) return
        try {
            setLoading(true)
            const res = await fetch('/api/access-requests/decision', {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    decision: decision,
                    tableId: tableId,
                    requestId: requestId
                })
            })

            const result = await res.json();
            if (!res.ok) {
                throw new Error(result.error);
            }
            setLoading(false)
        } catch (error) {

        }
    }

    async function handleRemove(tableId: string, requestId: string) {
        if (loading) return
        try {
            setLoading(true)
            const res = await fetch('/api/access-requests/deactivate-session', {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    tableId: tableId,
                    requestId: requestId
                })
            })

            const result = await res.json();
            if (!res.ok) {
                throw new Error(result.error);
            }
            setLoading(false)
        } catch (error) {

        }
    }

    async function handleLogout() {
        await supabase.auth.signOut();

        router.push("/login");
        router.refresh();
    }

    return (
        <main className="min-h-screen bg-[#FAF9F6] text-[#1C1B19]">
            <div className="mx-auto max-w-5xl px-6 py-10">

                <header className="flex items-start justify-between border-b border-[#E4E1D9] pb-6">
                    <div>
                        <h1 className="font-serif text-3xl tracking-tight">Floor dashboard</h1>
                        <p className="mt-1 text-sm text-[#6B6862]">
                            Welcome back, {userName}
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        type="submit"
                        className="cursor-pointer rounded-md border border-[#E4E1D9] px-3 py-1.5 text-sm text-[#6B6862] transition-colors hover:border-[#1C1B19] hover:text-[#1C1B19]"
                    >
                        Log out
                    </button>
                </header>

                <section className="mt-10">
                    <div className="flex items-baseline justify-between">
                        <h2 className="font-serif text-xl">Pending requests</h2>
                        <span className="text-sm text-[#6B6862]">{requests.length}</span>
                    </div>

                    {requests.length === 0 ? (
                        <p className="mt-4 rounded-lg border border-dashed border-[#E4E1D9] px-5 py-6 text-sm text-[#6B6862]">
                            No tables are waiting on approval right now.
                        </p>
                    ) : (
                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {requests.map((request) => (
                                <div
                                    key={request.id}
                                    className="flex items-start gap-4 rounded-lg border border-[#E4E1D9] bg-white p-4 pl-5 [border-left-width:3px] border-l-[#A6793D]"
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-base font-medium">
                                                Table {request.restaurant_tables.table_number}
                                            </h3>
                                            <span className="rounded-full bg-[#A6793D]/10 px-2 py-0.5 text-xs text-[#A6793D]">
                                                Pending
                                            </span>
                                        </div>

                                        <p className="mt-1 text-sm text-[#6B6862]">
                                            Requested {new Date(request.created_at).toLocaleString()}
                                        </p>

                                        <div className="mt-3 flex gap-2">
                                            <button
                                                onClick={() =>
                                                    handleDecision(request.restaurant_tables.id, request.id, "approved")
                                                }
                                                className={`rounded-md px-3 py-1.5 text-sm font-medium text-white transition-colors ${loading ? 'bg-[#A6793D]/50' : 'bg-[#A6793D] hover:bg-[#8F6630]'}`}
                                            >
                                                Approve
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDecision(request.restaurant_tables.id, request.id, "rejected")
                                                }
                                                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${loading ? 'text-[#B3432B]/50' : 'text-[#B3432B] hover:bg-[#B3432B]/10'}`}
                                            >
                                                Decline
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <section className="mt-10">
                    <div className="flex items-baseline justify-between">
                        <h2 className="font-serif text-xl">Seated tables</h2>
                        <span className="text-sm text-[#6B6862]">{sessions.length}</span>
                    </div>

                    {sessions.length === 0 ? (
                        <p className="mt-4 rounded-lg border border-dashed border-[#E4E1D9] px-5 py-6 text-sm text-[#6B6862]">
                            No tables are currently seated.
                        </p>
                    ) : (
                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {sessions.map((session) => (
                                <div
                                    key={session.id}
                                    className="flex items-start gap-4 rounded-lg border border-[#E4E1D9] bg-[#F3F6F2] p-4 pl-5 [border-left-width:3px] border-l-[#4B6B52]"
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-base font-medium">
                                                Table {session.restaurant_tables.table_number}
                                            </h3>
                                            <span className="rounded-full bg-[#4B6B52]/10 px-2 py-0.5 text-xs text-[#4B6B52]">
                                                Occupied
                                            </span>
                                        </div>

                                        <p className="mt-1 text-sm text-[#6B6862]">
                                            Seated {new Date(session.created_at).toLocaleString()}
                                        </p>

                                        <button
                                            onClick={() =>
                                                handleRemove(session.table_id, session.access_request_id)
                                            }
                                            className={`mt-3 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${loading ? 'text-[#B3432B]/50' : 'text-[#B3432B] hover:bg-[#B3432B]/10'}`}
                                        >
                                            End session
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    )
}