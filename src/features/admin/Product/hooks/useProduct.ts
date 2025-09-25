import { useEffect, useState } from "react"
import type { Product } from "../../../productlist/types/Products"
import api from "../../../../lib/api"

export const useProduct = (id?: string) => {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        const res = await api.get(`/products/${id}/`)
        console.log("Dtata :",res.data)
        setProduct(res.data)
      } catch (err: any) {
        setError("Failed to load product")
        setProduct(null)
      } finally {
        setLoading(false)
      }
    }

    if (id) fetchProduct()
  }, [id])

  return { product, loading, error }
}
