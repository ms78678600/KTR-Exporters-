import React, { useState, useEffect } from "react";
import type { Category } from "../types/category";
import { getCategories, deleteCategory, updateCategory } from "../api/categoryApi";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../components/ui/card";
import CategoryListSkeleton from "./CategoryListSkeleton";
import { placeholder } from "../../../products/components/ProductCard";

const CategoryList: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    setLoading(true);
    const data = await getCategories();
    setCategories(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure to delete this category?")) {
      await deleteCategory(id);
      fetchCategories();
    }
  };

  const handleEdit = async (id: string) => {
    await updateCategory(id, editName);
    setEditId(null);
    fetchCategories();
  };
  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle>Category List</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <CategoryListSkeleton />
        ) : (
          categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between border-b py-3"
            >
              <div className="flex items-center gap-4">
                <img
                  src={cat.image || placeholder}
                  alt={cat.name}
                  className="w-12 h-12 object-cover rounded"
                  onError={e=>e.currentTarget.src = placeholder}
                />
                {editId === cat.id ? (
                  <Input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                ) : (
                  <span>{cat.name}</span>
                )}
              </div>
              <div className="flex gap-2">
                {editId === cat.id ? (
                  <Button size="sm" onClick={() => handleEdit(cat.id)}>
                    Save
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditId(cat.id);
                      setEditName(cat.name);
                    }}
                  >
                    Edit
                  </Button>
                )}
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(cat.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default CategoryList;
