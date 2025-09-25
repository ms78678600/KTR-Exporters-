import type { Product, Variant } from "../types/Products";

export const mapApiProductToUI = (apiProduct: any): Product => {
    const variants: Variant[] = (apiProduct.variants || []).map((variant: any): Variant => ({
        id: variant.id,
        color: variant.color,
        product_code: variant.product_code,
        stock_keeping_unit: variant.stock_keeping_unit,
        cost_price: Number(String(variant.cost_price).replace(/[^0-9.]/g, "")) || 0,
        wholesale_price: Number(String(variant.wholesale_price).replace(/[^0-9.]/g, "")) || 0,
        min_order_quantity: variant.min_order_quantity,
        allow_customization: Boolean(variant.allow_customization),
        images: variant.images || [],
        thumbnail: variant.thumbnail,
        fabric: variant.fabric,
        sizes: (variant.sizes || []).map((s: any) => ({
            id: s.id,
            size: s.size,
            current_stock: Number(s.current_stock) || 0,
        })),
    }));

    const rawPrice = apiProduct.price ?? variants[0]?.wholesale_price ?? 0;
    const cleanedPrice = Number(String(rawPrice).replace(/[^0-9.]/g, "")) || 0;

    return {
        id: apiProduct.id,
        name: apiProduct.name,
        price: cleanedPrice,
        product_type: apiProduct.product_type,
        fabric_type: apiProduct.fabric_type || apiProduct.fabric || "",
        description: apiProduct.description,
        is_draft: apiProduct.is_draft,
        category: {
            id: apiProduct.category?.id,
            name: apiProduct.category?.name,
            image: apiProduct.category?.image,
        },
        variants,
        thumbnail: apiProduct.thumbnail,
    };
};
