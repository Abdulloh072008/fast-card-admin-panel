import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosRequest } from "../utils/token";

export interface Color {
  id: number;
  colorName: string;
}

export const getColors = createAsyncThunk(
  "color/getColors",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosRequest.get("/api/Color/get-colors");
      return data?.data || data || [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error fetching colors");
    }
  }
);

export const addColor = createAsyncThunk(
  "color/addColor",
  async (colorName: string, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await axiosRequest.post("/api/Color/add-color", { colorName });
      dispatch(getColors());
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Error adding color");
    }
  }
);
