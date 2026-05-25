"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Pencil, Trash2, Check, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import type { AppDispatch } from "../../store/store";
import { addBrand, updateBrand, deleteBrand, type Brand } from "../../api/brandAPI";
import { toast } from "sonner";
import { Label } from "../ui/label";

interface BrandListProps {
  brands: Brand[];
}

const PAGE_SIZE = 15;

export function BrandList({ brands }: BrandListProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(brands.length / PAGE_SIZE));
  const paginated = brands.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const getPageNumbers = () => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (page <= 3) return [1, 2, 3, 4, "...", totalPages];
    if (page >= totalPages - 2) return [1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, "...", page - 1, page, page + 1, "...", totalPages];
  };

  const addFormik = useFormik({
    initialValues: { brandName: "" },
    validationSchema: Yup.object({
      brandName: Yup.string().trim().required("Brand name is required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      const res = await dispatch(addBrand(values.brandName));
      if (addBrand.fulfilled.match(res)) {
        toast.success("Brand added successfully");
        resetForm();
      } else {
        toast.error(res.payload as string || "Failed to add brand");
      }
    },
  });

  const handleEditSave = async (brand: Brand) => {
    if (!editValue.trim()) return;
    const res = await dispatch(updateBrand({ id: brand.id, brandName: editValue }));
    if (updateBrand.fulfilled.match(res)) {
      toast.success("Brand updated successfully");
      setEditingId(null);
    } else {
      toast.error(res.payload as string || "Failed to update brand");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this brand?")) {
      const res = await dispatch(deleteBrand(id));
      if (deleteBrand.fulfilled.match(res)) {
        toast.success("Brand deleted successfully");
      } else {
        toast.error(res.payload as string || "Failed to delete brand");
      }
    }
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditValue("");
  };

  const startEdit = (brand: Brand) => {
    setEditingId(brand.id);
    setEditValue(brand.brandName);
  };

  const goToPage = (p: number) => {
    setEditingId(null);
    setEditValue("");
    setPage(p);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1">
        <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
          <div className="grid grid-cols-[1fr_120px] text-[11px] font-bold text-gray-400 uppercase tracking-wider px-6 py-4 bg-gray-50/50 border-b border-gray-100">
            <span>Brands</span>
            <span className="text-right">Actions</span>
          </div>
          <div className="divide-y divide-gray-50">
            {paginated.map((brand) => (
              <div
                key={brand.id}
                className="grid grid-cols-[1fr_120px] items-center px-6 py-4 hover:bg-gray-50/30 transition-colors"
              >
                {editingId === brand.id ? (
                  <Input
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    autoFocus
                    className="bg-white border-gray-200 text-gray-900 text-sm h-9 rounded-lg focus-visible:ring-blue-500 mr-2"
                  />
                ) : (
                  <span className="text-sm font-medium text-gray-700">{brand.brandName}</span>
                )}
                <div className="flex items-center gap-2 justify-end">
                  {editingId === brand.id ? (
                    <>
                      <button
                        onClick={() => handleEditSave(brand)}
                        className="w-8 h-8 rounded-lg bg-green-50 hover:bg-green-100 flex items-center justify-center transition-colors group/edit"
                      >
                        <Check className="w-4 h-4 text-green-600" />
                      </button>
                      <button
                        onClick={handleEditCancel}
                        className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center transition-colors group/cancel"
                      >
                        <X className="w-4 h-4 text-red-600" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEdit(brand)}
                        className="w-8 h-8 rounded-lg bg-blue-50 hover:bg-blue-100 flex items-center justify-center transition-colors group/edit"
                      >
                        <Pencil className="w-4 h-4 text-blue-600" />
                      </button>
                      <button
                        onClick={() => handleDelete(brand.id)}
                        className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center transition-colors group/del"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mt-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => goToPage(page - 1)}
              disabled={page === 1}
              className="w-8 h-8 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-gray-500 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {getPageNumbers().map((n, i) =>
              n === "..." ? (
                <span key={`ellipsis-${i}`} className="w-8 h-8 flex items-center justify-center text-xs text-gray-400 font-medium">
                  …
                </span>
              ) : (
                <button
                  key={n}
                  onClick={() => goToPage(n as number)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold transition-colors ${
                    page === n
                      ? "bg-blue-600 text-white shadow-sm"
                      : "border border-gray-200 hover:bg-gray-50 text-gray-600"
                  }`}
                >
                  {n}
                </button>
              )
            )}

            <button
              onClick={() => goToPage(page + 1)}
              disabled={page === totalPages}
              className="w-8 h-8 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-gray-500 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <span className="text-xs font-medium text-gray-400">{brands.length} Results</span>
        </div>
      </div>

      <div className="w-full lg:w-80 shrink-0">
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm sticky top-6">
          <h3 className="text-sm font-bold text-gray-800 mb-6">Add new brand</h3>
          <form onSubmit={addFormik.handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <Label htmlFor="brandName" className="text-xs font-semibold text-gray-500 ml-1">Brand Name</Label>
              <Input
                id="brandName"
                name="brandName"
                value={addFormik.values.brandName}
                onChange={addFormik.handleChange}
                onBlur={addFormik.handleBlur}
                placeholder="e.g. Samsung, Nike"
                className="bg-white border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm h-11 rounded-xl shadow-sm focus-visible:ring-blue-500"
              />
              {addFormik.touched.brandName && addFormik.errors.brandName && (
                <span className="text-[11px] font-medium text-red-500 ml-1">{addFormik.errors.brandName}</span>
              )}
            </div>
            <Button
              type="submit"
              disabled={addFormik.isSubmitting}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold h-11 w-full rounded-xl shadow-md shadow-blue-200/50 transition-all active:scale-95 disabled:opacity-70"
            >
              {addFormik.isSubmitting ? "Creating..." : "Create Brand"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );

}