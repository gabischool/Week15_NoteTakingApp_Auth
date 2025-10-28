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
    try {
      const response = await axios.get(`${BASE_URL}/auth/check`)

      // 2. Return the response data
      return response.data
      // 3. Handle errors appropriately
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
);

// TODO: Implement login thunk
export const login = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    // TODO: Implement login functionality
    // 1. Make a POST request to /auth/login with credentials
    try {
      const response = await axios.post(`${BASE_URL}/auth/login`, credentials)

      // 2. Return the response data
      return response.data
      // 3. Handle errors appropriately
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
);

// TODO: Implement register thunk
export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    // TODO: Implement registration functionality
    // 1. Make a POST request to /auth/register with userData
    try {

      const response = await axios.post(`${BASE_URL}/auth/register`, userData)
      console.log("register error", response)
      // 2. Return the response data
      return response.data
      // 3. Handle errors appropriately
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
);

// TODO: Implement logout thunk
export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    // TODO: Implement logout functionality
    // 1. Make a POST request to /auth/logout
    try {
      await axios.post(`${BASE_URL}/auth/logout`)

      // 2. Handle errors appropriately
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
);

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

    // TODO: Add cases for checkAuthStatus
    builder
      .addCase(checkAuthStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(checkAuthStatus.fulfilled, (state, action) => {
        state.error = null;
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = !!action.payload
      })

      .addCase(checkAuthStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
        state.isAuthenticated = false;
        state.user = null;
      })
    // TODO: Add cases for login
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.isAuthenticated = false;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
        state.isAuthenticated = true;
      })

      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
        state.isAuthenticated = false;
      })
    // TODO: Add cases for register
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.isAuthenticated = false;
      })

      .addCase(registerUser.fulfilled, (state, action) => {
        state.error = null;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.loading = false;
      })

      .addCase(registerUser.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
      })
    // TODO: Add cases for logout
    builder
      .addCase(logout.fulfilled, (state) => {
        state.error = null;
        state.isAuthenticated = false;
        state.user = null;
        state.loading = false;
      })

  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
