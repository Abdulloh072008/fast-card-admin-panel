import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCategories } from "../../api/categoryAPI";
import { getBrands } from "../../api/brandAPI";
import { getColors, addColor } from "../../api/colorAPI";
import { addProduct, updateProduct } from "../../api/productAPI";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Switch } from "../../components/ui/switch";
import { Label } from "../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Plus, X, Check, Upload, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "../../components/ui/badge";
import { ScrollArea, ScrollBar } from "../../components/ui/scroll-area";
import type { AppDispatch, RootState } from "../../store/store";

const validationSchema = Yup.object({
  productName: Yup.string().required("Required"),
  description: Yup.string().required("Required"),
  categoryId: Yup.string().required("Required"),
  brandId: Yup.string().required("Required"),
  price: Yup.number().min(0).required("Required"),
  discountPrice: Yup.number().min(0),
  quantity: Yup.number().min(0).required("Required"),
});

import { getImageUrl } from "../../utils/image";

const Addproducts = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("edit");

  const { categories } = useSelector((state: RootState) => state.category);
  const { brands } = useSelector((state: RootState) => state.brand);
  const { colors } = useSelector((state: RootState) => state.color);
  const { products } = useSelector((state: RootState) => state.products);

  const [selectedColors, setSelectedColors] = useState<number[]>([]);
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [isColorDialogOpen, setIsColorDialogOpen] = useState(false);
  const [newColorName, setNewColorName] = useState("");
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);

  const formik = useFormik({
    initialValues: {
      productName: "",
      description: "",
      categoryId: "",
      brandId: "",
      price: 0,
      discountPrice: 0,
      hasDiscount: false,
      quantity: 0,
      weight: "",
      size: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const colorId = selectedColors[0] || 0;
        const categoryId = Number(values.categoryId);
        const brandId = Number(values.brandId);

        if (editId) {
          const payload = {
            id: Number(editId),
            productName: values.productName,
            description: values.description,
            price: Number(values.price),
            discountPrice: Number(values.discountPrice),
            hasDiscount: values.hasDiscount,
            quantity: Number(values.quantity),
            weight: values.weight || "0",
            size: values.size || "M",
            categoryId: categoryId,
            brandId: brandId,
            colorId: colorId,
            subCategoryId: 1, // Assuming a default if not selectable
          };
          const res = await dispatch(updateProduct(payload));
          if (updateProduct.fulfilled.match(res)) {
            setIsSuccessDialogOpen(true);
          } else {
            toast.error(res.payload as string || "Failed to update product");
          }
        } else {
          const data = new FormData();
          data.append("ProductName", values.productName);
          data.append("Description", values.description);
          data.append("Price", values.price.toString());
          data.append("DiscountPrice", values.discountPrice.toString());
          data.append("HasDiscount", values.hasDiscount ? "true" : "false");
          data.append("Quantity", values.quantity.toString());
          data.append("Weight", values.weight || "0");
          data.append("Size", values.size || "M");
          data.append("CategoryId", categoryId.toString());
          data.append("BrandId", brandId.toString());
          data.append("ColorId", colorId.toString());
          data.append("SubCategoryId", "1");
          
          if (images.length > 0) {
            images.forEach((img) => data.append("Images", img)); // Use 'Images' plural
          }

          const res = await dispatch(addProduct(data));
          if (addProduct.fulfilled.match(res)) {
            setIsSuccessDialogOpen(true);
          } else {
            toast.error(res.payload as string || "Failed to add product");
          }
        }
      } catch (error) {
        toast.error("Something went wrong");
      }
    },
  });

  useEffect(() => {
    dispatch(getCategories());
    dispatch(getBrands());
    dispatch(getColors());
  }, [dispatch]);

  useEffect(() => {
    if (editId && products.length > 0) {
      const product = products.find((p) => p.id === Number(editId));
      if (product) {
        formik.setValues({
          productName: product.productName,
          description: product.description,
          categoryId: product.categoryId.toString(),
          brandId: product.brandId.toString(),
          price: product.price,
          discountPrice: product.discountPrice,
          hasDiscount: product.hasDiscount,
          quantity: product.quantity,
          weight: product.weight,
          size: product.size,
        });
        setSelectedColors([product.colorId]);
        if (product.image) setImagePreviews([product.image]);
      }
    }
  }, [editId, products]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setImages((prev) => [...prev, ...filesArray]);
      const newPreviews = filesArray.map((file) => URL.createObjectURL(file));
      setImagePreviews((prev) => [...prev, ...newPreviews]);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleColor = (id: number) => {
    setSelectedColors((prev) => 
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleCreateColor = async () => {
    if (newColorName) {
      const res = await dispatch(addColor(newColorName));
      if (addColor.fulfilled.match(res)) {
        toast.success("Color created successfully");
        setNewColorName("");
        setIsColorDialogOpen(false);
      }
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/products")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold">{editId ? "Edit Product" : "Add New Product"}</h1>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => navigate("/products")}>Cancel</Button>
          <Button onClick={() => formik.handleSubmit()} className="bg-blue-600 hover:bg-blue-700">Save</Button>
        </div>
      </div>

      <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Product Name</Label>
                <Input
                  name="productName"
                  value={formik.values.productName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter product name"
                  className={formik.touched.productName && formik.errors.productName ? "border-red-500" : ""}
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  name="description"
                  value={formik.values.description}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter description"
                  className={`min-h-[150px] ${formik.touched.description && formik.errors.description ? "border-red-500" : ""}`}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Category & Brand</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  value={formik.values.categoryId}
                  onValueChange={(val) => formik.setFieldValue("categoryId", val)}
                >
                  <SelectTrigger className={formik.touched.categoryId && formik.errors.categoryId ? "border-red-500" : ""}>
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories?.map?.((cat) => (
                      <SelectItem key={cat.id} value={cat.id.toString()}>
                        {cat.categoryName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select> 
              </div>
              <div className="space-y-2">
                <Label>Brand</Label>
                <Select
                  value={formik.values.brandId}
                  onValueChange={(val) => formik.setFieldValue("brandId", val)}
                >
                  <SelectTrigger className={formik.touched.brandId && formik.errors.brandId ? "border-red-500" : ""}>
                    <SelectValue placeholder="Select Brand" />
                  </SelectTrigger>
                  <SelectContent>
                    {brands?.map?.((brand) => (
                      <SelectItem key={brand.id} value={brand.id.toString()}>
                        {brand.brandName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Price & Inventory</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Price</Label>
                  <Input
                    type="number"
                    name="price"
                    value={formik.values.price}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="0.00"
                    className={formik.touched.price && formik.errors.price ? "border-red-500" : ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Discount Price</Label>
                  <Input
                    type="number"
                    name="discountPrice"
                    value={formik.values.discountPrice}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="0.00"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Count (Quantity)</Label>
                  <Input
                    type="number"
                    name="quantity"
                    value={formik.values.quantity}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="0"
                    className={formik.touched.quantity && formik.errors.quantity ? "border-red-500" : ""}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg bg-gray-50">
                <div className="space-y-0.5">
                  <Label className="text-base font-medium">Add tax for this product?</Label>
                  <p className="text-sm text-gray-500">This product has multiple options</p>
                </div>
                <Switch
                  checked={formik.values.hasDiscount}
                  onCheckedChange={(val) => formik.setFieldValue("hasDiscount", val)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Different Options</CardTitle>
                <p className="text-sm text-gray-500">This product has multiple options</p>
              </div>
              <Switch defaultChecked />
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label className="font-bold">Options</Label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-gray-400">Option 1</Label>
                    <Input defaultValue="Size" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-gray-400">Value</Label>
                    <div className="flex flex-wrap gap-2 p-2 border rounded-md min-h-[40px]">
                      {["S", "M", "L", "XL"].map((v) => (
                        <Badge key={v} variant="secondary" className="bg-blue-50 text-blue-600 hover:bg-blue-100">
                          {v} <X className="w-3 h-3 ml-1" />
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <Button variant="ghost" className="text-blue-600 pl-0 hover:bg-transparent">
                  <Plus className="w-4 h-4 mr-1" /> Add more
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle>Colors</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-600 h-8"
                onClick={() => setIsColorDialogOpen(true)}
              >
                Create new
              </Button>
            </CardHeader>
            <CardContent>
              <ScrollArea className="w-full whitespace-nowrap">
                <div className="flex gap-2 pb-4">
                  {colors?.map?.((color) => (
                    <div
                      key={color.id}
                      onClick={() => toggleColor(color.id)}
                      className={`w-10 h-10 rounded-full border-2 cursor-pointer flex items-center justify-center transition-all ${
                        selectedColors.includes(color.id) ? "border-blue-600 scale-110" : "border-gray-200"
                      }`}
                      style={{ backgroundColor: color.colorName?.toLowerCase() }}
                    >
                      {selectedColors.includes(color.id) && <Check className="w-5 h-5 text-white" />}
                    </div>
                  ))}
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tags</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input placeholder="Tags name" className="flex-1" />
                <Button variant="outline" size="icon" className="text-blue-600"><Check className="w-4 h-4" /></Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {["T-Shirt", "Men Clothes"].map((tag) => (
                  <Badge key={tag} variant="secondary" className="px-3 py-1 bg-gray-100 text-gray-700">
                    {tag} <X className="w-3 h-3 ml-2" />
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Images</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div
                className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50"
                onClick={() => document.getElementById("image-upload")?.click()}
              >
                <Upload className="w-8 h-8 mb-2" />
                <p className="text-sm font-medium">Click to upload or drag and drop</p>
                <input id="image-upload" type="file" multiple className="hidden" onChange={handleImageChange} accept="image/*" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {imagePreviews.map((src, idx) => (
                  <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden border">
                    <img src={getImageUrl(src)} alt="Preview" className="w-full h-full object-cover" />
                    <button onClick={() => removeImage(idx)} className="absolute top-1 right-1 bg-white/80 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </form>

      <Dialog open={isColorDialogOpen} onOpenChange={setIsColorDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>New color</DialogTitle></DialogHeader>
          <div className="py-4 space-y-4">
            <Label>Color name</Label>
            <Input value={newColorName} onChange={(e) => setNewColorName(e.target.value)} placeholder="Enter color name or hex" />
            <div className="w-full h-24 rounded-lg border-2 border-dashed" style={{ backgroundColor: newColorName }}></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsColorDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleCreateColor} className="bg-blue-600">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isSuccessDialogOpen} onOpenChange={(val) => {
        setIsSuccessDialogOpen(val);
        if (!val) navigate("/products");
      }}>
        <DialogContent className="sm:max-w-[425px] text-center p-10">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
            <Check className="w-8 h-8 text-blue-600" />
          </div>
          <DialogHeader><DialogTitle className="text-center text-2xl font-bold">Successfully saved</DialogTitle></DialogHeader>
          <p className="text-gray-500 my-4">Product has been {editId ? "updated" : "added"} successfully.</p>
          <div className="flex flex-col gap-3">
            {!editId && <Button className="bg-blue-600 w-full" onClick={() => {
              setIsSuccessDialogOpen(false);
              formik.resetForm();
              setImages([]);
              setImagePreviews([]);
              setSelectedColors([]);
            }}>Add More</Button>}
            <Button variant="ghost" className="w-full" onClick={() => navigate("/products")}>Go to products</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Addproducts;
