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
    try {      const response = await axios.get(`${BASE_URL}/auth/check`,
      { withCredentials: true   }
    );
      return response.data; // Assuming the response contains user data and authentication status
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to check authentication status");
    }
    // 2. Return the response data
    // 3. Handle errors appropriately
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
    try {      const response = await axios.post(`${BASE_URL}/auth/login`, credentials, { withCredentials: true });
      return response.data; // Assuming the response contains user data and authentication status
    } catch (error) {     return rejectWithValue(error.response.data || "Failed to login");
  }
});

// TODO: Implement register thunk
export const registeration = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    // TODO: Implement registration functionality
    // 1. Make a POST request to /auth/register with userData
    // 2. Return the response data
    // 3. Handle errors appropriately
    try {      const response = await axios.post(`${BASE_URL}/auth/register`, userData);
      return response.data; // Assuming the response contains user data and authentication status
    } catch (error) {     return rejectWithValue(error.response.data || "Failed to register");
  }
});

// TODO: Implement logout thunk
export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    // TODO: Implement logout functionality
    // 1. Make a POST request to /auth/logout
    // 2. Handle errors appropriately
    try {      await axios.post(`${BASE_URL}/auth/logout`);
      return; // No data expected on successful logout
    } catch (error) {     return rejectWithValue(error.response.data || "Failed to logout");
  }
});

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  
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
    builder
      .addCase(checkAuthStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(checkAuthStatus.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(checkAuthStatus.rejected, (state) => {
        state.status = "failed";
        state.user = null;
        state.isAuthenticated = false;
        state.user = null;
        
      });
    // TODO: Add cases for login
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
      })
      .addCase(login.fulfilled, (state, action) => {
        
        state.status = "succeeded";
        state.user = action.payload.user;
        state.isAuthenticated = true;
         // Update token in state
        state.error = null; // Clear any previous errors
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
    // TODO: Add cases for register
    builder
      .addCase(registeration.pending, (state) => {
        state.status = "loading";
      })
      .addCase(registeration.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.isAuthenticated = action.payload.isAuthenticated;
      })
      .addCase(registeration.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
        
      });
    // TODO: Add cases for logout
    builder
     
      .addCase(logout.fulfilled, (state) => {
        state.status = "idle";
        state.isAuthenticated = false;
        state.user = null;
        state.error = null;
      })
     
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
