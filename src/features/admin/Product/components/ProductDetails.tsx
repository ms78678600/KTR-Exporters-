import React from "react"
import { Card, CardContent } from "../../../../components/ui/card"
import { Badge } from "../../../../components/ui/badge"
import type { Product } from "../../../productlist/types/Products"
import { placeholder } from "../../../products/components/ProductCard"
import { useLocation } from "react-router-dom"
import { formatRupee } from "../../../../utils/helpers/formatters"

type Props = {
  product: Product
}

const ProductDetails: React.FC<Props> = ({ product }) => {
  const location = useLocation()
  const selectedVariantId: number | null = Number(location.state?.variantId) || null

  const selectedVariant = product.variants.find(
    (variant) => variant.id === selectedVariantId
  )
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card className="overflow-hidden">
        <CardContent className="p-4">
          <img
            src={
              selectedVariant?.thumbnail ||
              product.thumbnail ||
              placeholder
            }
            alt={product.name}
            className="w-full h-96 object-cover rounded-xl"
            onError={(e) => (e.currentTarget.src = placeholder)}
          />

          {selectedVariant?.images?.length ? (
            <div className="flex gap-2 mt-4 flex-wrap">
              {selectedVariant.images.map((img) => (
                <img
                  key={img.id}
                  src={img.image}
                  alt={selectedVariant.color}
                  className="w-16 h-16 object-cover rounded border border-gray-200"
                  onError={(e) => (e.currentTarget.src = placeholder)}
                />
              ))}
            </div>
          ) : null}
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold">{product.name}</h1>

        <div className="flex gap-2 items-center">
          <Badge className="text-white bg-admin-bg">{product.category.name}</Badge>
          {product.is_draft && <Badge variant="secondary">Draft</Badge>}
        </div>

        <p className="text-xl font-semibold text-green-600">{formatRupee(Number(selectedVariant?.cost_price))}</p>
        <p className="text-gray-600">{product.description}</p>

        {product.fabric_type && (
          <p className="text-sm text-gray-500">
            <span className="font-medium">Fabric:</span> {product.fabric_type}
          </p>
        )}

        {selectedVariant && (
          <div className="mt-4 space-y-2 text-sm text-gray-700">
            <p>
              <span className="font-medium">Color:</span> {selectedVariant.color}
            </p>
            <p>
              <span className="font-medium">Product Code:</span>{" "}
              {selectedVariant.product_code}
            </p>
            <p>
              <span className="font-medium">SKU:</span>{" "}
              {selectedVariant.stock_keeping_unit}
            </p>

            {selectedVariant.sizes?.length > 0 && (
              <div>
                <span className="font-medium">Sizes:</span>
                <ul className="list-disc ml-6">
                  {selectedVariant.sizes.map((s) => (
                    <li key={s.id}>
                      {s.size} — Stock: {s.current_stock}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {product.rating !== undefined && (
          <p className="text-sm text-gray-500">
            ⭐ {product.rating} ({product.totalRatings || 0} reviews)
          </p>
        )}
      </div>
    </div>
  )
}

export default ProductDetails
