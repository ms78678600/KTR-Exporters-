import { useState } from "react";
import type { ProductVariant, VariantImage } from "../types";
import { Card } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";

interface VariantFormProps {
  variants: ProductVariant[];
  onVariantsChange: (variants: ProductVariant[]) => void;
}

const COLOR_OPTIONS = [
  { name: "Red", value: "red", hex: "#ef4444" },
  { name: "Blue", value: "blue", hex: "#3b82f6" },
  { name: "Green", value: "green", hex: "#22c55e" },
  { name: "Yellow", value: "yellow", hex: "#eab308" },
  { name: "Black", value: "black", hex: "#000000" },
  { name: "White", value: "white", hex: "#f9fafb", border: true },
];

const SIZE_OPTIONS = ["S", "M", "L", "XL", "XXL"];
const VIEW_TYPE_OPTIONS = ["front", "back", "side", "top", "bottom"];

const generateRandomCode = () =>
  Math.random().toString(36).substring(2, 8).toUpperCase();

const emptyVariant: ProductVariant = {
  color: "",
  product_code: `PC-${generateRandomCode()}`,
  stock_keeping_unit: `SKU-${generateRandomCode()}`,
  cost_price: undefined,
  wholesale_price: undefined,
  min_order_quantity: undefined,
  allow_customization: false,
  images: [],
  sizes: [],
};

export default function VariantForm({
  variants,
  onVariantsChange,
}: VariantFormProps) {
  const [localVariants, setLocalVariants] =
    useState<ProductVariant[]>(variants);

  const handleChange = (
    index: number,
    field: keyof ProductVariant,
    value: any
  ) => {
    const updated = [...localVariants];
    updated[index] = { ...updated[index], [field]: value };
    setLocalVariants(updated);
    onVariantsChange(updated);
  };

  const addVariant = () => {
    const updated = [...localVariants, { ...emptyVariant }];
    setLocalVariants(updated);
    onVariantsChange(updated);
  };

  const removeVariant = (index: number) => {
    const updated = localVariants.filter((_, i) => i !== index);
    setLocalVariants(updated);
    onVariantsChange(updated);
  };

  const handleImageChange = (index: number, files: FileList | null) => {
    if (!files) return;
    const newFiles: VariantImage[] = Array.from(files).map((file) => ({
      image: file,
      view_type: "front",
    }));
    const updated = [...localVariants];
    updated[index].images = [...(updated[index].images || []), ...newFiles];
    setLocalVariants(updated);
    onVariantsChange(updated);
  };

  const updateImageViewType = (
    variantIndex: number,
    imgIndex: number,
    viewType: string
  ) => {
    const updated = [...localVariants];
    updated[variantIndex].images[imgIndex].view_type = viewType;
    setLocalVariants(updated);
    onVariantsChange(updated);
  };

  const removeVariantImage = (variantIndex: number, imgIndex: number) => {
    const updated = [...localVariants];
    updated[variantIndex].images = updated[variantIndex].images.filter(
      (_, i) => i !== imgIndex
    );
    setLocalVariants(updated);
    onVariantsChange(updated);
  };

  return (
    <div className="space-y-4 mt-6">
      <h2 className="text-lg font-semibold">Product Details (Add Variants)</h2>
      <p className="text-sm text-gray-600">
        Add one or more variants for this product. Each variant can have its own
        color, size, code, price, stock, and images.
      </p>

      {localVariants.map((variant, index) => (
        <Card key={index} className="bg-white border p-4 rounded-md space-y-2">
          <div className="grid grid-cols-2 gap-4">
            {/* Color Picker */}
            <div>
              <label className="block mb-2">Color</label>
              <div className="flex flex-wrap gap-3">
                {COLOR_OPTIONS.map(({ name, value, hex, border }) => (
                  <label
                    key={value}
                    className="flex items-center cursor-pointer"
                    title={name}
                  >
                    <Input
                      type="radio"
                      name={`variant-color-${index}`}
                      value={value}
                      checked={variant.color === value}
                      onChange={(e) =>
                        handleChange(index, "color", e.target.value)
                      }
                      className="hidden"
                    />
                    <span
                      className={`w-8 h-8 rounded-full border ${
                        border ? "border-gray-300" : "border-transparent"
                      }`}
                      style={{ backgroundColor: hex }}
                    >
                      {variant.color === value && (
                        <span className="block w-full h-full rounded-full ring-2 ring-offset-1 ring-indigo-500"></span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sizes & Stock */}
            <div className="col-span-2">
              <label className="block mb-2">Available Sizes & Stock</label>
              <div className="space-y-3">
                {SIZE_OPTIONS.map((sizeOption) => {
                  const existingSize = variant.sizes.find(s => s.size === sizeOption);
                  const isSelected = !!existingSize;
                  
                  return (
                    <div key={sizeOption} className="flex items-center gap-3 p-3 border rounded-lg">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            if (e.target.checked) {
                              // Add size if checked
                              const updated = [...variant.sizes, { 
                                size: sizeOption, 
                                current_stock: 0 
                              }];
                              handleChange(index, "sizes", updated);
                            } else {
                              // Remove size if unchecked
                              const updated = variant.sizes.filter(s => s.size !== sizeOption);
                              handleChange(index, "sizes", updated);
                            }
                          }}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="font-medium text-sm uppercase">{sizeOption}</span>
                      </label>
                      
                      {isSelected && (
                        <div className="flex items-center gap-2 ml-4">
                          <label className="text-sm text-gray-600">Stock:</label>
                          <Input
                            type="number"
                            placeholder="0"
                            value={
                              existingSize?.current_stock !== undefined
                                ? String(existingSize.current_stock)
                                : ""
                            }
                            onChange={(e) => {
                              const num = Number(e.target.value);
                              if (!isNaN(num) || e.target.value === "") {
                                const updated = variant.sizes.map(s => 
                                  s.size === sizeOption 
                                    ? { ...s, current_stock: e.target.value === "" ? undefined : num }
                                    : s
                                );
                                handleChange(index, "sizes", updated);
                              }
                            }}
                            className="w-20 h-8 text-sm"
                            min="0"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Other fields */}
            {/* Product Code */}
            <label>
              Product Code
              <Input
                type="text"
                placeholder="Product Code"
                value={variant.product_code}
                onChange={(e) =>
                  handleChange(index, "product_code", e.target.value)
                }
                className="border rounded p-2 w-full"
              />
            </label>

            {/* SKU */}
            <label>
              SKU
              <Input
                type="text"
                placeholder="SKU"
                value={variant.stock_keeping_unit}
                onChange={(e) =>
                  handleChange(index, "stock_keeping_unit", e.target.value)
                }
                className="border rounded p-2 w-full"
              />
            </label>

            {/* Cost Price */}
            <label>
              Cost Price
              <Input
                type="number"
                placeholder="Cost Price"
                value={variant.cost_price ?? ""}
                onChange={(e) =>
                  handleChange(
                    index,
                    "cost_price",
                    e.target.value === "" ? undefined : Number(e.target.value)
                  )
                }
                className="border rounded p-2 w-full"
              />
            </label>

            {/* Wholesale Price */}
            <label>
              Wholesale Price
              <Input
                type="number"
                placeholder="Wholesale Price"
                value={variant.wholesale_price ?? ""}
                onChange={(e) =>
                  handleChange(
                    index,
                    "wholesale_price",
                    e.target.value === "" ? undefined : Number(e.target.value)
                  )
                }
                className="border rounded p-2 w-full"
              />
            </label>

            {/* Min Order Quantity */}
            <label>
              Min Order Quantity
              <Input
                type="number"
                placeholder="Min Order Qty"
                value={variant.min_order_quantity ?? ""}
                onChange={(e) =>
                  handleChange(
                    index,
                    "min_order_quantity",
                    e.target.value === "" ? undefined : Number(e.target.value)
                  )
                }
                className="border rounded p-2 w-full"
              />
            </label>

            {/* Allow Customization */}
            <label className="col-span-2 flex items-center gap-2">
              <input
                type="checkbox"
                checked={variant.allow_customization}
                onChange={(e) =>
                  handleChange(index, "allow_customization", e.target.checked)
                }
              />
              Allow Customization
            </label>

            {/* Variant Images */}
            <div className="col-span-2">
              <label className="block mb-2">Variant Images</label>
              <Input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => handleImageChange(index, e.target.files)}
                className="hidden"
                id={`variant-file-${index}`}
              />
              <div className="flex flex-wrap gap-4">
                <label
                  htmlFor={`variant-file-${index}`}
                  className="w-24 h-24 flex items-center justify-center border-2 border-dashed border-gray-400 rounded cursor-pointer hover:border-gray-600 transition"
                >
                  <span className="text-2xl text-gray-400">+</span>
                </label>
                {variant.images &&
                  variant.images.map((img, imgIndex) => {
                    const previewUrl =
                      img.image instanceof File
                        ? URL.createObjectURL(img.image)
                        : (img.image as string);
                    return (
                      <div
                        key={imgIndex}
                        className="relative w-24 h-32 flex flex-col"
                      >
                        <img
                          src={previewUrl}
                          alt={`Variant ${index} image ${imgIndex + 1}`}
                          className="w-24 h-24 object-cover rounded border"
                        />
                        <select
                          value={img.view_type}
                          onChange={(e) =>
                            updateImageViewType(index, imgIndex, e.target.value)
                          }
                          className="mt-1 border p-1 rounded text-xs"
                        >
                          {VIEW_TYPE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => removeVariantImage(index, imgIndex)}
                          className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                        >
                          ×
                        </button>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* Remove Variant Button */}
          <button
            type="button"
            onClick={() => removeVariant(index)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Remove Variant
          </button>
        </Card>
      ))}

      {/* Add Another Variant */}
      <button
        type="button"
        onClick={addVariant}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Add Another Variant
      </button>
    </div>
  );
}
