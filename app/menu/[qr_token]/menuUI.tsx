'use client'

import { BowlChopsticks, CakeSlice, ChevronDown, Coffee, HandPlatter, Menu, Pizza, Lock, ShoppingCart, Soup, Utensils, X, ChefHat, House, ScrollText, UtensilsCrossed, Info } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import HomeUI from "./home";
import CartUI from "./cart";
import supabase from '@/lib/supabase/client'
import OrderUI from "./order";

interface props {
    table: Table
}
interface Table {
    id: string
    table_number: number
    qr_token: string
    status: string
}

export default function MenuUI({ table }: props) {
    const router = useRouter();

    interface cartItem {
        id: string
        name: string
        quantity: number
        price: number
    }

    type pages = 'Home' | 'Menu' | 'About' | 'Your Order' | 'Cart';

    const [cartItems, setCartItems] = useState<cartItem[]>([])
    const [selectedPage, setSelectedPage] = useState<pages>('Home')
    const [openMenu, setOpenMenu] = useState<boolean>(false)
    const [cartQuantity, setCartQuantity] = useState<number>(0)
    const [requestStatus, setRequestStatus] = useState<string>('')
    const [requestId, setRequestId] = useState<string>('')

    async function sendRequest() {
        try {
            console.log('sent req');
            setRequestStatus("sending");

            if (!table.qr_token || !table.id || requestStatus !== '') return;

            const res = await fetch('/api/access-requests/create-session', {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    qr_token: table.qr_token,
                    table_id: table.id,
                })
            })

            const result = await res.json();
            if (!res.ok) {
                throw new Error(result.error);
            }

            setRequestId(result.id)
            setRequestStatus(result.status)

            sessionStorage.setItem("access-session-id", result.id);

        } catch (error) {

        }
    }

    async function getRequest(sessionId: string) {
        try {
            setRequestStatus("fetching...");

            if (!table.qr_token || !table.id || requestStatus !== '') return;

            const res = await fetch('/api/access-requests/get-session', {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: sessionId
                })
            })

            const result = await res.json();
            if (!res.ok) {
                sessionStorage.removeItem("access-session-id");
                sendRequest()
                throw new Error(result.error);
            }

            setRequestId(result.id)
            setRequestStatus(result.status)

            sessionStorage.setItem("access-session-id", result.id);

        } catch (error) {

        }
    }

    const sessionId = sessionStorage.getItem("access-session-id");
    useEffect(() => {
        console.log(sessionId);

        if (!sessionId) {
            sendRequest()
        } else {
            getRequest(sessionId)
        }
    }, [table])

    const requestStatusRef = useRef(requestStatus);

    useEffect(() => {
        requestStatusRef.current = requestStatus;
    }, [requestStatus]);

    useEffect(() => {
        if (!sessionId) return;

        const channel = supabase
            .channel(`manager-specific-request-${sessionId}`)
            .on(
                "postgres_changes",
                {
                    event: "UPDATE",
                    schema: "public",
                    table: "access_requests",
                    filter: `id=eq.${sessionId}`,
                },
                (payload) => {
                    console.log("Request status:", payload.new.status);
                    setRequestStatus(payload.new.status);
                }
            )
            .on(
                "postgres_changes",
                {
                    event: "DELETE",
                    schema: "public",
                    table: "access_requests",
                },
                (payload) => {
                    console.log("DELETE EVENT:", payload);

                    if (String(payload.old?.id) === String(sessionId)) {
                        setRequestStatus("deleted");
                    }
                }
            )
            .subscribe((status) => {
                console.log("Realtime subscription:", status);
            });

        return () => {
            supabase.removeChannel(channel);
        };
    }, [sessionId]);

    useEffect(() => {
        const handleCartUpdate = () => {
            const cart = JSON.parse(localStorage.getItem("cart") || "[]");
            setCartItems(cart);
        };
        window.addEventListener("cartUpdated", handleCartUpdate);

        return () => {
            window.removeEventListener("cartUpdated", handleCartUpdate);
        };
    }, []);

    useEffect(() => {
        if (cartItems.length <= 0 || !cartItems) return
        console.log(!cartItems);
        let quantity = 0
        cartItems.map((item) => quantity += item.quantity)
        setCartQuantity(quantity)
    }, [cartItems])

    if (requestStatus !== 'approved') {
        const lockMessages: Record<string, { title: string; body: string }> = {
            rejected: {
                title: "Access declined",
                body: "The host didn't approve this table request. Ask a staff member for help.",
            },
            pending: {
                title: "Waiting for approval",
                body: "A staff member needs to approve this table before you can order.",
            },
        };

        const { title, body } = lockMessages[requestStatus] ?? {
            title: "Checking your table...",
            body: "Hang tight while we confirm access for this table.",
        };

        return (
            <div className="bg-[#F7F5F0] w-full h-screen flex items-center justify-center px-6">
                <div className="flex flex-col items-center text-center gap-4 max-w-sm">
                    <div className="w-14 h-14 rounded-full bg-[#493126] flex items-center justify-center">
                        <Lock color="#D66A2C" size={24} />
                    </div>

                    <span className="text-2xl font-semibold text-[#24221F]">{title}</span>
                    <span className="text-sm text-[#6B6862]">{body}</span>

                    <div className="bg-white px-4 py-2 rounded-full border border-[#CFC8BC] font-medium mt-2">
                        Table: {table.table_number}
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className={`bg-[#F7F5F0] relative w-full h-screen`}>
            {/* Navbar */}
            <div className="flex items-center h-[10%] gap-10 text-[#24221F] place-content-around">

                {/* Menu */}
                <div className="flex gap-10 sm:hidden">
                    <div onClick={() => setOpenMenu(!openMenu)} className={`font-semibold cursor-pointer transition-all duration-100`}>{openMenu ? <X size={25} /> : <Menu size={25} />}</div>
                </div>

                {/* Logo */}
                <div onClick={() => { router.push("/menu"); setSelectedPage('Home') }} className="flex items-center justify-center py-10">
                    <ChefHat size={50} color="#D66A2C" />
                    <div className="flex flex-col items-start justify-center cursor-pointer">
                        <span className="text-4xl font-semibold">Dine<span className="text-[#E8792F]">Flow</span></span>
                        <span className="text-xs font-medium">Good Food, Good Mood</span>
                    </div>
                </div>

                {/* Tabs */}
                <div className="sm:flex gap-10 hidden">
                    <div onClick={() => setSelectedPage('Home')} className={`hover:border-[#D66A2C] hover:text-[#D66A2C] ${selectedPage == 'Home' ? 'text-[#D66A2C] border-[#D66A2C]' : 'border-transparent'} font-semibold cursor-pointer border-b-2 transition-all duration-100`}>Home</div>
                    {/* <div onClick={() => setSelectedPage('Menu')} className={`hover:border-[#D66A2C] hover:text-[#D66A2C] ${selectedPage == 'Menu' ? 'text-[#D66A2C] border-[#D66A2C]' : 'border-transparent'} font-semibold cursor-pointer border-b-2 transition-all duration-100`}>Menu</div> */}
                    <div onClick={() => setSelectedPage('About')} className={`hover:border-[#D66A2C] hover:text-[#D66A2C] ${selectedPage == 'About' ? 'text-[#D66A2C] border-[#D66A2C]' : 'border-transparent'} font-semibold cursor-pointer border-b-2 transition-all duration-100`}>About</div>
                    <div onClick={() => setSelectedPage('Your Order')} className={`hover:border-[#D66A2C] hover:text-[#D66A2C] ${selectedPage == 'Your Order' ? 'text-[#D66A2C] border-[#D66A2C]' : 'border-transparent'} font-semibold cursor-pointer border-b-2 transition-all duration-100`}>Your Order</div>
                </div>


                <div className="gap-5 flex">
                    {/* Table */}
                    <div className="sm:flex hidden cursor-pointer bg-white gap-2 px-4 h-10 items-center justify-center rounded-full border border-[#CFC8BC] hover:border-[#D66A2C] transition-all duration-100 font-medium">
                        <span>Table: {table.table_number}</span>
                    </div>

                    <div className="sm:flex hidden cursor-pointer bg-white gap-2 px-4 h-10 items-center justify-center rounded-full border border-[#CFC8BC] hover:border-[#D66A2C] transition-all duration-100 font-medium">
                        <span>{requestStatus}</span>
                    </div>

                    {/* Cart */}
                    <div onClick={() => setSelectedPage(selectedPage === 'Cart' ? 'Home' : 'Cart')} className={`flex relative hover:text-[#D66A2C] w-10 h-10 items-center justify-center rounded-full cursor-pointer transition-all duration-100 ${selectedPage == 'Cart' ? 'text-[#D66A2C]' : ''}`}>
                        <ShoppingCart />
                        <div className="absolute flex top-0 right-0 bg-red-500 rounded-full w-4 h-4 text-xs items-center justify-center text-white">{cartQuantity}</div>
                    </div>
                </div>
            </div>

            {openMenu && (<div className="absolute z-99 top-20 left-0 flex flex-col bg-[#3B2A1E] min-w-full text-white gap-10">
                <div className="flex flex-col place-content-between w-full h-full">
                    <div className="flex flex-col gap-1 p-5">
                        <button onClick={() => { setSelectedPage('Home'); setOpenMenu(false) }} className={`flex items-center justify-start gap-5 px-5 rounded-md h-15 hover:bg-[#D66A2C] ${selectedPage == 'Home' ? 'bg-[#D66A2C]' : ''}`}><House />Dashboard</button>
                        <button onClick={() => { setSelectedPage('Your Order'); setOpenMenu(false) }} className={`flex items-center justify-start gap-5 px-5 rounded-md h-15 hover:bg-[#D66A2C] ${selectedPage == 'Your Order' ? 'bg-[#D66A2C]' : ''}`}><ScrollText />Your Orders</button>
                        <button onClick={() => { setSelectedPage('About'); setOpenMenu(false) }} className={`flex items-center justify-start gap-5 px-5 rounded-md h-15 hover:bg-[#D66A2C] ${selectedPage == 'About' ? 'bg-[#D66A2C]' : ''}`}><Info />About</button>
                    </div>
                    <div className="w-full flex flex-col gap-2">
                        <div className="border-t border-[#CFC8BC]/50 mx-5" />
                    </div>
                </div>
            </div>)}

            {/* Header */}
            <div className="relative flex items-center justify-center sm:h-[30%] h-[20%] sm:px-100 px-3 overflow-hidden bg-[#2E1C14]">

                {/* Warm spotlight glow, like a pendant lamp over the table */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(214,106,44,0.35),transparent_70%)]" />

                {/* Fine linen-weave texture */}
                <div
                    className="absolute inset-0 opacity-[0.08]"
                    style={{ backgroundImage: `repeating-linear-gradient(45deg, #fff 0px, #fff 1px, transparent 1px, transparent 10px), repeating-linear-gradient(-45deg, #fff 0px, #fff 1px, transparent 1px, transparent 10px)`, }}
                />

                {/* Vignette to keep edges dark and focus center */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_100%_at_50%_50%,transparent_50%,rgba(0,0,0,0.45))]" />

                <div className="relative flex flex-col items-center justify-center sm:gap-3">
                    {selectedPage == 'Home' && (<span className="text-white sm:text-5xl text-4xl">Our Menu</span>)}
                    {selectedPage == 'Cart' && (<span className="text-white sm:text-5xl text-4xl">Your Cart</span>)}
                    {selectedPage == 'Your Order' && (<span className="text-white sm:text-5xl text-4xl">Track Your Order</span>)}

                    {selectedPage == 'Home' && (<span className="text-white sm:text-2xl text-sm">Delicious dishes, crafted with love</span>)}
                    {selectedPage == 'Cart' && (<span className="text-white sm:text-2xl text-sm">Review your items before placing order</span>)}
                    {selectedPage == 'Your Order' && (<span className="text-white sm:text-2xl text-sm">Sit back and relax. We're preparing your delicious food!</span>)}

                    <div className="flex items-center justify-center gap-3 w-full">
                        <div className="border w-full h-0 border-[#D66A2C]/60"></div>
                        <div className="relative flex items-center justify-center">
                            <div className="absolute w-10 h-10 rounded-full bg-[#D66A2C]/30 blur-md" />
                            <Utensils color="#D66A2C" size={30} className="relative w-50 sm:flex hidden" />
                            <Utensils color="#D66A2C" size={20} className="relative w-25 flex sm:hidden" />
                        </div>
                        <div className="border w-full h-0 border-[#D66A2C]/60"></div>
                    </div>
                </div>
            </div>

            {selectedPage == 'Home' && (<HomeUI />)}
            {selectedPage == 'Cart' && (<CartUI setSelectedPage={setSelectedPage} tableId={table.id} />)}
            {selectedPage == 'Your Order' && (<OrderUI setSelectedPage={setSelectedPage} table_id={table.id} />)}

        </div>
    )
}