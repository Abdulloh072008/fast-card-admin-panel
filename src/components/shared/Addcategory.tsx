"use client";

import { Upload } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { addCategory } from "../../api/categoryAPI";
import { Button } from "../../components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import type { AppDispatch } from "../../store/store";

interface AddCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddCategoryDialog({ open, onOpenChange }: AddCategoryDialogProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [categoryName, setCategoryName] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) setImageFile(file);
  };

  const handleCreate = async () => {
    if (!categoryName.trim()) return;
    
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("CategoryName", categoryName);
      if (imageFile) {
        formData.append("Image", imageFile);
      }

      const res = await dispatch(addCategory(formData));
      if (addCategory.fulfilled.match(res)) {
        toast.success("Category added successfully");
        onOpenChange(false);
        setCategoryName("");
        setImageFile(null);
      } else {
        toast.error(res.payload as string || "Failed to add category");
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white border-none text-gray-900 max-w-md rounded-2xl shadow-xl p-0 overflow-hidden">
        <DialogHeader className="p-6 border-b border-gray-100">
          <DialogTitle className="text-lg font-bold text-gray-800">Add Category</DialogTitle>
        </DialogHeader>

        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Category name</Label>
            <Input
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              placeholder="e.g. Electronics, Clothing"
              className="bg-white border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm h-12 rounded-xl focus-visible:ring-blue-500 shadow-sm"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Category Image</Label>
            <div
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              className={`border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-3 py-10 cursor-pointer transition-all ${
                dragOver ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-blue-400 hover:bg-gray-50"
              }`}
              onClick={() => document.getElementById("cat-file-input")?.click()}
            >
              <input
                id="cat-file-input"
                type="file"
                accept="image/png,image/jpg,image/jpeg,image/gif"
                className="hidden"
                onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
              />
              <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shadow-inner">
                <Upload className="w-6 h-6" />
              </div>
              <div className="text-center px-4">
                <p className="text-sm font-bold text-gray-700">
                  {imageFile ? imageFile.name : "Click to upload or drag and drop"}
                </p>
                {!imageFile && (
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG or GIF (max. 10MB)</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50 flex justify-end gap-3 border-t border-gray-100">
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 font-bold px-6 h-11 rounded-xl"
          >
            Cancel
          </Button>
          <Button
            onClick={handleCreate}
            disabled={!categoryName.trim() || isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 h-11 rounded-xl shadow-lg shadow-blue-200"
          >
            {isSubmitting ? "Creating..." : "Create Category"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}