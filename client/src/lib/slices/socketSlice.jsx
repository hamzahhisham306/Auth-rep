import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isConnected: false,
    error: null,
}

const socketSlice = createSlice({
    name: "socket",
    initialState,
    reducers: {
        setConnected: (state) => {
            state.isConnected = true;
            state.error = null;
        },
        setDisconnected: (state) => {
            state.isConnected = false;
            state.error = null;
        },
        setSocketError: (state, action) => {
            state.error = action.payload;
            state.isConnected = false;
        },
        clearSocketError: (state) => {
            state.error = null;
        }
    },
});

export const { setConnected, setDisconnected, setSocketError, clearSocketError } = socketSlice.actions;
export default socketSlice.reducer;