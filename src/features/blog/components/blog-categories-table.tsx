"use client";

import { Button } from "@/src/components/ui/button";
import { blogCategoryRows } from "../data/blog-category.mock";
import { CategoryFormDialog } from "./category-form-dialog";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { ConfirmActionDialog } from "@/src/components/shared/confirm-action-dialog";

export function BlogCategoriesTable() {
  function handleDeleteCategory(categoryName: string) {
    console.log("Delete category:", categoryName);
    toast.success("Category deleted successfully");
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="bg-[#F8FAFC] text-xs uppercase tracking-[0.12em] text-slate-500">
          <tr>
            <th className="px-5 py-4 font-semibold">Category</th>
            <th className="px-5 py-4 font-semibold">Slug</th>
            <th className="px-5 py-4 font-semibold">Articles</th>
            <th className="px-5 py-4 font-semibold">Status</th>
            <th className="px-5 py-4 text-right font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {blogCategoryRows.map((category) => (
            <tr key={category.id} className="bg-white">
              <td className="px-5 py-5">
                <p className="font-semibold text-[#0B1F5B]">{category.name}</p>
              </td>

              <td className="px-5 py-5 text-slate-500">/{category.slug}</td>

              <td className="px-5 py-5 text-slate-600">{category.articles}</td>

              <td className="px-5 py-5">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {category.status}
                </span>
              </td>

              <td className="px-5 py-5 text-right">
                <div className="flex justify-end gap-2">
                  <CategoryFormDialog
                    mode="edit"
                    initialData={{
                      name: category.name,
                      slug: category.slug,
                      description: "",
                    }}
                    trigger={
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-xl border-slate-200"
                      >
                        Edit
                      </Button>
                    }
                  />

                  <ConfirmActionDialog
                    title="Delete category?"
                    description={`This will remove "${category.name}" from your blog categories. Existing articles should be reassigned before deleting in production.`}
                    actionLabel="Delete Category"
                    onConfirm={() => handleDeleteCategory(category.name)}
                    trigger={
                      <Button
                        variant="ghost"
                        size="sm"
                        className="rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="mr-2 size-4" />
                        Delete
                      </Button>
                    }
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
