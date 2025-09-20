import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../BaseUrl";
import { data } from "autoprefixer";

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
      const response = await axios.get(`${BASE_URL}/auth/check`)
        return response.data.user

    } catch (error) {
      if (error.response?.data.error) {
        throw new Error(error.response.data.error)
      }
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
    try {

      const response = await axios.post(`${BASE_URL}/auth/login`, credentials)
      console.log(response.data)
      return response.data
    } catch (error) {
      if (error.response?.data?.error)
         throw new Error(error.data.error)
    }
    throw error;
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
    try {

      const response = await axios.post(`${BASE_URL}/auth/register`, userData)
      return response.data.user

    } catch (error) {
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
    try {
      await axios.post(`${BASE_URL}/auth/logout`)

    } catch (error) {
      if (error.response?.data?.error) {
        throw new Error(error.response.data.error)
      }
      throw error;
    }
  }
);
// Implement forgotPassword thunk
 export const  forgotPassword = createAsyncThunk(
  "auth/fogetpassword",
   async (data, { rejectWithValue }) => {
    try {
     const response =  await axios.post(`${BASE_URL}/auth/forgotpassword`,data)
       console.log(response.data)
     return response.data.user
    } catch (error) {
      throw error
    }
   }
 );

 // Implement ResetPassword thunk
 export const  resetPassword = createAsyncThunk(
  "auth/resetpassword",
   async (_, { rejectWithValue }) => {
    try {
     const response =  await axios.post(`${BASE_URL}/auth/resetPassword`, data)
        return response.data.user
    } catch (error) {
      throw error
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
    builder
    // TODO: Add cases for checkAuthStatus
    .addCase(checkAuthStatus.pending, (state) => {
      state.status = "loading"
    })
    .addCase(checkAuthStatus.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.isAuthenticated = true;
      state.user = action.payload;
      state.error = null;
    })
    .addCase(checkAuthStatus.rejected, (state) => {
      state.status = "idle";
      state.isAuthenticated = false;
      state.user = null
    })
    // TODO: Add cases for login
    .addCase(login.pending, (state) => {
      state.status = "loading"
      state.error = null;
    })
    .addCase(login.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.isAuthenticated = true;
      state.user = action.payload;
      state.error = null;
    })
    .addCase(login.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message
    })
    // TODO: Add cases for register
    .addCase(registerUser.pending, (state) => {
      state.status = "loading";
      state.error = null
    })
    .addCase(registerUser.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.isAuthenticated = true;
      state.user = action.payload;
      state.error = null;
    })
    .addCase(registerUser.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message
      
    })
    // TODO: Add cases for logout
    .addCase(logout.fulfilled, (state) => {
      state.status = "idle";
      state.isAuthenticated = false;
      state.user = null
      state.error = null
    })
      // TODO: Add cases for forgottenPassword
      .addCase(forgotPassword.pending, (state) => {
        state.status = "loading"
        state.error = null;
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.message = action.payload.message;
        state.error = null;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

        // TODO: Add cases for ResetPassword
        .addCase(resetPassword.pending, (state) => {
          state.status = "loading"
          state.error = null;
        })
        .addCase(resetPassword.fulfilled, (state, action) => {
          state.status = "succeeded";
          state.message = action.payload.message;
          state.error = null;
        })
        .addCase(resetPassword.rejected, (state, action) => {
          state.status = "failed";
          state.error = action.error.message;
        })
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
