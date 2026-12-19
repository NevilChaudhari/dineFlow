'use client'
import { intervalToDuration } from "date-fns/intervalToDuration";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

interface Table {
    id: string
    table_number: string
    qr_token: string
    status: string
    created_at: string
    occupied_at: string
}

interface props {
    table: Table | null
    onClose: () => void
}

export default function TableDetailsModal({ table, onClose }: props) {
    if (!table) return null;
    const [now, setNow] = useState(new Date());
    useEffect(() => {
        if (!table || table.status != 'occupied' || !table.occupied_at) return;

        const timer = setInterval(() => {
            setNow(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, [table]);

    if (!table) return null;
    let occupiedLabel = null;
    if (table.status == 'occupied' && table.occupied_at) {
        const duration = intervalToDuration({
            start: new Date(table.occupied_at),
            end: now,
        });
        const hours = (duration.days ?? 0) * 24 + (duration.hours ?? 0);
        const minutes = duration.minutes ?? 0;
        const seconds = duration.seconds ?? 0;

        occupiedLabel = `${hours > 0 ? `${hours}h ` : ''}${minutes}m ${seconds}s`;
    }

    return (
        <div className="fixed inset-0 bg-[#24221F]/40 backdrop-blur-sm flex items-center justify-center z-50 p-5">
            <div className="flex flex-col bg-[#F1EEE7] w-full max-w-sm rounded-md border border-[#E5E0D7] overflow-hidden">

                {/* Header */}
                <div className="flex place-content-between items-center px-5 py-4 border-b border-[#E5E0D7]">
                    <span className="font-semibold text-xl">Table T{table.table_number}</span>
                    <button onClick={onClose} className="flex items-center justify-center w-8 h-8 rounded-md hover:bg-[#E8792F]/10 text-[#24221F] cursor-pointer">
                        <X size={18} />
                    </button>
                </div>

                {/* Body */}
                <div className="flex flex-col items-center gap-3 px-5 py-6">
                    <div className="flex w-30 h-30 rounded-xl overflow-hidden p-2">
                        <img src="/Table.png" alt="" className="w-full h-full object-center object-contain" />
                    </div>

                    <span className="font-semibold text-2xl">T{table.table_number}</span>

                    {table.status != 'occupied' && (
                        <div className="bg-[#3D8B55]/20 text-[#176342] border border-[#3D8B55]/30 flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold text-sm">
                            <div className="w-2 h-2 rounded-full bg-[#176342]" />
                            Available
                        </div>
                    )}

                    {table.status == 'occupied' && (
                        <div className="flex items-center justify-center gap-2">
                            <div className="bg-[#B9413E]/20 text-[#922D2D] border border-[#B9413E]/30 flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold text-sm">
                                <div className="w-2 h-2 rounded-full bg-[#922D2D]" />
                                Occupied
                            </div>
                            <span className="font-semibold text-lg text-[#922D2D] tabular-nums">for {occupiedLabel}</span>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center gap-3 px-5 py-4 border-t border-[#E5E0D7]">
                    {false && (
                        <>
                            <button className="flex-1 px-4 py-2 bg-[#3D8B55] text-white text-sm font-medium rounded-md hover:bg-[#3D8B55]/80 transition-colors">Approve</button>
                            <button className="flex-1 px-4 py-2 bg-white text-[#922D2D] text-sm font-medium border border-[#B9413E]/40 rounded-md hover:bg-[#B9413E]/10 transition-colors">Decline</button>
                        </>
                    )}

                    {table.status == 'occupied' && (
                        <button className="w-full px-4 py-2 bg-[#B9413E] text-white text-sm font-medium rounded-md hover:bg-[#B9413E]/80 transition-colors">End Session</button>
                    )}

                    {table.status != 'occupied' && (
                        <button onClick={onClose} className="w-full px-4 py-2 bg-[#FBF1DC] hover:bg-[#FBF1DC]/80 text-[#E8792F] text-sm font-medium rounded-md transition-colors border">Close</button>
                    )}
                </div>
            </div>
        </div>
    )
}