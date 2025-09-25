import { useSearchProducts } from "../../features/products/hooks/useSearchProducts";
import FilterSidebar from "../../features/products/components/FilterSideBar";
import { Button } from "../../components/ui/button";
import { ProductGrid } from "../../features/admin/Product";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../components/layouts/AdminLayout";

const ProductsPage = () => {
  const {
    products,
    loading,
    filters,
    updatePage,
    setFilters,
    applyFilter,
    page,
    totalPage,
    next,
    refetch,
    previous,
  } = useSearchProducts();

  const navigate = useNavigate();
  return (
    <AdminLayout>
      <div className="flex md:gap-6 flex-col md:flex-row">
        <div>
          <Button
            onClick={() => navigate("/admin/add-product")}
            className="whitespace-nowrap text-white m-[10px] sm:m-[20px] !mb-[10px]"
          >
            + Add Product
          </Button>
          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            applyFilters={applyFilter}
          />
        </div>
        <div className="flex-1  overflow-y-scroll max-h-screen custom-scrollbar pb-8">
          <ProductGrid 
            products={products} 
            loading={loading} 
            refetch={refetch}
          />

          <div className="mt-6 flex gap-4 items-center justify-center">
            <Button
              onClick={() => updatePage(page - 1)}
              disabled={page <= 1 || !previous}
              className="px-4 py-2 border rounded text-white"
            >
              Prev
            </Button>
            <strong>
              {page}/{totalPage}
            </strong>
            <Button
              onClick={() => updatePage(page + 1)}
              disabled={page >= totalPage || !next}
              className="px-4 py-2 border rounded text-white"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ProductsPage;
