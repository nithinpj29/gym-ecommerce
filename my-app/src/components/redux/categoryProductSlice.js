import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";





export const fetchProductsByCategory = createAsyncThunk(
"products/category",

async(category)=>{   

const res = await axios.get(
`http://localhost:5000/api/products/category/${category}`
);

return res.data;

}
);

const CategoryProductSlice = createSlice({
  name: "categoryProducts",
  initialState: {
    categoryProducts: [],
    
    category: null,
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

state.categoryProducts=action.payload;

}
)

      // 🔹 ALL PRODUCTS
      .addCase(fetchProductsByCategory.pending, (state) => {
        state.status = "loading";
      })
      
      .addCase(fetchProductsByCategory.rejected, (state) => {
        state.status = "failed";
      })

    }
      
});

export default CategoryProductSlice.reducer;
