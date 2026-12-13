'use client'

import { BowlChopsticks, CakeSlice, ChevronDown, Coffee, HandPlatter, Menu, Pizza, Plus, ShoppingCart, Soup, Utensils, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function MenuUI() {
    const router = useRouter();
    const [selectedPage, setSelectedPage] = useState('Home')
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [openMenu, setOpenMenu] = useState(false)

    return (
        <div className="bg-[#F7F5F0] w-full h-screen">
            {/* Navbar */}
            <div className="flex items-center h-[10%] gap-10 text-[#24221F] border-b place-content-around">

                {/* Logo */}
                <div onClick={() => router.push("/menu")} className="flex flex-col items-center justify-center cursor-pointer">
                    <span className="text-3xl font-semibold">Dine<span className="text-[#D66A2C]">Flow</span></span>
                    <span className="text-xs font-medium">Good Food, Good Mood</span>
                </div>

                {/* Tabs */}
                <div className="sm:flex gap-10 hidden">
                    <div onClick={() => setSelectedPage('Home')} className={`hover:border-[#D66A2C] hover:text-[#D66A2C] ${selectedPage == 'Home' ? 'text-[#D66A2C] border-[#D66A2C]' : 'border-transparent'} font-semibold cursor-pointer border-b-2 transition-all duration-100`}>Home</div>
                    <div onClick={() => setSelectedPage('Menu')} className={`hover:border-[#D66A2C] hover:text-[#D66A2C] ${selectedPage == 'Menu' ? 'text-[#D66A2C] border-[#D66A2C]' : 'border-transparent'} font-semibold cursor-pointer border-b-2 transition-all duration-100`}>Menu</div>
                    <div onClick={() => setSelectedPage('About')} className={`hover:border-[#D66A2C] hover:text-[#D66A2C] ${selectedPage == 'About' ? 'text-[#D66A2C] border-[#D66A2C]' : 'border-transparent'} font-semibold cursor-pointer border-b-2 transition-all duration-100`}>About</div>
                </div>

                {/* Menu */}
                <div className="flex gap-10 sm:hidden">
                    <div onClick={() => setOpenMenu(!openMenu)} className={`font-semibold cursor-pointer transition-all duration-100`}>{openMenu ? <X size={25} /> : <Menu size={25} />}</div>
                </div>

                <div className="sm:flex hidden gap-5">
                    {/* Table */}
                    <div className="flex cursor-pointer bg-white gap-2 px-4 h-10 items-center justify-center rounded-full border border-[#CFC8BC] hover:border-[#D66A2C] transition-all duration-100 font-medium">
                        <span>Table: T12</span>
                        <ChevronDown size={20} color="#80500B" />
                    </div>

                    {/* Cart */}
                    <div className="sm:flex hidden relative hover:text-[#D66A2C] w-10 h-10 items-center justify-center rounded-full cursor-pointer transition-all duration-100">
                        <ShoppingCart />
                        <div className="absolute flex top-0 right-0 bg-red-500 rounded-full w-4 h-4 text-sm items-center justify-center text-white">2</div>
                    </div>
                </div>
            </div>

            {/* Header */}
            <div className=" flex items-center sm:h-[30%] h-[20%] sm:px-100 px-3 bg-[#493126] bg-[url('/sample1.png')] bg-center bg-cover bg-no-repeat ">
                <div className="flex flex-col items-center justify-center sm:gap-3">
                    <span className="text-white sm:text-8xl text-4xl">Our Menu</span>
                    <span className="text-white sm:text-2xl text-sm">Delicious dishes, crafted with love</span>
                    <div className="flex items-center justify-center px-10 gap-3 w-full">
                        <div className="border w-full h-0 border-[#D66A2C]"></div>
                        <Utensils color="#D66A2C" size={30} className="w-50 sm:flex hidden" />
                        <Utensils color="#D66A2C" size={20} className="w-25 flex sm:hidden" />
                        <div className="border w-full h-0 border-[#D66A2C]"></div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:gap-10 gap-5 w-full sm:py-10 py-5 sm:px-50 px-5">
                {/* Categories */}
                <div className="flex sm:gap-5 gap-3 items-center justify-center">
                    <div onClick={() => setSelectedCategory('All')} className={`${selectedCategory == 'All' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex font-semibold sm:font-medium`}>All</div>
                    <div onClick={() => setSelectedCategory('Starters')} className={`${selectedCategory == 'Starters' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><Soup /> <span className="sm:flex hidden">Starters</span></div>
                    <div onClick={() => setSelectedCategory('Main Course')} className={`${selectedCategory == 'Main Course' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><HandPlatter /> <span className="sm:flex hidden">Main Course</span></div>
                    <div onClick={() => setSelectedCategory('Pizza')} className={`${selectedCategory == 'Pizza' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><Pizza /> <span className="sm:flex hidden">Pizza</span></div>
                    <div onClick={() => setSelectedCategory('Beverages')} className={`${selectedCategory == 'Beverages' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><Coffee /> <span className="sm:flex hidden">Beverages</span></div>
                    <div onClick={() => setSelectedCategory('Deserts')} className={`${selectedCategory == 'Deserts' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><CakeSlice /> <span className="sm:flex hidden">Deserts</span></div>
                </div>

                {/* Item Cards */}
                <div className="sm:grid sm:grid-cols-4 flex flex-col gap-10">
                    {Array(8).fill(0).map((_, index) => {
                        return (
                            <div className="flex sm:flex-col shadow bg-[#FBF2DF]/10 sm:rounded-lg rounded-2xl">
                                <div className="sm:w-full sm:h-50 min-w-30 h-30 overflow-hidden sm:rounded-t-lg rounded-2xl"><img src={`/sample${index + 2}.png`} alt="" className="w-full h-full object-cover" /></div>
                                <div className="flex flex-col sm:px-3 sm:py-2 sm:pb-5 px-5 pt-3 w-full sm:w-auto">
                                    <div className="text-lg sm:font-medium font-semibold">Garlic Bread</div>
                                    <div className="flex items-center place-content-between">
                                        <div className="text-2xl flex gap-1 font-semibold"><span className="text-[#D66A2C] font-medium">₹</span>{index}</div>
                                        <div className="cursor-pointer sm:flex hidden items-center justify-center hover:bg-[#D66A2C] hover:text-white border border-[#D66A2C] text-[#D66A2C] rounded-full px-3 py-1 gap-2">Add <Plus size={18} /></div>
                                    </div>
                                    <div className="flex w-full items-center justify-end"><div className="cursor-pointer flex sm:hidden items-center justify-center bg-[#D66A2C] text-white border border-[#D66A2C] text-lg rounded-full px-3 py-1 gap-2">Add <Plus size={18} /></div></div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="flex sm:gap-5 gap-2 items-center justify-center rounded-xl bg-[#E7C077]/50 sm:h-20 h-15 sm:px-20 px-5 mb-15">
                    <div className="border sm:w-full w-full h-0 border-[#D66A2C]"></div>
                    <span className="w-full items-center justify-center font-semibold text-xl gap-10 hidden sm:flex"><BowlChopsticks size={35} />Good Food. Good Mood.</span>
                    <span className="w-full flex items-center justify-center font-semibold text-sm gap-3 sm:hidden text-nowrap"><BowlChopsticks size={20} />Good Food. Good Mood.</span>
                    <div className="border sm:w-full w-full h-0 border-[#D66A2C]"></div>
                </div>
            </div>
        </div>
    )
}