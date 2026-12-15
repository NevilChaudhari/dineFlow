'use client'
import { ChefHat, House, UtensilsCrossed, ScrollText, BowlChopsticks, UserRoundGroup, Settings, SquareArrowRightExit } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import supabase from "@/lib/supabase/client"
export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    async function handleLogout() {
        await supabase.auth.signOut();

        router.push("/login");
        router.refresh();
    }
    return (
        <div className="sm:flex hidden flex-col bg-[#3B2A1E] min-w-[15%] text-white gap-10">
            <div className="flex flex-col">
                <div className="flex items-center justify-center py-10">
                    <ChefHat size={50} color="#D66A2C" />
                    <div className="flex flex-col items-start justify-center cursor-pointer">
                        <span className="text-4xl font-semibold">Dine<span className="text-[#E8792F]">Flow</span></span>
                        <span className="text-xs font-medium">Good Food, Good Mood</span>
                    </div>
                </div>
                <div className="border-t border-[#CFC8BC]/50 mx-5" />
            </div>
            <div className="flex flex-col place-content-between w-full h-full">
                <div className="flex flex-col gap-1 pr-5">
                    <button onClick={() => router.push('dashboard')} className={`flex items-center justify-start gap-5 px-5 rounded-r-md h-15 hover:bg-[#D66A2C] ${pathname == '/dashboard' ? 'bg-[#D66A2C]' : ''}`}><House />Dashboard</button>
                    <button onClick={() => router.push('tables')} className={`flex items-center justify-start gap-5 px-5 rounded-r-md h-15 hover:bg-[#D66A2C] ${pathname == '/tables' ? 'bg-[#D66A2C]' : ''}`}><UtensilsCrossed />Tables</button>
                    <button onClick={() => router.push('orders')} className={`flex items-center justify-start gap-5 px-5 rounded-r-md h-15 hover:bg-[#D66A2C] ${pathname == '/orders' ? 'bg-[#D66A2C]' : ''}`}><ScrollText />Orders</button>
                    <button onClick={() => router.push('menu')} className={`flex items-center justify-start gap-5 px-5 rounded-r-md h-15 hover:bg-[#D66A2C] ${pathname == '/menu' ? 'bg-[#D66A2C]' : ''}`}><BowlChopsticks />Menu Management</button>
                    <button onClick={() => router.push('staff')} className={`flex items-center justify-start gap-5 px-5 rounded-r-md h-15 hover:bg-[#D66A2C] ${pathname == '/staff' ? 'bg-[#D66A2C]' : ''}`}><UserRoundGroup />Staff</button>
                    <button onClick={() => router.push('settings')} className={`flex items-center justify-start gap-5 px-5 rounded-r-md h-15 hover:bg-[#D66A2C] ${pathname == '/settings' ? 'bg-[#D66A2C]' : ''}`}><Settings />Settings</button>
                </div>
                <div className="w-full flex flex-col gap-2">
                    <div className="border-t border-[#CFC8BC]/50 mx-5" />
                    <div className="flex flex-col pr-5">
                        <button onClick={() => handleLogout()} className="flex items-center justify-start gap-5 px-5 hover:bg-[#D66A2C] rounded-r-md h-15"><SquareArrowRightExit />Logout</button>
                    </div>
                </div>
            </div>
        </div>
    )
}