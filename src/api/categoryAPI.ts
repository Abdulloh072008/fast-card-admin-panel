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
