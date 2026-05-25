"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Plus, Search } from "lucide-react";
import type { AppDispatch, RootState } from "../../store/store";
import { getCategories } from "../../api/categoryAPI";
import { getBrands } from "../../api/brandAPI";
import { CategoryGrid } from "../../components/shared/Categorygrid";
import { BrandList } from "../../components/shared/Brandlist";
import { AddCategoryDialog } from "../../components/shared/Addcategory";


export default function ProductsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { categories } = useSelector((state: RootState) => state.category);
  const { brands } = useSelector((state: RootState) => state.brand);

  const [categorySearch, setCategorySearch] = useState("");
  const [brandSearch, setBrandSearch] = useState("");
  const [addCategoryOpen, setAddCategoryOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("categories");

  useEffect(() => {
    dispatch(getCategories());
    dispatch(getBrands());
  }, [dispatch]);

  const filteredCategories = categories.filter((c) =>
    c.categoryName.toLowerCase().includes(categorySearch.toLowerCase())
  );

  const filteredBrands = brands.filter((b) =>
    b.brandName.toLowerCase().includes(brandSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="flex items-center justify-between mb-6 border-b border-gray-200">
            <TabsList className="bg-transparent border-none p-0 h-auto gap-6 rounded-none">
              <TabsTrigger
                value="categories"
                className="text-sm data-[state=active]:text-blue-600 data-[state=active]:border-blue-600 border-b-2 border-transparent text-gray-400 rounded-none px-0 py-2.5 transition-all bg-transparent shadow-none"
              >
                Categories
              </TabsTrigger>
              <TabsTrigger
                value="brands"
                className="text-sm data-[state=active]:text-blue-600 data-[state=active]:border-blue-600 border-b-2 border-transparent text-gray-400 rounded-none px-0 py-2.5 transition-all bg-transparent shadow-none"
              >
                Brands
              </TabsTrigger>
              <TabsTrigger
                value="banners"
                className="text-sm data-[state=active]:text-blue-600 data-[state=active]:border-blue-600 border-b-2 border-transparent text-gray-400 rounded-none px-0 py-2.5 transition-all bg-transparent shadow-none"
              >
                Banners
              </TabsTrigger>
            </TabsList>

            {activeTab === "categories" && (
              <Button
                onClick={() => setAddCategoryOpen(true)}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs h-9 px-4 gap-1 rounded-md"
              >
                <Plus className="w-4 h-4" />
                Add new
              </Button>
            )}
          </div>

          <TabsContent value="categories" className="mt-0">
            <div className="flex items-center gap-2 mb-6">
              <div className="relative w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  placeholder="Search..."
                  className="pl-10 bg-white border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 h-10 rounded-lg shadow-sm focus-visible:ring-blue-500"
                />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <CategoryGrid categories={filteredCategories} />
            </div>
          </TabsContent>

          <TabsContent value="brands" className="mt-0">
            <div className="flex items-center gap-2 mb-6">
              <div className="relative w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  value={brandSearch}
                  onChange={(e) => setBrandSearch(e.target.value)}
                  placeholder="Search..."
                  className="pl-10 bg-white border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 h-10 rounded-lg shadow-sm focus-visible:ring-blue-500"
                />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <BrandList brands={filteredBrands} />
            </div>
          </TabsContent>

          <TabsContent value="banners" className="mt-0">
            <div className="bg-white p-12 rounded-xl border border-gray-200 border-dashed text-center">
              <div className="text-gray-400 text-sm">No banners yet</div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <AddCategoryDialog open={addCategoryOpen} onOpenChange={setAddCategoryOpen} />
    </div>
  );
}