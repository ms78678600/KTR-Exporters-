import type { FC } from "react";
import type { Category } from "../types";
import { Input } from "../../../../components/ui/input";
import { Textarea } from "../../../../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";
import { Card } from "../../../../components/ui/card";

interface ProductInfoFormProps {
  categories: Category[];
  formData: {
    category_id: number;
    name: string;
    product_type: string;
    fabric: string;
    description: string;
  };
  onInputChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
}

export const ProductInfoForm: FC<ProductInfoFormProps> = ({
  categories,
  formData,
  onInputChange,
}) => {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-4">Product Info</h2>
      <Card className="bg-white p-6 rounded-lg border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Category */}
        <div>
          <label className="block mb-2">Category</label>
          <Select
            value={String(formData.category_id)}
            onValueChange={(value) =>
              onInputChange({
                target: { name: "category_id", value },
              } as React.ChangeEvent<HTMLSelectElement>)
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.id} value={String(category.id)}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Product Name */}
        <div>
          <label className="block mb-2">Product Name</label>
          <Input
            type="text"
            name="name"
            value={formData.name}
            onChange={onInputChange}
            className="w-full p-2 border rounded"
            required
          />
        </div>

        {/* Product Type (changed to input field) */}
        <div>
  <label className="block mb-2">Product Type</label>
  <select
    name="product_type"
    value={formData.product_type}
    onChange={onInputChange}
    className="w-full p-2 border rounded"
    required
  >
    <option value="">-- Select Product Type --</option>
    <option value="Saree">Saree</option>
    <option value="Shirt">Shirt</option>
    <option value="Dhothi">Dhothi</option>
    <option value="Kurta">Kurta</option>
    <option value="Jeans">Jeans</option>
    <option value="T-Shirt">T-Shirt</option>
  </select>
</div>


        {/* Fabric */}
<div>
  <label className="block mb-2">Fabric</label>
  <select
    name="fabric"
    value={formData.fabric}
    onChange={onInputChange}
    className="w-full p-2 border rounded"
    required
  >
    <option value="">-- Select Fabric --</option>
    <option value="Cotton">Cotton</option>
    <option value="Silk">Silk</option>
    <option value="Linen">Linen</option>
    <option value="Blended">Blended</option>
    <option value="Kanchipuram">Kanchipuram</option>
    <option value="Net">Net</option>
    <option value="Chiffon">Chiffon</option>
  </select>
</div>


        {/* Description */}
        <div className="md:col-span-2">
          <label className="block mb-2">Description</label>
          <Textarea
            name="description"
            value={formData.description}
            onChange={onInputChange}
            placeholder="Write a short description about the product"
            className="w-full p-3 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-700 h-28"
            required
          />
        </div>
      </Card>
    </div>
  );
};
