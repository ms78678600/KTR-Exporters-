import { useParams } from "react-router-dom"
import Spinner from "../../components/common/Spinner"
import ProductDetails from "../../features/admin/Product/components/ProductDetails"
import { useProduct } from "../../features/admin/Product/hooks/useProduct"
import StackHeaderLayout from "../../components/layouts/StackHeaderLayout"

const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>()
  const { product, loading, error } = useProduct(id)

  if (loading) {
    return (
      <StackHeaderLayout>
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
          <Spinner />
          <p className="text-gray-500 mt-4">Loading product...</p>
        </div>
      </StackHeaderLayout>
    )
  }

  if (error || !product) {
    return (
      <StackHeaderLayout>
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <p className="text-gray-500">{error || "Product not found"}</p>
        </div>
      </StackHeaderLayout>
    )
  }

  return (
    <StackHeaderLayout>
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="max-w-6xl mx-auto bg-white shadow-md rounded-2xl p-6">
          <ProductDetails product={product} />
        </div>
      </div>
    </StackHeaderLayout>
  )
}

export default ProductDetailsPage
