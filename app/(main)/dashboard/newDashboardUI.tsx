'use client'
import { ArrowUp, ChevronUp, ClipboardMinus, Eye, IndianRupee, Minus, MoveRight, Plus, ScrollText, UserRound, Utensils, UtensilsCrossed } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AddMenuItemModal from "./addItem";
import { formatDistanceToNowStrict, intervalToDuration } from "date-fns";
import Image from "next/image";

interface Item {
    id: string
    name: string
    price: string
    category: string
    description: string
    image_url: string
}

interface Table {
    id: string
    table_number: string
    qr_token: string
    status: string
    created_at: string
    occupied_at: string
}

interface RestaurantOrder {
    id: number
    table_id: string
    status: string
    created_at: string
    restaurant_tables: Table
}

export default function NewDashboardUI() {
    const router = useRouter();
    const [isAddItemOpen, setIsAddItemOpen] = useState(false);
    const [menuItems, setMenuItems] = useState<Item[]>([]);
    const [tables, setTables] = useState<Table[]>([]);
    const [orders, setOrders] = useState<RestaurantOrder[]>([]);

    const [now, setNow] = useState<number>(0);

    useEffect(() => {
        async function getOrders() {
            const res = await fetch('/api/orders/get-all-orders')
            const result = await res.json()
            console.log(result);
            if (!res.ok) {
                return
            }
            setOrders(result)
        }
        getOrders()
    }, [])

    useEffect(() => {
        setNow(Date.now());

        const timer = setInterval(() => {
            setNow(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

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
        fetchMenuItems()
        fetchTables()
    }, [])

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

    useEffect(() => {
        console.log('Updated menuItems:', menuItems);
    }, [menuItems]);

    return (
        <div className="w-full h-full sm:p-10 p-3 gap-10 flex flex-col overflow-y-auto overflow-x-hidden">
            {/* cards */}
            <div className="sm:flex grid grid-cols-2 gap-2 sm:gap-10">
                {/* card - 1 */}
                <div className="flex flex-col items-start justify-center bg-[#E8792F]/20 border-[#E8792F]/30 border rounded-xl sm:px-10 sm:py-5 px-2 py-2 sm:gap-3 gap-2">
                    <div className="flex items-start justify-center sm:gap-8 gap-3">
                        <div className="flex items-center justify-center w-15 h-15 rounded-md bg-[#E8792F]/20"><UtensilsCrossed color="#E8792F" size={35} /></div>
                        <div className="flex flex-col">
                            <span className="font-semibold">Total Tables</span>
                            <span className="font-semibold text-4xl">{tables.length}</span>
                            <span className="">{tables.filter((table) => table.status == 'occupied').length} occupied</span>
                        </div>
                    </div>
                    <div className="sm:flex hidden w-full h-1.5 bg-[#E8792F]/20 rounded-md"><div className={`flex h-1.5 bg-[#E8792F] rounded-md`} style={{ width: `${tables.length > 0 ? (tables.filter((table) => table.status === 'occupied').length / tables.length) * 100 : 0}%` }} /></div>
                </div>

                {/* card - 2 */}
                <div className="flex flex-col items-start justify-center bg-[#3D8B55]/20 border-[#3D8B55]/30 border rounded-xl sm:px-10 sm:py-5 px-2 py-2 sm:gap-3 gap-2">
                    <div className="flex items-start justify-center sm:gap-8 gap-3">
                        <div className="flex items-center justify-center w-15 h-15 rounded-md bg-[#3D8B55]/20"><ScrollText color="#3D8B55" size={35} /></div>
                        <div className="flex flex-col">
                            <span className="font-semibold">Today's orders</span>
                            <span className="font-semibold text-4xl">{orders.length}</span>
                            <span className="text-[#176342] flex"><ChevronUp />12%</span>
                        </div>
                    </div>
                    <div className="sm:flex hidden w-full h-1.5 bg-[#3D8B55]/20 rounded-md"><div className="flex w-[50%] h-1.5 bg-[#3D8B55] rounded-md" style={{ width: `${orders.length * 10}%` }} /></div>
                </div>
                {/* card - 3 */}
                <div className="flex flex-col items-start justify-center bg-[#397FA3]/20 border-[#397FA3]/30 border rounded-xl sm:px-10 sm:py-5 px-2 py-2 sm:gap-3 gap-2">
                    <div className="flex items-start justify-center sm:gap-8 gap-3">
                        <div className="flex items-center justify-center w-15 h-15 rounded-md bg-[#397FA3]/20"><IndianRupee color="#397FA3" size={35} /></div>
                        <div className="flex flex-col">
                            <span className="font-semibold">Total Revenue</span>
                            <span className="font-semibold sm:text-4xl text-3xl">₹12,480</span>
                            <span className="text-[#176342] flex"><ChevronUp />18%</span>
                        </div>
                    </div>
                    <div className="sm:flex hidden w-full h-1.5 bg-[#397FA3]/20 rounded-md"><div className="flex w-[50%] h-1.5 bg-[#397FA3] rounded-md" /></div>
                </div>
            </div>

            <div className="flex sm:flex-row flex-col gap-5">
                {/* Table Management */}
                <div className="flex flex-col bg-[#F1EEE7] w-full sm:max-w-[75%] rounded-md p-5 gap-5 border border-[#E5E0D7]">
                    <div className="flex place-content-between">
                        <span className="font-semibold text-xl">Table Management</span>
                        <button onClick={() => router.push('tables')} className="flex items-center justify-center gap-1 text-[#E8792F] cursor-pointer hover:text-[#E8792F]/70">View All <MoveRight size={15} /></button>
                    </div>

                    <div className="sm:grid sm:grid-cols-4 flex sm:gap-10 gap-3 overflow-auto">
                        {/* Table Cards */}
                        {[...tables].sort((a, b) => Number(a.table_number) - Number(b.table_number)).map((table, index) => {
                            const duration = intervalToDuration({
                                start: new Date(table.occupied_at),
                                end: new Date(now),
                            });
                            const hours = (duration.days ?? 0) * 24 + (duration.hours ?? 0);
                            const minutes = duration.minutes ?? 0;
                            const seconds = duration.seconds ?? 0;
                            return table.status == 'available'
                                ? (
                                    < div key={index} className="flex flex-col items-start justify-center bg-[#3D8B55]/20 border-[#3D8B55]/30 border rounded-xl px-5 py-5 gap-3" >
                                        <div className="flex flex-col gap-3 items-start w-full">
                                            <div className="flex gap-5 items-start justify-center">
                                                <div className="sm:flex hidden items-center justify-center w-15 h-15 rounded-md bg-[#3D8B55]/20"><Utensils color="#176342" size={35} /></div>
                                                <div className="flex flex-col sm:items-start items-center">
                                                    <div className="flex sm:flex-row flex-col items-center justify-center sm:gap-2">
                                                        <span className="text-2xl font-semibold">T{table.table_number}</span>
                                                        <span className="text-[#176342] font-medium text-sm flex items-center justify-center gap-1"><div className="w-2 h-2 bg-[#176342] rounded-full" />Available</span>
                                                    </div>
                                                    <div className="flex items-center justify-center gap-2">
                                                        <span className="text-2xl font-semibold"><Minus /></span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button className="bg-[#FBF1DC] hover:bg-[#FBF1DC]/80 w-full rounded-md sm:flex hidden items-center justify-center gap-2 text-[#E8792F] py-2"><Eye size={15} />View</button>
                                        </div>
                                    </div>
                                )
                                : (
                                    <div key={index} className="flex flex-col items-start justify-center bg-[#B9413E]/20 border-[#B9413E]/30 border rounded-xl px-5 py-5 gap-3">
                                        <div className="flex flex-col gap-3 items-start w-full">
                                            <div className="flex gap-5 items-start justify-center">
                                                <div className="sm:flex hidden items-center justify-center w-15 h-15 rounded-md bg-[#B9413E]/20"><Utensils color="#922D2D" size={35} /></div>
                                                <div className="flex flex-col sm:items-start items-center">
                                                    <div className="flex sm:flex-row flex-col items-center justify-center gap-2">
                                                        <span className="text-2xl font-semibold">T{table.table_number}</span>
                                                        <span className="text-[#922D2D] font-medium text-sm flex items-center justify-center gap-1"><div className="w-2 h-2 bg-[#922D2D] rounded-full" />Occupied</span>
                                                    </div>
                                                    <div className="flex items-center justify-center gap-2">
                                                        <span className="text-sm text-[#922D2D] font-semibold">
                                                            {String(hours).padStart(2, "0")}:
                                                            {String(minutes).padStart(2, "0")}:
                                                            {String(seconds).padStart(2, "0")}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button className="bg-[#FBF1DC] hover:bg-[#FBF1DC]/80 w-full rounded-md sm:flex hidden items-center justify-center gap-2 text-[#E8792F] py-2"><Eye size={15} />View</button>
                                        </div>
                                    </div>
                                )
                        })}
                    </div>
                </div>

                {/* Recent Orders */}
                <div className="flex flex-col bg-[#F1EEE7] min-w-[25%] rounded-md p-5 gap-5 border border-[#E5E0D7]">
                    <div className="flex place-content-between">
                        <span className="font-semibold text-xl">Recent Orders</span>
                        <button onClick={() => router.push('tables')} className="flex items-center justify-center gap-1 text-[#E8792F] cursor-pointer hover:text-[#E8792F]/70">View All <MoveRight size={15} /></button>
                    </div>
                    <div className="border border-[#E5E0D7] w-full"></div>

                    <div className="flex flex-col gap-2">
                        {/* card-1 */}
                        {orders.map((order, index) => {
                            return (
                                <div key={index} className="flex items-center place-content-between">
                                    <div className="flex items-center justify-center gap-4">
                                        <div className="flex overflow-hidden rounded-md w-20 h-15">
                                            <Image src="imageError.png" alt="" width={400} height={300} className="w-full h-full object-cover object-center" />
                                            {/* <img src="/sample5.png" alt="" className="w-full h-full object-cover object-center" /> */}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[#E8792F] font-semibold">#ORD{order.id}</span>
                                            <span className="text-gray-600 flex items-center gap-2 text-sm">T{order.restaurant_tables.table_number} <div className="w-1.5 h-1.5 bg-gray-600 rounded-full" />{formatDistanceToNowStrict(new Date(order.created_at), { addSuffix: true })}</span>
                                        </div>
                                    </div>
                                    <div className="flex bg-[#3D8B55]/10 border border-[#3D8B55] rounded-full px-2 py-1 text-[#176342] text-xs font-semibold">{order.status}</div>
                                </div>
                            )
                        })}

                        {/* <div className="border border-[#E5E0D7] w-full"></div> */}

                        {/* card-2 */}
                        {/* <div className="flex items-center place-content-between">
                            <div className="flex items-center justify-center gap-4">
                                <div className="flex overflow-hidden rounded-md w-20 h-15"><img src="/sample5.png" alt="" className="w-full h-full object-cover object-center" /></div>
                                <div className="flex flex-col">
                                    <span className="text-[#E8792F] font-semibold">#ORD1246</span>
                                    <span className="text-gray-600 flex items-center gap-2 text-sm">T4 <div className="w-1.5 h-1.5 bg-gray-600 rounded-full" />4 mins ago</span>
                                </div>
                            </div>
                            <div className="flex bg-[#397FA3]/10 border border-[#397FA3] rounded-full px-2 py-1 text-[#245477] text-xs font-semibold">Ready</div>
                        </div> */}
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
                {/* Menu Overview */}
                <div className="flex flex-col bg-[#F1EEE7] w-full sm:max-w-[75%] rounded-md p-5 gap-5 border border-[#E5E0D7]">
                    <div className="flex place-content-between">
                        <span className="font-semibold text-xl">Menu Overview</span>
                        <button onClick={() => router.push('menu')} className="flex items-center justify-center gap-1 text-[#E8792F] cursor-pointer hover:text-[#E8792F]/70">View Menu <MoveRight size={15} /></button>
                    </div>

                    <div className="flex gap-5 overflow-x-auto">
                        {/* Available Table Card */}
                        {menuItems.length <= 0
                            ? (
                                <div className="sm:flex hidden flex-col items-center justify-center text-xl font-semibold w-full">
                                    <span>Menu is empty!</span>
                                    <span className="font-medium text-sm">Looks like there isn't anything to eat yet</span>
                                </div>
                            )
                            : (
                                menuItems.map((item, i) => {
                                    return (
                                        <div key={i} className="group flex flex-col min-w-40 rounded-md overflow-hidden bg-white border border-[#E5E0D7] hover:border-[#E8792F]/50 transition-colors duration-150 cursor-pointer">
                                            <div className="w-full h-30 overflow-hidden">
                                                <Image src={item.image_url ?? "imageError.png"} alt="" width={400} height={300} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-200" />
                                                {/* <img src={item.image_url ?? '/sample3.png'} alt="Item Name" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-200" /> */}
                                            </div>

                                            <div className="flex flex-col gap-0.5 px-3 py-2.5">
                                                <span className="font-medium text-sm text-[#24221F] truncate">{item.name}</span>
                                                <span className="font-semibold text-[#E8792F]">₹{item.price}</span>
                                            </div>
                                        </div>
                                    )
                                })
                            )
                        }
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-col bg-[#F1EEE7] min-w-[25%] rounded-md p-5 gap-2 border border-[#E5E0D7]">
                    <div className="flex place-content-between">
                        <span className="font-semibold text-xl">Quick Actions</span>
                    </div>
                    <button onClick={() => setIsAddItemOpen(true)} className="text-white hover:bg-[#E8792F]/80 bg-[#E8792F] py-4 rounded-md flex items-center justify-center gap-2"><Plus />Add Menu Item</button>
                    <button className="text-black hover:bg-[#E8792F]/80 bg-[#E8792F]/20 shadow py-4 rounded-md flex items-center justify-center gap-2"><ClipboardMinus />View Report</button>
                    <button className="text-black hover:bg-[#E8792F]/80 bg-[#E8792F]/20 shadow py-4 rounded-md flex items-center justify-center gap-2"><UserRound />Manage Staff</button>
                </div>
            </div>
            <AddMenuItemModal
                open={isAddItemOpen}
                onClose={() => setIsAddItemOpen(false)}
                onAdd={(item) => addItem(item as Item)}
            />
        </div >
    )
}
