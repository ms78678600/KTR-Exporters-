import type { CartItemType } from "../../features/cart/types/cart.types";

export const mapItem = (item: any): CartItemType => {
    const images =
        item.variant_details?.images ||
        item.variant_details?.variant_images ||
        [];
    const frontImage =
        images.find((img: any) => img.view_type === "front")?.image ||
        images[0]?.image ||
        "";

    const selectedSize = item.variant_details?.sizes?.[0] || {
        id: 0,
        size: "N/A",
    };

    return {
        id: item.id,
        productId: item.product_id ?? item.productId,
        variantId: item.variant_details?.id,
        sizeId: selectedSize.id,
        size: selectedSize,
        name: item.product_name,
        image: frontImage,
        seller: item.seller || "Fashions",
        price: item.total_price / item.quantity,
        quantity: item.quantity,
        stock: item?.variant_details?.sizes[0]?.current_stock || 1,
    };
};
