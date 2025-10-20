import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import notificationReducer from './slices/notificationSlice';
import socketReducer from './slices/socketSlice';
const store = configureStore({
  reducer: {
    auth: authReducer,
    notifications: notificationReducer,
    socket: socketReducer,
  },
});

export default store;