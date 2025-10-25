import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import notificationReducer from './slices/notificationSlice';
import socketReducer from './slices/socketSlice';
import themeReducer from './slices/themeSlice';
const store = configureStore({
  reducer: {
    auth: authReducer,
    notifications: notificationReducer,
    socket: socketReducer,
    theme: themeReducer,
  },
});

export default store;