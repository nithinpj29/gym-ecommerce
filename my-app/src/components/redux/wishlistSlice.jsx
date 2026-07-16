import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    wishlistItems: []
  },
  reducers: {
    addToWishlist: (state, action) => {
      state.wishlistItems.push(action.payload);
    }
  }
});

export const { addToWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
