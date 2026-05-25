import { createSlice } from "@reduxjs/toolkit";
import { getColors, type Color, addColor } from "../api/colorAPI";

interface ColorState {
  colors: Color[];
  loading: boolean;
  error: string | null;
}

const initialState: ColorState = {
  colors: [],
  loading: false,
  error: null,
};

const colorSlice = createSlice({
  name: "color",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getColors.pending, (state) => {
        state.loading = true;
      })
      .addCase(getColors.fulfilled, (state, action) => {
        state.loading = false;
        state.colors = action.payload;
      })
      .addCase(getColors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addColor.pending, (state) => {
        state.loading = true;
      })
      .addCase(addColor.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addColor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default colorSlice.reducer;
