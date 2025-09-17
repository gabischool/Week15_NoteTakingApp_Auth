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

    try{
      const response = await axios.get(`${BASE_URL}/auth/check`);
      return response.data

    }catch(error) {
       throw error;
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
        try{
      const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
      return response.data

    }catch(error){
      if (error.response?.data?.error) {
        throw new Error(error.response.data.error);
      }
      throw error;
    
  }
  }
);

// TODO: Implement register thunk
export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    // TODO: Implement registration functionality
    // 1. Make a POST request to /auth/register with userData
    // 2. Return the response data
    // 3. Handle errors appropriately

    try{
     const response = await axios.post(`${BASE_URL}/auth/register`, userData);
      return response.data 

    }catch(error) {
      throw error;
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

    try{
      await axios.post(`${BASE_URL}/auth/logout`);

    }catch(error) {
      throw error;
    }

  }
);

export const resetposssword = createAsyncThunk(
  "auth/resetpassword",
  async (email, { rejectWithValue }) => { 
    try{
      const response = await axios.post(`${BASE_URL}/auth/reset-password`, {email});
      return response.data  
    }catch(error) {
      throw error;
    }
  }
)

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
  
    // TODO: Add cases for checkAuthStatus
   builder
  // Check Auth Status
  .addCase(checkAuthStatus.pending, (state) => {
    state.status = "loading";
  })
  .addCase(checkAuthStatus.fulfilled, (state, action) => {
    state.status = "succeeded";
    state.user = action.payload;
    state.isAuthenticated = true;
    state.loading = false;
    state.error = null;
  })
  .addCase(checkAuthStatus.rejected, (state, action) => {
    state.status = "failed";
    state.user = null;
    state.isAuthenticated = false;
    state.loading = false;
    state.error = action.error.message;
  })

  // Login
  .addCase(login.pending, (state) => {
    state.status = "loading";
  })
  .addCase(login.fulfilled, (state, action) => {
    state.status = "succeeded";
    state.user = action.payload;
    state.isAuthenticated = true;
    state.loading = false;
    state.error = null;
  })
  .addCase(login.rejected, (state, action) => {
    state.status = "failed";
    state.user = null;
    state.isAuthenticated = false;
    state.loading = false;
    state.error = action.error.message;
  })

  // Register
  .addCase(registerUser.pending, (state) => {
    state.status = "loading";
      state.error = null;
  })
  .addCase(registerUser.fulfilled, (state, action) => {
    state.status = "succeeded";
    state.user = action.payload;
    state.isAuthenticated = true;
    state.error = null;
  })
  .addCase(registerUser.rejected, (state, action) => {
    state.status = "failed";
        state.error = action.error.message;
  })

  // Logout
  .addCase(logout.pending, (state) => {
    state.status = "loading";
  })
  .addCase(logout.fulfilled, (state) => {
    state.status = "succeeded";
    state.user = null;
    state.isAuthenticated = false;
    state.loading = false;
    state.error = null;
  })
  .addCase(logout.rejected, (state, action) => {
    state.status = "failed";
    state.error = action.error.message;
  });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
