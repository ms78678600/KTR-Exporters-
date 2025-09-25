import React from "react";
import { Checkbox } from "../../../components/ui/checkbox";
import { Button } from "../../../components/ui/button";
import { RadioGroup, RadioGroupItem } from "../../../components/ui/radio-group";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "../../../components/ui/sheet";
import type { FilterType } from "../hooks/useSearchProducts";
import { FilterIcon } from "lucide-react";
import { useCategories } from "../../admin/AddProduct";
import { Skeleton } from "../../../components/ui/skeleton";

const fabrics = [
  "Cotton",
  "Silk",
  "Linen",
  "Blended",
  "Kanchipuram",
  "Net",
  "Chiffon",
];

const priceOptions = [
  { label: "Under Rs.500", min: 0, max: 499 },
  { label: "Rs.500 - Rs.1,000", min: 500, max: 1000 },
  { label: "Rs.1,000 - Rs.2,000", min: 1000, max: 2000 },
  { label: "Rs.2,000 - Rs.3,000", min: 2000, max: 3000 },
  { label: "Over Rs.3,000", min: 3001, max: null },
];

const availabilityOptions = ["in_stock", "low_stock"];

interface FilterSidebarProps {
  filters: FilterType;
  setFilters: React.Dispatch<React.SetStateAction<FilterType>>;
  applyFilters: () => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  setFilters,
  applyFilters,
}) => {
  const { categories, loading, error } = useCategories();
  const handleCheckbox = (key: string, value: any) => {
    const current = filters[key as keyof typeof filters] as any[];
    if (current.includes(value)) {
      setFilters({ ...filters, [key]: current.filter((v) => v !== value) });
    } else {
      setFilters({ ...filters, [key]: [...current, value] });
    }
  };

  const handlePriceChange = (min?: number, max?: number) => {
    setFilters({ ...filters, min_price: min, max_price: max });
  };

  const clearFilters = () => {
    setFilters({
      category: [],
      fabric_type: [],
      availability: [],
      min_price: undefined,
      max_price: undefined,
    });
    // Apply the cleared filters immediately
    applyFilters();
  };

  const FilterContent = (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b font-semibold text-gray-700">Filters</div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 custom-scrollbar">
        {/* Categories */}
        {!error && (
          <div>
            <h4 className="font-semibold mb-3 text-gray-700">Category</h4>
            <div className="flex flex-col gap-2">
              {categories.map((cat) => (
                <label key={cat.id} className="flex items-center gap-2">
                  <Checkbox
                    checked={filters.category.includes(cat.name)}
                    onCheckedChange={() => handleCheckbox("category", cat.name)}
                  />
                  <span className="text-gray-800">{cat.name}</span>
                </label>
              ))}
              {loading &&
                Array.from({ length: 3 }).map((_, i) => (
                  <div className="flex items-center gap-2">
                    <Checkbox disabled />
                    <Skeleton key={i} className="h-[15px] w-[100px]" />
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Fabric */}
        <div>
          <h4 className="font-semibold mb-3 text-gray-700">Fabric Type</h4>
          <div className="flex flex-col gap-2">
            {fabrics.map((fab) => (
              <label key={fab} className="flex items-center gap-2">
                <Checkbox
                  checked={filters.fabric_type.includes(fab)}
                  onCheckedChange={() => handleCheckbox("fabric_type", fab)}
                />
                <span className="text-gray-800">{fab}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price */}
        <div>
          <h4 className="font-semibold mb-3 text-gray-700">Price</h4>
          <RadioGroup
            value={
              filters.min_price !== undefined || filters.max_price !== undefined
                ? `${filters.min_price ?? "0"}-${filters.max_price ?? "null"}`
                : ""
            }
            onValueChange={(val) => {
              if (val) {
                const [minStr, maxStr] = val.split("-");
                const minPrice = minStr === "0" ? undefined : Number(minStr);
                const maxPrice = maxStr === "null" ? undefined : Number(maxStr);
                handlePriceChange(minPrice, maxPrice);
              } else {
                handlePriceChange(undefined, undefined);
              }
            }}
            className="flex flex-col gap-2"
          >
            <div className="flex items-center gap-2">
              <RadioGroupItem value="" id="no-price" />
              <label htmlFor="no-price" className="text-gray-800">
                Any Price
              </label>
            </div>
            {priceOptions.map((opt) => (
              <div key={opt.label} className="flex items-center gap-2">
                <RadioGroupItem
                  value={`${opt.min}-${opt.max === null ? "null" : opt.max}`}
                  id={opt.label}
                />
                <label htmlFor={opt.label} className="text-gray-800">
                  {opt.label}
                </label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Availability */}
        <div>
          <h4 className="font-semibold mb-3 text-gray-700">Availability</h4>
          <div className="flex flex-col gap-2">
            {availabilityOptions.map((av) => (
              <label key={av} className="flex items-center gap-2">
                <Checkbox
                  checked={filters.availability.includes(av)}
                  onCheckedChange={() => handleCheckbox("availability", av)}
                />
                <span className="text-gray-800">
                  {av === "in_stock" ? "In Stock" : "Low Stock"}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="p-4 border-t flex flex-col gap-2">
        <Button onClick={applyFilters} className="w-full text-white">
          Apply Filters
        </Button>
        <Button variant="outline" onClick={clearFilters} className="w-full">
          Clear Filters
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:block w-64 h-[80vh] ml-[15px] mt-[10px] bg-white shadow rounded-xl">
        {FilterContent}
      </aside>

      <div className="block fixed right-5 bottom-5 z-20 md:hidden p-2">
        <Sheet>
          <SheetTrigger asChild>
            <button className="bg-admin-bg h-[45px] w-[45px] flex items-center justify-center rounded-full">
              <FilterIcon className="text-white" size={20} />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 p-0">
            {FilterContent}
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default FilterSidebar;
