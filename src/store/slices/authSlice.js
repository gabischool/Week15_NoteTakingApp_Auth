import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../BaseUrl";

// Configure axios to include credentials
axios.defaults.withCredentials = true;

// TODO: Implement checkAuthStatus thunk
export const checkAuthStatus = createAsyncThunk(
  "auth/checkStatus",
  async (_, { rejectWithValue }) => {
    // TODO: Implement authentication status check
    // 1. Make a GET request to /auth/check
    // 2. Return the response data
    // 3. Handle errors appropriately
     try {
      const response = await axios.get(`${BASE_URL}/auth/check`);

       console.log("[checkAuthStatus] Response:", response.data); // <-- log API response

         return response.data.user 
    } catch (error) {
   
      if (error.response?.data?.error) {
        return rejectWithValue(error.response.data); 
      }
  }
);

// TODO: Implement login thunk
export const login = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    // TODO: Implement login functionality
    // 1. Make a POST request to /auth/login with credentials
    // 2. Return the response data
    // 3. Handle errors appropriately
      try {
      const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
     
      return response.data.user 
    } catch (error) {
   
      if (error.response?.data?.error) {
        return rejectWithValue(error.response.data); 
      }

  }
  }
);

// TODO: Implement register thunk
export const register = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    // TODO: Implement registration functionality
    // 1. Make a POST request to /auth/register with userData
    // 2. Return the response data
    // 3. Handle errors appropriately
     try {
     const response = await axios.post(`${BASE_URL}/auth/register`, userData);

      return response.data.user
      } catch (error) {
   
      if (error.response?.data?.error) {
        return rejectWithValue(error.response.data); 
      }
  }
);

// TODO: Implement logout thunk
export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    // TODO: Implement logout functionality
    // 1. Make a POST request to /auth/logout
    // 2. Handle errors appropriately
     try {
     await axios.post(`${BASE_URL}/auth/logout`);
     
      } catch (error) {
   
      if (error.response?.data?.error) {
        
        return rejectWithValue(error.response.data); 
      }
  }
);

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: true,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder;
    // TODO: Add cases for checkAuthStatus
    // TODO: Add cases for login
    // TODO: Add cases for register
    // TODO: Add cases for logout

    .addCase(checkAuthStatus.pending, (state) => {
      
        state.loading = "loading";
      })
      .addCase(checkAuthStatus.fulfilled, (state, action) => {
        state.loading = "succeeded";
        state.isAuthenticated = true;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(checkAuthStatus.rejected, (state) => {
        state.loading = "true";
        state.isAuthenticated = false;
        state.user = null;
      })

  // Register cases
      .addCase(registerUser.pending, (state) => {
        state.loading = "loading";
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = "succeeded";
        state.isAuthenticated = true;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = "failed";
        state.error = action.error.message;
      })
      // Login cases
      .addCase(loginUser.pending, (state) => {
        state.loading = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = "succeeded";
        state.isAuthenticated = true;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = "failed";
        state.error = action.error.message;
      })
      // Logout cases
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = "true";
        state.isAuthenticated = false;
        state.user = null;
        state.error = null;
      });
  

  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
