'use client'

import { BowlChopsticks, CakeSlice, ChevronDown, Coffee, HandPlatter, Menu, Pizza, Plus, ShoppingCart, Soup, Utensils, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import HomeUI from "./home";
import CartUI from "./cart";

export default function MenuUI() {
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
        let quantity = 0
        cartItems.map((item) => quantity += item.quantity)
        setCartQuantity(quantity)
    }, [cartItems])

    return (
        <div className="bg-[#F7F5F0] w-full h-screen">
            {/* Navbar */}
            <div className="flex items-center h-[10%] gap-10 text-[#24221F] place-content-around">

                {/* Menu */}
                <div className="flex gap-10 sm:hidden">
                    <div onClick={() => setOpenMenu(!openMenu)} className={`font-semibold cursor-pointer transition-all duration-100`}>{openMenu ? <X size={25} /> : <Menu size={25} />}</div>
                </div>

                {/* Logo */}
                <div onClick={() => {router.push("/menu"); setSelectedPage('Home')}} className="flex flex-col items-center justify-center cursor-pointer">
                    <span className="text-3xl font-semibold">Dine<span className="text-[#D66A2C]">Flow</span></span>
                    <span className="text-xs font-medium">Good Food, Good Mood</span>
                </div>

                {/* Tabs */}
                <div className="sm:flex gap-10 hidden">
                    <div onClick={() => setSelectedPage('Home')} className={`hover:border-[#D66A2C] hover:text-[#D66A2C] ${selectedPage == 'Home' ? 'text-[#D66A2C] border-[#D66A2C]' : 'border-transparent'} font-semibold cursor-pointer border-b-2 transition-all duration-100`}>Home</div>
                    <div onClick={() => setSelectedPage('Menu')} className={`hover:border-[#D66A2C] hover:text-[#D66A2C] ${selectedPage == 'Menu' ? 'text-[#D66A2C] border-[#D66A2C]' : 'border-transparent'} font-semibold cursor-pointer border-b-2 transition-all duration-100`}>Menu</div>
                    <div onClick={() => setSelectedPage('About')} className={`hover:border-[#D66A2C] hover:text-[#D66A2C] ${selectedPage == 'About' ? 'text-[#D66A2C] border-[#D66A2C]' : 'border-transparent'} font-semibold cursor-pointer border-b-2 transition-all duration-100`}>About</div>
                    <div onClick={() => setSelectedPage('Your Order')} className={`hover:border-[#D66A2C] hover:text-[#D66A2C] ${selectedPage == 'Your Order' ? 'text-[#D66A2C] border-[#D66A2C]' : 'border-transparent'} font-semibold cursor-pointer border-b-2 transition-all duration-100`}>Your Order</div>
                </div>


                <div className="gap-5 flex">
                    {/* Table */}
                    <div className="sm:flex hidden cursor-pointer bg-white gap-2 px-4 h-10 items-center justify-center rounded-full border border-[#CFC8BC] hover:border-[#D66A2C] transition-all duration-100 font-medium">
                        <span>Table: T12</span>
                        <ChevronDown size={20} color="#80500B" />
                    </div>

                    {/* Cart */}
                    <div onClick={() => setSelectedPage(selectedPage === 'Cart' ? 'Home' : 'Cart')} className={`flex relative hover:text-[#D66A2C] w-10 h-10 items-center justify-center rounded-full cursor-pointer transition-all duration-100 ${selectedPage == 'Cart' ? 'text-[#D66A2C]' : ''}`}>
                        <ShoppingCart />
                        <div className="absolute flex top-0 right-0 bg-red-500 rounded-full w-4 h-4 text-xs items-center justify-center text-white">{cartQuantity}</div>
                    </div>
                </div>
            </div>

            {/* Header */}
            <div className=" flex items-center sm:h-[30%] h-[20%] sm:px-100 px-3 bg-[#493126] bg-[url('/sample1.png')] bg-center bg-cover bg-no-repeat ">
                <div className="flex flex-col items-center justify-center sm:gap-3">
                    {selectedPage == 'Home' && (<span className="text-white sm:text-8xl text-4xl">Our Menu</span>)}
                    {selectedPage == 'Cart' && (<span className="text-white sm:text-8xl text-4xl">Your Cart</span>)}

                    {selectedPage == 'Home' && (<span className="text-white sm:text-2xl text-sm">Delicious dishes, crafted with love</span>)}
                    {selectedPage == 'Cart' && (<span className="text-white sm:text-2xl text-sm">Review your items before placing order</span>)}

                    <div className="flex items-center justify-center px-10 gap-3 w-full">
                        <div className="border w-full h-0 border-[#D66A2C]"></div>
                        <Utensils color="#D66A2C" size={30} className="w-50 sm:flex hidden" />
                        <Utensils color="#D66A2C" size={20} className="w-25 flex sm:hidden" />
                        <div className="border w-full h-0 border-[#D66A2C]"></div>
                    </div>
                </div>
            </div>

            {selectedPage == 'Home' && (<HomeUI />)}
            {selectedPage == 'Cart' && (<CartUI setSelectedPage={setSelectedPage} />)}

        </div>
    )
}