import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosRequest } from "../utils/token";

export interface Product {
  id: number;
  productName: string;
  code: string;
  description: string;
  price: number;
  discountPrice: number;
  hasDiscount: boolean;
  quantity: number;
  weight: string;
  size: string;
  image: string;
  images: string[];
  rating: number;
  brandId: number;
  colorId: number;
  subCategoryId: number;
  categoryId: number;
  categoryName: string;
}

export const getProducts = createAsyncThunk(
  "products/getProducts",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosRequest.get("/api/Product/get-products");
      return data?.data?.products ?? [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Something went wrong");
    }
  }
);

export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (formData: FormData, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await axiosRequest.post("/api/Product/add-product", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      dispatch(getProducts());
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error adding product");
    }
  }
);

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async (product: Partial<Product>, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await axiosRequest.put("/api/Product/update-product", product);
      dispatch(getProducts());
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error updating product");
    }
  }
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id: number, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await axiosRequest.delete(`/api/Product/delete-product?id=${id}`);
      dispatch(getProducts());
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error deleting product");
    }
  }
);

export const deleteMultipleProducts = createAsyncThunk(
  "products/deleteMultipleProducts",
  async (ids: number[], { rejectWithValue, dispatch }) => {
    try {
      const results = await Promise.all(
        ids.map(id => axiosRequest.delete(`/api/Product/delete-product?id=${id}`))
      );
      dispatch(getProducts());
      return results;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error deleting products");
    }
  }
);
