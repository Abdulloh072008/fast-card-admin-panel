import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosRequest } from "../utils/token";

export interface Brand {
  id: number;
  brandName: string;
  image: string;
}

export const getBrands = createAsyncThunk(
  "brand/getBrands",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosRequest.get("/api/Brand/get-brands");
      const brandsArray = data?.data?.brands || data?.brands || data?.data || data || [];
      return Array.isArray(brandsArray) ? brandsArray : [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error fetching brands");
    }
  }
);

export const addBrand = createAsyncThunk(
  "brand/addBrand",
  async (brandName: string, { rejectWithValue, dispatch }) => {
    try {
      // Trying JSON body instead of query parameter based on 400 error
      const { data } = await axiosRequest.post("/api/Brand/add-brand", { brandName });
      dispatch(getBrands());
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error adding brand");
    }
  }
);

export const updateBrand = createAsyncThunk(
  "brand/updateBrand",
  async (brand: Partial<Brand>, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await axiosRequest.put("/api/Brand/update-brand", brand);
      dispatch(getBrands());
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error updating brand");
    }
  }
);

export const deleteBrand = createAsyncThunk(
  "brand/deleteBrand",
  async (id: number, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await axiosRequest.delete(`/api/Brand/delete-brand?id=${id}`);
      dispatch(getBrands());
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error deleting brand");
    }
  }
);
