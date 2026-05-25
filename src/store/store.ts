import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../reducer/productSlice";
import categoryReducer from "../reducer/categorySlice";
import brandReducer from "../reducer/brandSlice";
import colorReducer from "../reducer/colorSlice";

export const store = configureStore({
  reducer: {
    products: productReducer,
    category: categoryReducer,
    brand: brandReducer,
    color: colorReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
