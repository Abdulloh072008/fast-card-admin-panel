"use client";

import { useState } from "react";
import { Pencil, ChevronLeft, ChevronRight } from "lucide-react";
import type { Category } from "../../api/categoryAPI";
import { getImageUrl } from "../../utils/image";
import { EditCategoryDialog } from "./Editcategory";

interface CategoryGridProps {
  categories: Category[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  const [editTarget, setEditTarget] = useState<Category | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="group relative bg-white border border-gray-100 rounded-xl p-6 flex flex-col items-center gap-4 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setEditTarget(cat);
                }}
                className="w-8 h-8 rounded-lg bg-gray-50 hover:bg-blue-50 flex items-center justify-center transition-colors group/btn"
              >
                <Pencil className="w-4 h-4 text-gray-400 group-hover/btn:text-blue-600" />
              </button>
            </div>
            <div className="w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-50 group-hover:border-blue-100 transition-colors">
              {cat.image ? (
                <img src={getImageUrl(cat.image)} alt={cat.categoryName} className="w-full h-full object-contain p-2" />
              ) : (
                <div className="w-8 h-8 bg-gray-200 rounded-lg animate-pulse" />
              )}
            </div>
            <span className="text-sm font-medium text-gray-700 text-center leading-tight group-hover:text-blue-600 transition-colors">
              {cat.categoryName}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-lg border border-gray-200 hover:bg-gray-50 flex items-center justify-center text-gray-500 transition-colors disabled:opacity-50" disabled>
            <ChevronLeft className="w-4 h-4" />
          </button>
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                n === 1 ? "bg-blue-600 text-white shadow-sm" : "border border-gray-200 hover:bg-gray-50 text-gray-600"
              }`}
            >
              {n}
            </button>
          ))}
          <button className="w-8 h-8 rounded-lg border border-gray-200 hover:bg-gray-50 flex items-center justify-center text-gray-500 transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <span className="text-xs font-medium text-gray-400">{categories.length} Results</span>
      </div>

      {editTarget && (
        <EditCategoryDialog
          open={!!editTarget}
          onOpenChange={(open) => !open && setEditTarget(null)}
          category={editTarget}
        />
      )}
    </>
  );
}