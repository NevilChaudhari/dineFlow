'use client'

import { Soup, HandPlatter, Pizza, Coffee, CakeSlice, Plus, BowlChopsticks, Minus } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image";

export default function HomeUI() {
    interface cartItem {
        id: string
        name: string
        quantity: number
        price: number
        image_url: string
    }

    interface Item {
        id: string
        name: string
        price: string
        category: string
        description: string
        image_url: string
        enable: boolean
    }

    const [isCartLoaded, setIsCartLoaded] = useState(false);
    const [cartItems, setCartItems] = useState<cartItem[]>([])
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [menuItems, setMenuItems] = useState<Item[]>([]);

    useEffect(() => {
        async function fetchMenuItems() {
            const res = await fetch('/api/menu/add-item', {
                method: 'GET'
            })

            const result = await res.json();

            if (!result.ok) {
                console.log('cant get menu items');
            }

            setMenuItems(result)
        }
        fetchMenuItems()
    }, [])

    useEffect(() => {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");

        setCartItems(cart);
        setIsCartLoaded(true);
    }, []);

    useEffect(() => {
        if (!isCartLoaded) return;
        localStorage.setItem("cart", JSON.stringify(cartItems));
        window.dispatchEvent(new Event("cartUpdated"));
    }, [cartItems, isCartLoaded]);

    const addItem = (id: string, name: string, price: number, quantity: number, image_url: string) => {
        setCartItems((prev) => [...prev, { id, name, price, quantity, image_url }])
    }

    const changeQuantity = (newQuantity: number, id: string) => {
        setCartItems((prev) => {
            if (newQuantity <= 0) {
                return prev.filter((item) => item.id !== id)
            }
            return (prev).map((item) => item.id === id ? { ...item, quantity: newQuantity } : item)
        })
    }

    return (
        <div className="flex flex-col sm:gap-10 gap-5 w-full sm:py-10 py-5 sm:px-50 px-5">
            {/* Categories */}
            <div className="flex sm:gap-5 gap-3 items-center justify-center">
                <div onClick={() => setSelectedCategory('All')} className={`${selectedCategory == 'All' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex font-semibold sm:font-medium`}>All</div>
                <div onClick={() => setSelectedCategory('Starters')} className={`${selectedCategory == 'Starters' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><Soup /> <span className="sm:flex hidden">Starters</span></div>
                <div onClick={() => setSelectedCategory('Main Course')} className={`${selectedCategory == 'Main Course' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><HandPlatter /> <span className="sm:flex hidden">Main Course</span></div>
                <div onClick={() => setSelectedCategory('Pizza')} className={`${selectedCategory == 'Pizza' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><Pizza /> <span className="sm:flex hidden">Pizza</span></div>
                <div onClick={() => setSelectedCategory('Beverages')} className={`${selectedCategory == 'Beverages' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><Coffee /> <span className="sm:flex hidden">Beverages</span></div>
                <div onClick={() => setSelectedCategory('Desserts')} className={`${selectedCategory == 'Deserts' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><CakeSlice /> <span className="sm:flex hidden">Deserts</span></div>
            </div>

            {/* Item Cards */}
            {menuItems.length <= 0
                ? (<div className="sm:flex hidden flex-col items-center justify-center text-xl font-semibold w-full">
                    <span>Menu is empty!</span>
                    <span className="font-medium text-sm">Looks like there isn't anything to eat yet</span>
                </div>)
                : (
                    <div className="sm:grid sm:grid-cols-4 flex flex-col gap-10">
                        {menuItems.map((i, index) => {
                            const item = cartItems.find((item) => item.id == `${i.id}`)
                            return i.enable == true && (i.category == selectedCategory || selectedCategory == 'All') && (
                                <div key={index} className="flex sm:flex-col shadow-md bg-[#FBF2DF]/10 sm:rounded-lg rounded-2xl">
                                    <div className="sm:w-full sm:h-50 min-w-30 h-30 overflow-hidden sm:rounded-t-lg rounded-2xl"><Image src={i.image_url ?? "/imageError.png"} alt="" width={400} height={300} className="w-full h-full object-cover" /></div>
                                    <div className="flex flex-col sm:px-3 sm:py-2 sm:pb-5 px-5 pt-3 w-full sm:w-auto">
                                        <div className="text-lg sm:font-medium font-semibold">{i.name}</div>
                                        <div className="flex items-center place-content-between">
                                            <div className="text-2xl flex gap-1 font-semibold"><span className="text-[#D66A2C] font-medium">₹</span>{i.price}</div>

                                            {item ? (<div className="sm:flex hidden border-2 border-[#CFC8BC]/30 rounded-full items-center justify-center gap-5">
                                                <div onClick={() => changeQuantity(item.quantity - 1, `${item.id}`)} className="cursor-pointer flex rounded-l-full hover:bg-[#CFC8BC]/20 w-8 h-8 items-center justify-center"><Minus /></div>
                                                {item.quantity}
                                                <div onClick={() => changeQuantity(item.quantity + 1, `${item.id}`)} className="cursor-pointer flex rounded-r-full hover:bg-[#CFC8BC]/20 w-8 h-8 items-center justify-center"><Plus /></div>
                                            </div>)
                                                : <div onClick={() => addItem(`${i.id}`, i.name, Number(i.price), 1, i.image_url)} className="cursor-pointer sm:flex hidden items-center justify-center hover:bg-[#D66A2C] hover:text-white border border-[#D66A2C] text-[#D66A2C] rounded-full px-3 py-1 gap-2">Add <Plus size={18} /></div>}
                                        </div>
                                        {item
                                            ? <div className="flex w-full justify-end">
                                                <div className="flex sm:hidden border-2 border-[#CFC8BC]/30 rounded-full items-center justify-center gap-5">
                                                    <div onClick={() => changeQuantity(item.quantity - 1, `${item.id}`)} className="cursor-pointer flex rounded-l-full bg-[#CFC8BC]/20 w-8 h-8 items-center justify-center"><Minus /></div>
                                                    {item.quantity}
                                                    <div onClick={() => changeQuantity(item.quantity + 1, `${item.id}`)} className="cursor-pointer flex rounded-r-full bg-[#CFC8BC]/20 w-8 h-8 items-center justify-center"><Plus /></div>
                                                </div>
                                            </div>
                                            : (<div className="flex w-full items-center justify-end"><div onClick={() => addItem(`${i.id}`, i.name, Number(i.price), 1, i.image_url)} className="cursor-pointer flex sm:hidden items-center justify-center bg-[#D66A2C] text-white border border-[#D66A2C] text-lg rounded-full px-3 py-1 gap-2">Add <Plus size={18} /></div></div>)}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}

            <div className="flex sm:gap-5 gap-2 items-center justify-center rounded-xl bg-[#E7C077]/50 sm:h-20 h-15 sm:px-20 px-5 mb-15 sm:mb-0">
                <div className="border sm:w-full w-full h-0 border-[#D66A2C]"></div>
                <span className="w-full items-center justify-center font-semibold text-xl gap-10 hidden sm:flex"><BowlChopsticks size={35} />Good Food. Good Mood.</span>
                <span className="w-full flex items-center justify-center font-semibold text-sm gap-3 sm:hidden text-nowrap"><BowlChopsticks size={20} />Good Food. Good Mood.</span>
                <div className="border sm:w-full w-full h-0 border-[#D66A2C]"></div>
            </div>
        </div>
    )
}