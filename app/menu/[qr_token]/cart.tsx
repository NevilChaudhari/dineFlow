import { table } from "console";
import { BowlChopsticks, Equal, Minus, MoveLeft, MoveRight, Plus, Tag, Trash, X } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

type pages = 'Home' | 'Menu' | 'About' | 'Your Order' | 'Cart';
interface props {
    setSelectedPage: React.Dispatch<React.SetStateAction<pages>>
    tableId: string
}
export default function CartUI({ setSelectedPage, tableId }: props) {
    interface cartItem {
        id: string
        name: string
        quantity: number
        price: number
        image_url: string
    }

    const [isCartLoaded, setIsCartLoaded] = useState(false);
    const [promoCode, setPromoCode] = useState('');
    const [cartItems, setCartItems] = useState<cartItem[]>([])
    const [subTotal, setSubTotal] = useState(0);
    const [promocodeDiscount, setPromocodeDiscount] = useState(0);
    const [tax, setTax] = useState(18);
    const [totalAmmount, setTotalAmmount] = useState((subTotal + ((subTotal * tax) / 100)));

    useEffect(() => {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        setCartItems(cart)
        setIsCartLoaded(true)
    }, [])

    useEffect(() => {
        if (!isCartLoaded) return;
        localStorage.setItem("cart", JSON.stringify(cartItems));
        window.dispatchEvent(new Event("cartUpdated"));
    }, [cartItems, isCartLoaded]);

    useEffect(() => {
        if (!isCartLoaded) return;
        const total = cartItems.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        );
        setSubTotal(total)
    }, [cartItems, isCartLoaded]);

    useEffect(() => {
        setTotalAmmount(Number((subTotal + ((subTotal * tax) / 100) - (subTotal * promocodeDiscount) / 100).toFixed(2)))
    }, [subTotal, promocodeDiscount]);

    const checkPromoCode = () => {
        setPromocodeDiscount(promoCode == 'Free' ? 100 : 0)
    }

    const changeQuantity = (newQuantity: number, id: string) => {
        setCartItems((prev) => {
            if (newQuantity <= 0) {
                return prev.filter((item) => item.id !== id)
            }
            return prev.map((item) =>
                item.id === id
                    ? { ...item, quantity: newQuantity }
                    : item
            )
        }
        );
    }
    const removeItem = (id: string) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id))
    }

    async function placeOrder() {
        if (!tableId || cartItems.length <= 0) return
        const res = await fetch('/api/orders/create-order', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cartItems, tableId })
        })

        const result = await res.json();
        if(!res.ok){
            console.log('Error in placing order');
        }

        localStorage.setItem("cart", JSON.stringify([]));
        setCartItems([])
    }
    return (
        <div className="flex sm:flex-row flex-col sm:gap-10 sm:px-10 px-3 py-5">
            {/* cart */}
            <div className="flex flex-col w-full gap-10">
                <div className="w-full overflow-x-auto rounded-lg bg-[#FBF2DF]/10 sm:shadow-md">
                    <div className="sm:p-5">
                        {/* Desktop View */}
                        {cartItems.length > 0
                            ? (<table className="w-full sm:table hidden text-left text-sm">
                                <thead className="">
                                    <tr>
                                        <th className="px-6 py-3 text-start font-semibold">Item</th>
                                        <th className="px-6 py-3 text-center font-semibold">Price</th>
                                        <th className="px-6 py-3 text-center font-semibold">Quantity</th>
                                        <th className="px-6 py-3 text-center font-semibold">Total</th>
                                        <th className="px-6 py-3 text-center font-semibold"></th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-200">
                                    {cartItems.map((item, index) => {
                                        return (
                                            <tr key={index} className="border-t border-[#CFC8BC]" >
                                                <td className="px-6 py-4 text-center flex items-center justify-start gap-5">
                                                    <div className="size-25 shrink-0 overflow-hidden rounded-2xl">
                                                        <Image src={item.image_url ?? "/imageError.png"} alt="" width={400} height={300} className="w-full h-full object-center object-cover" />
                                                        {/* <img src={item.image_url ?? `/sample${Number(item.id) + 2}.png`} alt="" className="w-full h-full object-cover" /> */}
                                                    </div>
                                                    <div className="flex flex-col items-start">
                                                        <span className="font-semibold text-lg">{item.name}</span>
                                                        <span>Crispy bread with herbs and garlic</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-center font-semibold text-lg"><div className="flex items-center justify-center gap-1"><span className="text-[#D66A2C]">₹</span>{item.price}</div></td>
                                                <td className="px-6 py-4 text-center font-semibold text-lg">
                                                    <div className="flex items-center justify-center">
                                                        <div className="flex border-2 border-[#CFC8BC]/30 rounded-full items-center justify-center gap-5">
                                                            <div onClick={() => changeQuantity(item.quantity - 1, item.id)} className="cursor-pointer flex rounded-l-full hover:bg-[#CFC8BC]/20 w-10 h-10 items-center justify-center"><Minus /></div>
                                                            {item.quantity}
                                                            <div onClick={() => changeQuantity(item.quantity + 1, item.id)} className="cursor-pointer flex rounded-r-full hover:bg-[#CFC8BC]/20 w-10 h-10 items-center justify-center"><Plus /></div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-center font-semibold text-lg"><div className="flex items-center justify-center gap-1"><span className="text-[#D66A2C]">₹</span>{item.price * item.quantity}</div></td>
                                                <td onClick={() => removeItem(`${item.id}`)} className="px-6 py-4 text-center"><span className="cursor-pointer text-red-300 hover:text-red-500"><Trash /></span></td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>)
                            : (<div className="sm:flex hidden flex-col items-center justify-center text-xl font-semibold">
                                <span>Your cart is empty! 🛒</span>
                                <span className="font-medium text-sm">Looks like you haven't added anything to your cart yet</span>
                            </div>)}

                        {/* Mobile View */}
                        <div className="flex flex-col sm:hidden">
                            {cartItems.length > 0
                                ? (cartItems.map((item, index) => {
                                    return (
                                        <div key={index} className={`flex bg-[#FBF2DF]/10 ${index != 0 ? 'border-t' : ''} border-[#CFC8BC] py-5 items-center`}>
                                            <div className="size-20 shrink-0 overflow-hidden rounded-2xl"><Image src={item.image_url ?? "/imageError.png"} alt="" width={400} height={300} className="w-full h-full object-center object-cover" /></div>
                                            <div className="flex flex-col px-5 py-1 w-full gap-3">
                                                <div className="flex place-content-between items-center">
                                                    <div className="text-lg font-semibold">Garlic Bread</div>
                                                    <div onClick={() => removeItem(`${item.id}`)} className="px-2 py-2 flex items-center justify-center cursor-pointer text-red-500 bg-red-100 rounded-md"><Trash /></div>
                                                </div>
                                                <div className="flex items-center place-content-between">
                                                    <div className="text-2xl flex gap-1 font-semibold"><span className="text-[#D66A2C] font-medium">₹</span>{item.price}</div>
                                                    <div className="text-2xl flex gap-1 font-semibold"><span className="text-[#D66A2C] font-medium"><X size={25} /></span></div>
                                                    <div className="flex border-2 border-[#CFC8BC]/30 rounded-full items-center justify-center gap-5">
                                                        <div onClick={() => changeQuantity(item.quantity - 1, `${item.id}`)} className="cursor-pointer flex rounded-l-full bg-[#CFC8BC]/20 w-8 h-8 items-center justify-center"><Minus /></div>
                                                        <span className="text-xl font-semibold">{item.quantity}</span>
                                                        <div onClick={() => changeQuantity(item.quantity + 1, `${item.id}`)} className="cursor-pointer flex rounded-r-full bg-[#CFC8BC]/20 w-8 h-8 items-center justify-center"><Plus /></div>
                                                    </div>
                                                    <div className="text-2xl flex gap-1 font-semibold"><span className="text-[#D66A2C] font-medium"><Equal size={25} /></span></div>
                                                    <div className="text-2xl flex gap-1 font-semibold"><span className="text-[#D66A2C] font-medium">₹</span>{item.price * item.quantity}</div>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                }))
                                : (<div className="flex flex-col items-center justify-center text-xl font-semibold">
                                    <span>Your cart is empty! 🛒</span>
                                    <span className="font-medium text-sm">Looks like you haven't added anything to your cart yet</span>
                                </div>)}
                        </div>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-5 gap-2 items-center justify-center rounded-xl bg-[#E7C077]/30 sm:h-20 h-auto sm:px-20 px-5 py-3 mb-15 sm:mb-0">
                    <span className="w-full items-center font-semibold sm:text-xl text-md sm:gap-10 gap-2 flex"><Tag size={35} className="sm:flex hidden" /><Tag size={25} className="flex sm:hidden" />Have a promo code?</span>
                    <div className="flex gap-5 w-full justify-end">
                        <div className="flex bg-white sm:w-60 w-full h-10 rounded-md px-2 border border-[#CFC8BC]"><input value={promoCode} onChange={(e) => setPromoCode(e.target.value)} type="text" placeholder="Enter code" className="outline-0 w-full h-full" /></div>
                        <div onClick={() => checkPromoCode()} className="flex items-center justify-center rounded-xl sm:w-40 sm:h-10 w-25 h-10 cursor-pointer hover:text-white hover:bg-[#D66A2C] text-[#D66A2C] font-semibold border-2 border-[#D66A2C]">Apply</div>
                    </div>
                </div>
            </div>
            {/* order summary */}
            {subTotal > 0 && (<div className="flex min-w-[20%]">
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

                    <div className="flex flex-col gap-2">
                        <div onClick={() => placeOrder()} className="flex items-center justify-center rounded-xl w-full h-13 cursor-pointer text-white bg-[#D66A2C]/90 hover:bg-[#D66A2C] font-semibold gap-5">Place Order <MoveRight /></div>
                        <div onClick={() => setSelectedPage('Home')} className="flex items-center justify-center rounded-xl w-full h-13 cursor-pointer text-[#24221F]/80 hover:text-black font-semibold gap-5"><MoveLeft /> Continue Ordering</div>
                    </div>

                </div>
            </div>)}
            <div className="flex mb-15 sm:mb-0"></div>
        </div>
    )
}