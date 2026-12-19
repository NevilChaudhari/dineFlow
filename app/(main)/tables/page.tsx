'use client'
import { UtensilsCrossed, ScrollText, ChevronUp, IndianRupee } from "lucide-react";
import { useEffect, useState } from "react";
import TableDetailsModal from "./TableDetailsModal";
import { intervalToDuration } from "date-fns/intervalToDuration";
import supabase from "@/lib/supabase/client";

interface Table {
    id: string
    table_number: string
    qr_token: string
    status: string
    created_at: string
    occupied_at: string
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

export default function Tables() {
    const [requests, setRequests] = useState<AccessRequest[]>([]);
    const [sessions, setSessions] = useState<Sessions[]>([]);
    const [tables, setTables] = useState<Table[]>([]);
    const [now, setNow] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        setNow(Date.now());

        const timer = setInterval(() => {
            setNow(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        async function fetchTables() {
            const res = await fetch('/api/tables/get-tables', {
                method: 'GET'
            })

            const result = await res.json();

            if (!result.ok) {
                console.log('cant get menu items');
            }

            setTables(result)
        }
        fetchTables()
    }, [])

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

    async function handleDecision(table: Table, decision: string) {
        if (loading) return
        const requestId = requests.find((session) => session.restaurant_tables.id == table.id)?.id

        try {
            setLoading(true)
            const res = await fetch('/api/access-requests/decision', {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    decision: decision,
                    tableId: table.id,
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

    async function handleRemove(table: Table) {
        if (loading) return
        const requestId = sessions.find((session) => session.table_id == table.id)?.access_request_id

        try {
            setLoading(true)
            const res = await fetch('/api/access-requests/deactivate-session', {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    tableId: table.id,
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

    return (
        <div className="w-full h-full sm:p-10 p-3 gap-10 flex flex-col overflow-y-auto overflow-x-hidden">
            {/* Header */}
            <div className="flex flex-col">
                <span className="text-4xl font-semibold">Tables</span>
                <span className="text-xl">Manage table status and availability</span>
            </div>

            {/* Overview */}
            <div className="sm:flex grid grid-cols-2 gap-2 sm:gap-10">
                {/* card - 1 */}
                <div className="flex items-center justify-center bg-[#E8792F]/20 border-[#E8792F]/30 border rounded-xl sm:px-10 sm:py-5 px-2 py-2 sm:gap-3 gap-2">
                    <div className="flex items-center justify-center w-15 h-15 rounded-md bg-[#E8792F]/20"><UtensilsCrossed color="#E8792F" size={35} /></div>
                    <div className="flex flex-col">
                        <span className="font-semibold text-4xl">{tables.length}</span>
                        <span className="">Total Tables</span>
                    </div>
                </div>
                {/* card - 2 */}
                <div className="flex items-center justify-center bg-[#3D8B55]/20 border-[#3D8B55]/30 border rounded-xl sm:px-10 sm:py-5 px-2 py-2 sm:gap-3 gap-2">
                    <div className="flex items-center justify-center w-15 h-15 rounded-md bg-[#176342]/20"><UtensilsCrossed color="#176342" size={35} /></div>
                    <div className="flex flex-col">
                        <span className="font-semibold text-4xl">{tables.length - sessions.length}</span>
                        <span className="">Available</span>
                    </div>
                </div>
                {/* card - 3 */}
                <div className="flex items-center justify-center bg-[#B9413E]/20 border-[#B9413E]/30 border rounded-xl sm:px-10 sm:py-5 px-2 py-2 sm:gap-3 gap-2">
                    <div className="flex items-center justify-center w-15 h-15 rounded-md bg-[#B9413E]/20"><UtensilsCrossed color="#922D2D" size={35} /></div>
                    <div className="flex flex-col">
                        <span className="font-semibold text-4xl">{sessions.length}</span>
                        <span className="">Occupied</span>
                    </div>
                </div>
                {/* card - 4 */}
                <div className="flex items-center justify-center bg-[#7656A5]/20 border-[#7656A5]/30 border rounded-xl sm:px-10 sm:py-5 px-2 py-2 sm:gap-3 gap-2">
                    <div className="flex items-center justify-center w-15 h-15 rounded-md bg-[#7656A5]/20"><UtensilsCrossed color="#7656A5" size={35} /></div>
                    <div className="flex flex-col">
                        <span className="font-semibold text-4xl">{tables.filter((table) => table.status == 'reserved').length}</span>
                        <span className="">Reserved</span>
                    </div>
                </div>
            </div>

            {/* Tables */}
            <div className="flex flex-col sm:grid grid-cols-4 gap-2 sm:gap-10">
                {[...tables].sort((a, b) => Number(a.table_number) - Number(b.table_number)).map((table) => {
                    const time = sessions.find((session) => session.table_id == table.id)?.created_at
                    const duration = intervalToDuration({
                        start: new Date(time ?? ''),
                        end: new Date(now),
                    });
                    const hours = (duration.days ?? 0) * 24 + (duration.hours ?? 0);
                    const minutes = duration.minutes ?? 0;
                    const seconds = duration.seconds ?? 0;
                    const inRequest = requests.filter((request) => request.restaurant_tables.table_number == Number(table.table_number)).length
                    const inSession = sessions.filter((session) => session.restaurant_tables.table_number == Number(table.table_number)).length
                    return (
                        <div className={`flex sm:flex-col p-5 rounded-xl gap-2 items-center place-content-between sm:justify-start border transition-shadow duration-150 hover:shadow-lg ${inSession > 0 ? 'bg-[#B9413E]/10 border-[#B9413E]/30' : 'border-0 shadow-md'}`}>
                            <div className="flex flex-col items-center justify-center">
                                <div className="flex w-25 h-25 rounded-xl overflow-hidden"><img src="/Table.png" alt="" className="w-full h-full object-center object-cover" /></div>
                                <span className="font-semibold text-xl">T{table.table_number}</span>
                            </div>
                            <div className="flex items-center justify-center gap-2">
                                {inRequest == 0 && (<div className={`${inSession > 0 ? 'bg-[#B9413E]/20 text-[#922D2D] border sm:block hidden' : 'bg-[#3D8B55]/20 text-[#176342] border'} px-3 py-1 rounded-full font-semibold text-sm`}>{inSession > 0 ? 'Occupied' : 'Available'}</div>)}
                                {inSession > 0 && (<span className="font-semibold hidden sm:block text-lg text-[#922D2D] tabular-nums">for {String(hours).padStart(2, "0")}:{String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}</span>)}
                            </div>
                            {inRequest > 0 && (
                                <div className="flex sm:flex-row flex-col items-center sm:gap-3 gap-1">
                                    <button onClick={() => handleDecision(table, "approved")} className="px-4 py-2 bg-[#3D8B55] text-white text-sm font-medium rounded-md hover:bg-[#3D8B55]/80 transition-colors">Approve</button>
                                    <button onClick={() => handleDecision(table, "rejected")} className="px-4 py-2 bg-white text-[#922D2D] text-sm font-medium border border-[#B9413E]/40 rounded-md hover:bg-[#B9413E]/10 transition-colors">Decline</button>
                                </div>
                            )}
                            {inSession > 0 && (
                                <div className="flex flex-col gap-2">
                                    <div className="flex sm:hidden items-center justify-center gap-2">
                                        {inRequest == 0 && (<div className={`${inSession > 0 ? 'bg-[#B9413E]/20 text-[#922D2D] border' : 'bg-[#3D8B55]/20 text-[#176342] border'} px-3 py-1 rounded-full font-semibold text-sm`}>{inSession > 0 ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}` : 'Available'}</div>)}
                                    </div>
                                    <button onClick={() => handleRemove(table)} className="w-full px-4 py-2 bg-[#B9413E] text-white text-sm font-medium rounded-md hover:bg-[#B9413E]/80 transition-colors">End Session</button>
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}