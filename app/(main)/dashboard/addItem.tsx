'use client'
import { ImagePlus, Plus, X } from "lucide-react";
import { useState } from "react";

interface props {
    open: boolean
    onClose: () => void
    onAdd: (item: { name: string; price: string; category: string; description: string, image_url: string }) => void
}

const categories = ["Starters", "Main Course", "Desserts", "Beverages"];

export default function AddMenuItemModal({ open, onClose, onAdd }: props) {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState(categories[0]);
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState("");

    if (!open) return null;

    function handleSubmit() {
        if (!name || !price) return;
        onAdd({ name, price, category, description, image_url:imageUrl });
        setName(""); setPrice(""); setCategory(categories[0]); setDescription("");
        onClose();
        setImageUrl('')
    }

    async function handleUpload(
        event: React.ChangeEvent<HTMLInputElement>
    ) {
        const file = event.target.files?.[0];

        if (!file) return;

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("file", file);

            const response = await fetch("/api/imageKit/upload", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Upload failed");
            }

            setImageUrl(data.image.url);
        } catch (error) {
            alert(
                error instanceof Error
                    ? error.message
                    : "Upload failed"
            );
        } finally {
            setLoading(false);
            event.target.value = "";
        }
    }

    return (
        <div className="fixed inset-0 bg-[#24221F]/40 backdrop-blur-sm flex items-center justify-center z-50 p-5">
            <div className="flex flex-col bg-[#F1EEE7] w-full max-w-md rounded-md border border-[#E5E0D7] overflow-hidden">

                {/* Header */}
                <div className="flex place-content-between items-center px-5 py-4 border-b border-[#E5E0D7]">
                    <span className="font-semibold text-xl">Add Menu Item</span>
                    <button onClick={onClose} className="flex items-center justify-center w-8 h-8 rounded-md hover:bg-[#E8792F]/10 text-[#24221F] cursor-pointer">
                        <X size={18} />
                    </button>
                </div>

                {/* Body */}
                <div className="flex flex-col gap-4 px-5 py-5">

                    {/* Image upload */}
                    <label className="flex p-1 flex-col items-center justify-center gap-2 h-auto min-h-35 max-h-80 overflow-hidden rounded-md border border-dashed border-[#E5E0D7] bg-white text-[#24221F]/60 cursor-pointer hover:border-[#E8792F]/50 transition-colors duration-150">
                        {!imageUrl && (<div className="flex">
                            <ImagePlus size={22} />
                            <span className="text-sm">Upload item photo</span>
                        </div>)}
                        <input disabled={loading} onChange={handleUpload} type="file" accept="image/*" className="hidden" />
                        {imageUrl && (
                            <img
                                src={imageUrl}
                                alt="Uploaded image"
                                width={250}
                                className="w-full h-full object-center object-cover rounded-md"
                            />
                        )}
                    </label>

                    <div className="flex flex-col gap-1.5">
                        <span className="text-sm font-medium">Item name</span>
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Paneer Tikka"
                            className="w-full rounded-md border border-[#E5E0D7] bg-white px-3 py-2 text-sm outline-none focus:border-[#E8792F]/60"
                        />
                    </div>

                    <div className="flex gap-4">
                        <div className="flex flex-col gap-1.5 flex-1">
                            <span className="text-sm font-medium">Price</span>
                            <div className="flex items-center rounded-md border border-[#E5E0D7] bg-white px-3 focus-within:border-[#E8792F]/60">
                                <span className="text-sm text-[#24221F]/50">₹</span>
                                <input
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    placeholder="0"
                                    inputMode="numeric"
                                    className="w-full py-2 px-1.5 text-sm outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5 flex-1">
                            <span className="text-sm font-medium">Category</span>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full rounded-md border border-[#E5E0D7] bg-white px-3 py-2 text-sm outline-none focus:border-[#E8792F]/60"
                            >
                                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <span className="text-sm font-medium">Description</span>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Short description for the menu"
                            rows={3}
                            className="w-full rounded-md border border-[#E5E0D7] bg-white px-3 py-2 text-sm outline-none resize-none focus:border-[#E8792F]/60"
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="flex gap-3 px-5 py-4 border-t border-[#E5E0D7]">
                    <button
                        onClick={onClose}
                        className="flex-1 py-2.5 rounded-md border border-[#E5E0D7] bg-white text-sm font-medium hover:bg-[#E5E0D7]/30 cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md bg-[#E8792F] hover:bg-[#E8792F]/80 text-white text-sm font-medium cursor-pointer"
                    >
                        <Plus size={16} />Add Item
                    </button>
                </div>
            </div>
        </div>
    )
}