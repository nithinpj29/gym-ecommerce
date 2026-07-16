import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// ✅ Get all products
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await axios.get("http://localhost:5000/api/products/get");
    return response.data;
  }
);

// ✅ Get single product
export const getProduct = createAsyncThunk(
  "products/getProduct",
  async (id) => {
    const response = await axios.get(
      `http://localhost:5000/api/products/${id}` // ✅ FIXED
    );
    return response.data;
  }
);

export const fetchProductsByCategory = createAsyncThunk(
"products/category",

async(category)=>{

/*const res = await axios.get(
`http://localhost:5000/api/products/category/${category}`
);

return res.data;

*/
return "message"
}

);

const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    categoryProduct:[],
    product: null,
    status: "idle",
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

    .addCase(
fetchProductsByCategory.fulfilled,

(state,action)=>{

state.categoryProduct=action.payload;

}
)

      // 🔹 ALL PRODUCTS
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = "failed";
      })

      // 🔹 SINGLE PRODUCT
      .addCase(getProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(getProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(getProduct.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default productSlice.reducer;
