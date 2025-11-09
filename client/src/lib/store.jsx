import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import notificationReducer from './slices/notificationSlice';
import socketReducer from './slices/socketSlice';
import themeReducer from './slices/themeSlice';
import { authSlice } from '../features/api/authSlice';
const store = configureStore({
  reducer: {
    auth: authReducer,
    notifications: notificationReducer,
    socket: socketReducer,
    theme: themeReducer,
    [authSlice.reducerPath]: authSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authSlice.middleware),
});

export default store;