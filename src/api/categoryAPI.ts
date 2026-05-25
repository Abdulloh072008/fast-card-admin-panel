import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosRequest } from "../utils/token";

export interface Category {
  id: number;
  categoryName: string;
  image: string;
}

export const getCategories = createAsyncThunk(
  "category/getCategories",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosRequest.get("/api/Category/get-categories");
      const categoriesArray = data?.data?.categories || data?.categories || data?.data || data || [];
      return Array.isArray(categoriesArray) ? categoriesArray : [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error fetching categories");
    }
  }
);

export const addCategory = createAsyncThunk(
  "category/addCategory",
  async (formData: FormData, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await axiosRequest.post("/api/Category/add-category", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      dispatch(getCategories());
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error adding category");
    }
  }
);

export const updateCategory = createAsyncThunk(
  "category/updateCategory",
  async (formData: FormData, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await axiosRequest.put("/api/Category/update-category", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      dispatch(getCategories());
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error updating category");
    }
  }
);

export const deleteCategory = createAsyncThunk(
  "category/deleteCategory",
  async (id: number, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await axiosRequest.delete(`/api/Category/delete-category?id=${id}`);
      dispatch(getCategories());
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error deleting category");
    }
  }
);
