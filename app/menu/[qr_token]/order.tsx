import { BowlChopsticks, Equal, Minus, MoveLeft, MoveRight, Plus, Tag, Timer, Trash, X } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

type pages = 'Home' | 'Menu' | 'About' | 'Your Order' | 'Cart';
interface props {
    setSelectedPage: React.Dispatch<React.SetStateAction<pages>>
    table_id: string
}
export default function OrderUI({ setSelectedPage, table_id }: props) {
    interface OrderItem {
        id: string
        item_id: string
        item_quantity: number
        order_id: string
        restaurant_menu: RestaurantItem
        restaurant_order: RestaurantOrder
    }

    interface RestaurantItem {
        id: string
        name: string
        price: string
        category: string
        description: string
        image_url: string
    }

    interface RestaurantOrder {
        id: number
        table_id: string
        status: string
        created_at: string
    }

    const [orderItems, setOrderItems] = useState<OrderItem[]>([])
    const [subTotal, setSubTotal] = useState(0);
    const [promocodeDiscount, setPromocodeDiscount] = useState(0);
    const [tax, setTax] = useState(18);
    const [totalAmmount, setTotalAmmount] = useState((subTotal + ((subTotal * tax) / 100)));

    useEffect(() => {
        if (!table_id) return
        async function fetchOrder() {
            const res = await fetch('/api/orders/get-order', {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ tableId: table_id })
            })
            const result = await res.json()
            if (!res.ok) {
                console.log('Cant get ordered items');
                return
            }
            console.table(result)
            setOrderItems(result)
        }
        fetchOrder()
    }, [])

    useEffect(() => {
        setTotalAmmount(Number((subTotal + ((subTotal * tax) / 100) - (subTotal * promocodeDiscount) / 100).toFixed(2)))
    }, [subTotal]);

    useEffect(() => {
        const total = orderItems.reduce(
            (acc, item) => acc + Number(item.restaurant_menu.price) * item.item_quantity,
            0
        );
        setSubTotal(total)
    }, [orderItems]);

    // const changeQuantity = (newQuantity: number, id: string) => {
    //     setCartItems((prev) => {
    //         if (newQuantity <= 0) {
    //             return prev.filter((item) => item.id !== id)
    //         }
    //         return prev.map((item) =>
    //             item.id === id
    //                 ? { ...item, quantity: newQuantity }
    //                 : item
    //         )
    //     }
    //     );
    // }

    return (
        <div className="flex sm:flex-row flex-col gap-10 sm:px-10 px-3 py-5">
            {/* cart */}
            <div className="flex flex-col w-full gap-10">
                <div className="w-full overflow-x-auto rounded-lg bg-[#FBF2DF]/10 sm:shadow-md">
                    <div className="sm:p-5">
                        <div className="flex sm:flex-row flex-col place-content-between gap-5 sm:gap-0">
                            <div className="flex flex-col">
                                <span className="font-semibold text-2xl">Order <span className="text-[#D66A2C]">#ORD{orderItems.at(0)?.restaurant_order.id ?? ''}</span></span>
                                <span className="text-sm flex items-center justify-start gap-2">Placed at 9:42AM <div className="w-1 h-1 bg-gray-500 rounded-full" />Table T12</span>
                            </div>

                            <div className="flex items-center justify-center"><div className="flex items-center justify-center bg-[#E7C077]/50 rounded-full px-5 gap-2 font-semibold py-3"><Timer color="#D66A2C" /> Estimated Time: 12 min</div></div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-5 gap-2 items-center justify-center rounded-xl bg-[#E7C077]/30 sm:h-20 h-auto sm:px-20 px-5 py-3">
                    <div className="w-full items-center font-semibold sm:text-xl text-md sm:gap-10 gap-2 flex place-content-between">
                        <div className="w-auto h-25 overflow-hidden sm:order-2"><img src="/man.png" alt="" className="w-full h-full object-center object-cover"/></div>
                        <div className="flex flex-col">
                            Your food is now being cooked!
                            <span className="font-medium text-sm">our chefs are working hard to prepare your order.</span>
                        </div>
                    </div>
                </div>
                <div className="w-full overflow-x-auto rounded-lg bg-[#FBF2DF]/10 sm:shadow-md">
                    <div className="sm:p-5 flex flex-col gap-5">
                        <span className="font-semibold text-2xl">Ordered Items: {orderItems.length}</span>
                        {/* Card - Desktop */}
                        <div className="flex flex-col gap-2">
                            {orderItems.map((item, index) => {
                                return (
                                    <div key={index} className="flex items-center place-content-between">
                                        <div className="flex gap-5 items-center">
                                            <div className="h-25 w-40 overflow-hidden rounded-xl"><Image src={item.restaurant_menu.image_url ?? "/imageError.png"} alt="" width={400} height={300} className="w-full h-full object-center object-cover" /></div>
                                            <div className="flex flex-col gap-2">
                                                <span className="font-semibold text-xl">{item.restaurant_menu.name}</span>
                                                <span>{item.restaurant_menu.description}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className="font-semibold text-xl flex gap-2 text-[#D66A2C]">₹<span className="text-black">{item.restaurant_menu.price}</span></span>
                                            <span>Qty: {item.item_quantity}</span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
            {/* order summary */}
            {(<div className="flex min-w-[20%]">
                <div className="overflow-x-auto rounded-lg bg-[#E7C077]/10 shadow-md h-fit w-full p-5 flex flex-col gap-10">
                    <span className="font-semibold text-3xl">Order Summary</span>
                    <table className="w-full text-left text-sm">
                        <tbody className="divide-y divide-gray-200">
                            <tr className="border-0">
                                <td className="px-2 py-2 text-start font-medium text-lg">Subtotal</td>
                                <td className="px-2 py-2 text-end font-semibold sm:text-lg text-2xl gap-1 flex items-center justify-center"><span className="text-[#D66A2C]">₹</span>{subTotal}</td>
                            </tr>
                            {promocodeDiscount > 0 && ((subTotal * promocodeDiscount) / 100) > 0 && (<tr className="border-0">
                                <td className="px-2 py-2 text-start font-medium text-lg">Promocode (-{promocodeDiscount}%)</td>
                                <td className="px-2 py-2 text-end font-semibold sm:text-lg text-2xl gap-1 flex items-center justify-center"><span className="text-[#3D8B55]">₹</span><span className="text-[#3D8B55]">-{(subTotal * promocodeDiscount) / 100}</span></td>
                            </tr>)}
                            <tr className="border-0">
                                <td className="px-2 py-2 text-start font-medium text-lg">Taxes ({tax}%)</td>
                                <td className="px-2 py-2 text-end font-semibold sm:text-lg text-2xl gap-1 flex items-center justify-center"><span className="text-[#D66A2C]">₹</span>{(subTotal * tax) / 100}</td>
                            </tr>
                            <tr className="border-t border-[#CFC8BC]" >
                                <td className="px-2 py-2 text-start font-medium text-lg">Total Ammount</td>
                                <td className="px-2 py-2 text-end font-semibold sm:text-lg text-2xl gap-1 flex items-center justify-center"><span className="text-[#D66A2C]">₹</span>{totalAmmount}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>)}
            <div onClick={() => setSelectedPage('Home')} className="flex sm:hidden items-center justify-center rounded-xl w-full h-13 cursor-pointer text-white bg-[#D66A2C] font-semibold gap-5"><MoveLeft /> Continue Ordering</div>
            <div className="flex mb-15 sm:mb-0"></div>
        </div>
    )
}