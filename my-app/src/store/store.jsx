import { configureStore } from "@reduxjs/toolkit";
import bannerReducer from "../components/redux/bannerSlice";
import productReducer from "../components/redux/productSlice"
import cartReducer from "../components/redux/cartSlice"
import wishlistReducer from "../components/redux/wishlistSlice"
import authReducer from "../components/redux/authSlice";
import CategoryProductSlice from "../components/redux/categoryProductSlice"
import CategoryProducts from "../components/CategoryProducts";

export const store = configureStore({
  reducer: {
    banners: bannerReducer,
    products:productReducer,
    cart:cartReducer,
    wishlist:wishlistReducer,
    auth: authReducer,
    categoryProducts:CategoryProductSlice,
   
  },
});
