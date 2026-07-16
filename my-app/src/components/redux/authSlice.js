// src/components/redux/authSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import {API} from "../../services/axios"
import { useEffect } from "react";

const BASE_URL = "http://localhost:5000/api/auth";


// LOGIN API
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (userData, thunkAPI) => {
    try {

      const response = await axios.post(
        `${BASE_URL}/login`,
        userData
      );
       console.log("res",response.data.accessToken)
      localStorage.setItem(
        "token",
        response.data.accessToken
      );
       localStorage.setItem(
        "user",
        response.data
      );
      console.log("name",localStorage.getItem("user"))
      return response.data;

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error.response.data.message
      );
    }
  }
);


// REGISTER API
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, thunkAPI) => {
    try {

      const response = await axios.post(
        `${API}/register`,
        userData
      );

      return response.data;

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error.response.data.message
      );
    }
  }
);


const authSlice = createSlice({
  name: "auth",

  initialState: {
    savedAddresses: [
    { id: 1, label: 'Home', address: '123 Street, City' },
    { id: 2, label: 'Work', address: '456 Office Rd, City' }
  ],
  selectedAddress: null,
    user: localStorage.getItem("user") || null,
    token: localStorage.getItem("token") || null,
    loading: false,
    error: null,

    showLoginModal: false,
    showRegisterModal: false,
  },

  reducers: {

    // LOGIN MODAL
    openLoginModal: (state) => {
     
    // if (!localStorage.getItem('token')) {
    state.showLoginModal = true;
  //}
    },

    closeLoginModal: (state) => {
      state.showLoginModal = false;
    },

    // REGISTER MODAL
    openRegisterModal: (state) => {
      state.showRegisterModal = true;
    },

    closeRegisterModal: (state) => {
      state.showRegisterModal = false;
    },
  },

  extraReducers: (builder) => {

    builder

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = action.payload.accessToken
;

        state.showLoginModal = false;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })

      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;

        state.showRegisterModal = false;
        state.showLoginModal = true;
      })

      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  openLoginModal,
  closeLoginModal,
  openRegisterModal,
  closeRegisterModal,
} = authSlice.actions;

export default authSlice.reducer;