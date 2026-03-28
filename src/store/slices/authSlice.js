import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../BaseUrl";

// Configure axios to include credentials
axios.defaults.withCredentials = true;

// TODO: Implement checkAuthStatus thunk
export const checkAuthStatus = createAsyncThunk(
  "auth/checkStatus",
  async (_, { rejectWithValue }) => {
    try { const response = await axios.get(`${BASE_URL}/auth/check`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
});


          
    // TODO: Implement authentication status check

  


// TODO: Implement login thunk
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
       console.log("Login credential", credentials);
      const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
      console.log("Login response:", response.data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
    // TODO: Implement login functionality
    // 1. Make a POST request to /auth/login with credentials
    // 2. Return the response data
    // 3. Handle errors appropriately
  }
);

// TODO: Implement register thunk
export const register = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try{ const response = await axios.post(`${BASE_URL}/auth/register`, userData);
    console.log("Registration response:", response.data);
    //console.log("Registration response:", response.data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// TODO: Implement logout thunk
export const logout = createAsyncThunk(
  "auth/logout",
  async ( { rejectWithValue }) => { 
    try {
      await axios.post(`${BASE_URL}/auth/logout`);
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  
  }
);
const storedToken = localStorage.getItem("token");

const initialState = {
  user: null,
  isAuthenticated:  false,
  status: "idle",
  loading: false,
  error: null,
  token: storedToken,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
 // token: storedToken,
 // reducers: {
    //clearError: (state) => {
    //const token = localStorage.getItem("token");
   // if (token) {
   // state.token = token;
    //state.isAuthenticated = !!token;
    //state.loading = true;
    //state.error = null;
 // }},
  extraReducers: (builder) => {
    builder
    // Add cases for checkAuthStatus
    .addCase(checkAuthStatus.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(checkAuthStatus.fulfilled, (state, action) => {
            state.loading = false;
            state.isAuthenticated = action.payload.isAuthenticated;
            state.user = action.payload.user || null;
          })
          .addCase(checkAuthStatus.rejected, (state, action) => {
            state.loading = false;
            state.isAuthenticated = false;
            state.user = null;
            state.error = action.payload || "Failed to check authentication status";
          })

          // Add cases for login
          .addCase(loginUser.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(loginUser.fulfilled, (state, action) => {
            console.log( state.isAuthenticated)
            console.log(action.payload)
           // localStorage.setItem("token", action.payload.token);
            state.loading=false
            state.status = "succeeded";
            state.isAuthenticated = true
            state.user = action.payload.user,
            state.token = action.payload.token;
          })
          .addCase(loginUser.rejected, (state, action) => {
            state.loading = false;
            state.isAuthenticated = false;
            state.user = null;
            state.error = action.payload || "Failed to login";
          })
          // add register cases
          .addCase(register.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(register.fulfilled, (state, action) => {
            state.loading = false;
            state.isAuthenticated = action.payload.isAuthenticated;
            state.user = action.payload.user || null;
          })
          .addCase(register.rejected, (state, action) => {
            state.loading = false;
            state.isAuthenticated = false;
            state.user = null;
            state.error = action.payload || "Failed to register";
          })
          // add logout cases
          .addCase(logout.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(logout.fulfilled, (state) => {
            localStorage.removeItem("token");
            state.token = null;
            state.loading = false;
            state.isAuthenticated = false;
            state.user = null;
            state.error = null;
          })
          .addCase(logout.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload || "Failed to logout";
          });
        }}
      );

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
