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
      const response = await axios.get(`${BASE_URL}/auth/check`);
      // 2. Return the response data
      return response.data.user;
    } catch (err) {
      // 3. Handle errors appropriately
      const errorMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Registration failed";
      return rejectWithValue(errorMessage);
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
       const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
       // 2. Return the response data
       console.log("login:", response.data);
       return response.data;
     } catch (err) {
       // 3. Handle errors appropriately
       const errorMessage = err.response?.data?.message || err.response?.data?.error ||"Login failed";
       return rejectWithValue(errorMessage);
     }
  }
  
);

// TODO: Implement register thunk
export const register= createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    // TODO: Implement registration functionality
    // 1. Make a POST request to /auth/register with userData
     try {
       const response = await axios.post(`${ BASE_URL }/auth/register`, userData);
      console.log("register:", response.data);
       // 2. Return the response data
       return response.data.user;
     }
     // 3. Handle errors appropriately
     catch (err) {
       if (err.response?.data?.error) {
         return(err.response?.data?.message);
       }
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
      const response = await axios.post(`${BASE_URL}/auth/logout`)
      localStorage.removeItem("token");
      return null;
    }
    // 2. Handle errors appropriately
    catch (err) {
      if (err.response?.data?.error) {
        return rejectWithValue(err.response?.data?.message);
      }
    }
  
  });  

  
const storedToken = localStorage.getItem("token")

const initialState = {
  user: null,
  isAuthenticated:!!storedToken,
  loading: true,
  token: storedToken,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    checkAuth: (state) => {
      const token = localStorage.getItem("token")
      state.token = token;
      state.isAuthenticated = !!token;
    }
  },
  extraReducers: (builder) => {
    builder
      // TODO: Add cases for checkAuthStatus
      .addCase(checkAuthStatus.pending, (state) => {
        state.status = "loading";
      })
      .addCase(checkAuthStatus.fulfilled, (state, action) => {
        state.status = "success";
        state.isAuthenticated = true;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(checkAuthStatus.rejected, (state, action) => {
        state.status = "fail";
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        localStorage.removeItem("token");
      })
      // TODO: Add cases for login
      .addCase(login.pending, (state) => {
        state.status = "loading";
      })
      .addCase(login.fulfilled, (state, action) => {
        ((state.status = "success"),
          (state.isAuthenticated = true),
          (state.error = null));
        
          if (action.payload) {
            state.user = action.payload.user || action.payload;
            
          if (action.payload.token) {
            localStorage.setItem("token", action.payload.token);
            state.token = action.payload.token;
          }
        }
      })

      .addCase(login.rejected, (state, action) => {
        ((state.status = "fail"), (state.error = action.error.message));
      })

      // TODO: Add cases for register
      .addCase(register.pending, (state) => {
        state.status = "loading";
      })
      .addCase(register.fulfilled, (state, action) => {
        ((state.status = "success"),
          (state.user = action.payload),
          (state.error = null));
      })

      .addCase(register.rejected, (state, action) => {
        ((state.status = "fail"), (state.error = action.error.message));
      })
      // TODO: Add cases for logout
      .addCase(logout.fulfilled, (state) => {
        state.status = "success";
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = null;
      });
  }
})

export const { checkAuth } = authSlice.actions;
export default authSlice.reducer;
