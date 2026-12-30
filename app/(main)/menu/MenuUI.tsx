'use client'

import { Soup, HandPlatter, Pizza, Coffee, CakeSlice, Search, Ellipsis, Plus } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image";
import { setWithOptions } from "date-fns/fp";
import LoadingAnimation from "@/app/components/loading";
import AddMenuItemModal from "../dashboard/addItem";

interface Item {
    id: string
    name: string
    price: string
    category: string
    description: string
    image_url: string
    enable: boolean
}

export default function MenuUI() {
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [search, setSearch] = useState('')
    const [searchEnable, setSearchEnable] = useState(false)
    const [menuItems, setMenuItems] = useState<Item[]>([]);
    const [menuItemsOptions, setMenuItemsOptions] = useState('');
    const [loading, setLoading] = useState(false);
    const [isAddItemOpen, setIsAddItemOpen] = useState(false);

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

    async function switchEnable(newValue: boolean, id: string) {
        if (loading) return
        setLoading(true)
        const res = await fetch('/api/menu/update-item', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ newValue: newValue, id: id })
        })
        const result = await res.json();

        if (!res.ok) {
            console.log('cant get menu items');
            setLoading(false)
            return
        }

        setMenuItems(prev => prev.map(item => item.id == id ? { ...item, enable: newValue } : item))
        setLoading(false)
    }

    async function addItem(item: Item) {
        try {
            const res = await fetch('/api/menu/add-item', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(item)
            });

            if (!res.ok) {
                console.log("Can't add item to menu");
                return;
            }

            const result = await res.json();

            setMenuItems((prev) => [...prev, result]);

        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="w-full h-full sm:p-10 p-3 gap-10 flex flex-col overflow-y-auto overflow-x-hidden mb-10">
            {/* Header */}
            <div className="flex flex-col">
                <span className="text-4xl font-semibold">Menu</span>
                <span className="text-xl">Manage your restaurant menu items</span>
            </div>

            <div className="flex flex-col sm:flex-row place-content-between sm:gap-0 gap-5">
                {/* Categories */}
                <div className="flex sm:gap-5 gap-3 items-center justify-start">
                    {!searchEnable && (<div onClick={() => setSelectedCategory('All')} className={`${selectedCategory == 'All' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex font-semibold sm:font-medium`}>All</div>)}
                    {!searchEnable && (<div onClick={() => setSelectedCategory('Starters')} className={`${selectedCategory == 'Starters' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><Soup /> <span className="sm:flex hidden">Starters</span></div>)}
                    {!searchEnable && (<div onClick={() => setSelectedCategory('Main Course')} className={`${selectedCategory == 'Main Course' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><HandPlatter /> <span className="sm:flex hidden">Main Course</span></div>)}
                    {!searchEnable && (<div onClick={() => setSelectedCategory('Pizza')} className={`${selectedCategory == 'Pizza' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><Pizza /> <span className="sm:flex hidden">Pizza</span></div>)}
                    {!searchEnable && (<div onClick={() => setSelectedCategory('Beverages')} className={`${selectedCategory == 'Beverages' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><Coffee /> <span className="sm:flex hidden">Beverages</span></div>)}
                    {!searchEnable && (<div onClick={() => setSelectedCategory('Desserts')} className={`${selectedCategory == 'Deserts' ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><CakeSlice /> <span className="sm:flex hidden">Deserts</span></div>)}
                    {searchEnable && (<div className="flex sm:hidden bg-white w-[83.6%] h-full border-[#CFC8BC] border rounded-full px-2 items-center gap-2">
                        {/* <Search /> */}
                        <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" className="w-full h-full outline-0" placeholder="Search dishes..." />
                    </div>)}
                    <div onClick={() => setSearchEnable(!searchEnable)} className={`sm:hidden ${searchEnable ? 'bg-[#D66A2C] text-white' : 'hover:bg-[#D66A2C]/70'} border-[#CFC8BC] border hover:text-white cursor-pointer rounded-full w-12 h-12 sm:w-auto sm:h-auto items-center justify-center sm:px-5 sm:py-2 flex gap-5 font-medium`}><Search /></div>
                </div>

                {/* Add Item */}
                <div className="sm:flex hidden items-center justify-center">
                    <button onClick={() => setIsAddItemOpen(true)} className="text-white hover:bg-[#E8792F]/80 bg-[#E8792F] py-2 px-4 font-bold rounded-full flex items-center justify-center gap-2"><Plus />Add Item</button>
                </div>

                {/* Add Item */}
                <div className="flex sm:hidden items-center justify-center w-full">
                    <button onClick={() => setIsAddItemOpen(true)} className="text-white w-full hover:bg-[#E8792F]/80 bg-[#E8792F] py-2 px-4 font-bold rounded-full flex items-center justify-center gap-2"><Plus />Add Item</button>
                </div>

                {/* Search */}
                <div className="sm:flex hidden bg-white w-[20%] border-[#CFC8BC] border rounded-full px-2 items-center gap-2">
                    <Search />
                    <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" className="w-full h-full outline-0" placeholder="Search dishes..." />
                </div>
            </div>

            {/* Cards */}
            <div className="flex">
                {/* Card Sample */}
                <div className="sm:grid flex flex-col grid-cols-5 gap-2 w-full">
                    {menuItems.sort((a, b) => b.name.localeCompare(a.name)).map((item, index) => {
                        return ((item.category == selectedCategory || selectedCategory == 'All') && item.name.toLowerCase().includes(search.toLowerCase())) && (
                            <div key={index} className={`flex sm:flex-col shadow-md bg-[#FBF2DF]/10 sm:rounded-lg rounded-2xl ${item.enable ? '' : 'opacity-50'} truncate`}>
                                <div className="sm:w-full sm:h-50 min-w-30 h-30 overflow-hidden sm:rounded-t-lg rounded-2xl relative">
                                    <div onClick={() => setMenuItemsOptions(menuItemsOptions == item.id ? '' : item.id)} className="absolute bg-white px-2 py-1 top-2 right-2 shadow rounded-md cursor-pointer hover:bg-white/70"><Ellipsis /></div>
                                    {menuItemsOptions == item.id && (<div className="absolute bg-white px-2 py-1 top-11 right-2 shadow rounded-md cursor-pointer hover:bg-white/70">Options</div>)}
                                    <Image src={item.image_url ?? "/imageError.png"} alt="" width={400} height={300} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex flex-col sm:px-3 sm:py-2 sm:pb-5 px-5 pt-3 w-full sm:w-auto">
                                    <div className="text-lg sm:font-medium font-semibold truncate">{item.name}</div>
                                    <div className="flex items-center place-content-between">
                                        <div className="flex items-center place-content-between">
                                            <div className="text-2xl flex gap-1 font-semibold"><span className="text-[#D66A2C] font-medium">₹</span>{item.price}</div>
                                        </div>
                                        {loading && (<LoadingAnimation />)}
                                        {!loading && (<div onClick={() => switchEnable(!item.enable, item.id)} className={`${item.enable ? 'bg-[#D66A2C] place-content-end' : 'bg-gray-500/25'} p-1 flex items-center rounded-full w-13 h-7 cursor-pointer`}><div className="w-5 h-5 bg-white rounded-full"></div></div>)}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            <AddMenuItemModal
                open={isAddItemOpen}
                onClose={() => setIsAddItemOpen(false)}
                onAdd={(item) => addItem(item as Item)}
            />
        </div>
    )
}