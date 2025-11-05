import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authServices from '../../services/authServices';
import { disconnectSocket } from '../socket';

const initialState = {
  isAuthenticated: false,
  user: null,
  role: null,
  accessToken: null,
  loading: false,
  error: null,
  isInitialized: false,
  users: [],
  usersLoading: false,
  usersError: null,
  currentPage: 1,
  totalPages: 0,
  totalUsers: 0,
  hasMore: true,
};

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authServices.login(credentials);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Login failed' });
    }
  }
);

export const checkAuth = createAsyncThunk(
  'auth/checkAuth',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authServices.checkAuth();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Authentication check failed' });
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authServices.logout();
      disconnectSocket();
      return null;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Logout failed' });
    }
  }
);

export const getUsers = createAsyncThunk(
  'auth/getUsers',
  async (page, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      const response = await authServices.getUsers({ page });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Fetching users failed' });
    }
  }
);

export const refreshToken = createAsyncThunk(
  'auth/refresh',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authServices.refreshToken();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Token refresh failed' });
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.role = action.payload.user.role;
      state.accessToken = action.payload.accessToken;
    },
    clearAuth: (state) => {
      disconnectSocket();
      state.isAuthenticated = false;
      state.user = null;
      state.role = null;
      state.accessToken = null;
      state.error = null;
      state.isInitialized = true;
    },
    resetUsers: (state) => {
      state.users = [];
      state.currentPage = 1;
      state.totalPages = 0;
      state.totalUsers = 0;
      state.hasMore = true;
      state.usersError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.data.user;
        state.role = action.payload.data.user?.role;
        state.accessToken = action.payload.data.accessToken;
        state.error = null;
        state.isInitialized = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Login failed';
        state.isAuthenticated = false;
      })
      .addCase(checkAuth.pending, (state) => {
        state.loading = true;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.data?.user || action.payload.user;
        state.role = action.payload.data?.user?.role || action.payload.user?.role;
        state.accessToken = action.payload.data?.accessToken || action.payload.accessToken;
        state.isInitialized = true;
      })
      .addCase(checkAuth.rejected, (state) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.role = null;
        state.accessToken = null;
        state.isInitialized = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.user = null;
        state.role = null;
        state.accessToken = null;
        state.error = null;
        state.loading = false;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.accessToken = action.payload.data?.accessToken || action.payload.accessToken;
      })
      .addCase(refreshToken.rejected, (state) => {
        disconnectSocket();
        state.isAuthenticated = false;
        state.user = null;
        state.role = null;
        state.accessToken = null;
      })
      .addCase(getUsers.pending, (state) => {
        state.usersLoading = true;
        state.usersError = null;
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.usersLoading = false;
        
        const newUsers = action.payload.data || [];
        const existingUserIds = new Set(state.users.map(u => u._id));
        const uniqueNewUsers = newUsers.filter(user => !existingUserIds.has(user._id));
        
        state.users = [...state.users, ...uniqueNewUsers];
        
        if (action.payload.pagination) {
          state.currentPage = action.payload.pagination.currentPage;
          state.totalPages = action.payload.pagination.totalPages;
          state.totalUsers = action.payload.pagination.totalUsers;
          state.hasMore = action.payload.pagination.hasMore;
        }
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.usersLoading = false;
        state.usersError = action.payload?.message || 'Fetching users failed';
      });
  },
});

export const { setCredentials, clearAuth, resetUsers } = authSlice.actions;
export default authSlice.reducer;