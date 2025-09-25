import { useState } from "react";
import previewImg from '../../../../public/assets/previewImg.webp'
import { baseURL } from "../../../lib/api";
import { ChevronDown, ChevronUp } from "lucide-react";
import Products from "./Products";


const PurchaseDetails = ({ item }: any) => {
    const [openOrder, setOpenOrder] = useState<number | null>(null);

    const toggleDropdown = (orderId: number) => {
        setOpenOrder((prev) => (prev === orderId ? null : orderId));
    };

    return (
        <>
            <div onClick={() => toggleDropdown(item?.id)} className="p-4 flex justify-between items-center gap-2 bg-gray-200 rounded-md">

                <img
                    src={
                        item?.items?.[0]?.variant_detail?.images?.[0]?.image
                            ? `${baseURL}${item?.items?.[0]?.variant_detail.images[0].image}`
                            : previewImg
                    }
                    alt="product image"
                    className="w-20 h-20 shadow-lg p-2 object-cover rounded-lg"
                />
                <p className="ml-auto text-lg">{item?.items?.length} products </p>
                <div>
                    {openOrder === item?.id ? <ChevronUp size={25} /> : <ChevronDown size={25} />}
                </div>
            </div>


            {/* Dropdown - order items */}
            {openOrder === item.id && (
                <div className="p-4 flex flex-col gap-4">
                    {item.items.map((item: any) => (
                        <Products key={item.id} item={item} />
                    ))}
                </div>
            )}
        </>
    )
}

export default PurchaseDetails