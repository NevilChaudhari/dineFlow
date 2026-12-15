'use client'
import { BowlChopsticks, ChefHat, House, Menu, ScrollText, Settings, UserRoundGroup, UtensilsCrossed, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
    const router = useRouter()
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false)
    return (
        <div className="sm:hidden relative p-3 flex items-center">
            <div onClick={() => setMenuOpen(!menuOpen)} className="absolute">
                {menuOpen ? <X /> : <Menu />}
            </div>
            <div className="flex items-center justify-center mx-auto">
                <ChefHat size={50} color="#D66A2C" />
                <div className="flex flex-col items-center justify-center cursor-pointer">
                    <span className="text-4xl font-semibold">Dine<span className="text-[#E8792F]">Flow</span></span>
                    <span className="text-xs font-medium">Good Food, Good Mood</span>
                </div>
            </div>
            {menuOpen && (<div className="absolute top-20 left-0 flex flex-col bg-[#3B2A1E] min-w-full text-white gap-10">
                <div className="flex flex-col place-content-between w-full h-full">
                    <div className="flex flex-col gap-1 p-5">
                        <button onClick={() => {router.push('dashboard'); setMenuOpen(false)}} className={`flex items-center justify-start gap-5 px-5 rounded-md h-15 hover:bg-[#D66A2C] ${pathname == '/dashboard' ? 'bg-[#D66A2C]' : ''}`}><House />Dashboard</button>
                        <button onClick={() => {router.push('tables'); setMenuOpen(false)}} className={`flex items-center justify-start gap-5 px-5 rounded-md h-15 hover:bg-[#D66A2C] ${pathname == '/tables' ? 'bg-[#D66A2C]' : ''}`}><UtensilsCrossed />Tables</button>
                        <button onClick={() => {router.push('orders'); setMenuOpen(false)}} className={`flex items-center justify-start gap-5 px-5 rounded-md h-15 hover:bg-[#D66A2C] ${pathname == '/orders' ? 'bg-[#D66A2C]' : ''}`}><ScrollText />Orders</button>
                        <button onClick={() => {router.push('menu'); setMenuOpen(false)}} className={`flex items-center justify-start gap-5 px-5 rounded-md h-15 hover:bg-[#D66A2C] ${pathname == '/menu' ? 'bg-[#D66A2C]' : ''}`}><BowlChopsticks />Menu Management</button>
                        <button onClick={() => {router.push('staff'); setMenuOpen(false)}} className={`flex items-center justify-start gap-5 px-5 rounded-md h-15 hover:bg-[#D66A2C] ${pathname == '/staff' ? 'bg-[#D66A2C]' : ''}`}><UserRoundGroup />Staff</button>
                        <button onClick={() => {router.push('settings'); setMenuOpen(false)}} className={`flex items-center justify-start gap-5 px-5 rounded-md h-15 hover:bg-[#D66A2C] ${pathname == '/settings' ? 'bg-[#D66A2C]' : ''}`}><Settings />Settings</button>
                    </div>
                    <div className="w-full flex flex-col gap-2">
                        <div className="border-t border-[#CFC8BC]/50 mx-5" />
                        {/* <div className="flex pr-5">
                            <button onClick={() => handleLogout()} className="flex items-center justify-start gap-5 px-5 hover:bg-[#D66A2C] rounded-r-md h-15"><SquareArrowRightExit />Logout</button>
                        </div> */}
                    </div>
                </div>
            </div>)}
        </div>
    )
}