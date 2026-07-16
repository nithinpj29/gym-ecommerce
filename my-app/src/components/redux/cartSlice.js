import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { addToCartApi } from "../../api/cartApi";

// Async thunk for logged-in users
export const addToCartAsync = createAsyncThunk(
  "cart/addToCartAsync",
  async (item, { rejectWithValue }) => {
    try {
      const response = await addToCartApi(item);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: JSON.parse(localStorage.getItem("guestCart")) || [],
    loading: false,
    error: null,
  },
  reducers: {
    // For Guests
    addToGuestCart: (state, action) => {
      console.log("item",state,action)
      const item = action.payload;
      const exist = state.cartItems.find((x) => x._id === item._id);
      if (exist) {
        exist.quantity += 1;
      } else {
        state.cartItems.push({ ...item, quantity: 1 });
      }
      localStorage.setItem("guestCart", JSON.stringify(state.cartItems));
    },
    // Add other sync actions here (removeFromCart, clearCart)
  },
  extraReducers: (builder) => {
    builder
      .addCase(addToCartAsync.pending, (state) => { state.loading = true; })
      .addCase(addToCartAsync.fulfilled, (state, action) => {
        state.loading = false;
        // Update state based on API response
        state.cartItems = action.payload.cart; 
      })
      .addCase(addToCartAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { addToGuestCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;