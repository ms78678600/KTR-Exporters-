import { ProductGrid } from "../features/products";
import { useSearchProducts } from "../features/products/hooks/useSearchProducts";
import FilterSidebar from "../features/products/components/FilterSideBar";
import HeaderLayout from "../components/layouts/HeaderLayout";
import { Button } from "../components/ui/button";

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
    previous,
  } = useSearchProducts();

  return (
    <HeaderLayout noFooter>
      <div className="flex md:gap-6 flex-col md:flex-row">
        <FilterSidebar
          filters={filters}
          setFilters={setFilters}
          applyFilters={applyFilter}
        />

        <div className="flex-1  overflow-y-scroll max-h-screen custom-scrollbar pb-8">
          <ProductGrid 
            products={products} 
            loading={loading} 
            filters={filters} 
            onClearFilters={() => {
              setFilters({
                category: [],
                fabric_type: [],
                availability: [],
                min_price: undefined,
                max_price: undefined,
              });
              applyFilter();
            }}
          />

          {products?.length > 0 && (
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
          )}
        </div>
      </div>
    </HeaderLayout>
  );
};

export default ProductsPage;
