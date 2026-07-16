import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// API call
export const fetchBanners = createAsyncThunk(
  "banners/fetchBanners",
  async () => {
    console.log("hii")
    const response = await axios.get("http://localhost:5000/api/products/banners");
    console.log("fff", response.data)
    return response.data;

  }
);

const bannerSlice = createSlice({
  name: "banners",
  initialState: {
    banners: [],
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBanners.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchBanners.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.banners = action.payload;
      })
      .addCase(fetchBanners.rejected, (state) => {
        state.status = "failed";
      });

  },
});

export default bannerSlice.reducer;
