import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: [
    { id: 1, message: 'Welcome to the dashboard!', read: false, timestamp: new Date().toISOString() },
    { id: 2, message: 'Your profile has been updated', read: false, timestamp: new Date().toISOString() },
    { id: 3, message: 'New feature available', read: true, timestamp: new Date().toISOString() },
  ],
  unreadCount: 2,
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    setNotifications: (state, action) => {
      state.notifications = action.payload;
      state.unreadCount = action.payload.filter(n => !n.read).length;
    },
    addNotification: (state, action) => {
      state.notifications.unshift({
        id: Date.now(),
        message: action.payload,
        read: false,
        timestamp: new Date().toISOString(),
      });
      state.unreadCount += 1;
    },
    markAsRead: (state, action) => {
      const notification = state.notifications.find(n => n.id === action.payload);
      if (notification && !notification.read) {
        notification.read = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllAsRead: (state) => {
      state.notifications.forEach(n => n.read = true);
      state.unreadCount = 0;
    },
    clearNotifications: (state) => {
      state.notifications = [];
      state.unreadCount = 0;
    },

  },
});

export const {setNotifications, addNotification, markAsRead, markAllAsRead, clearNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;