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
