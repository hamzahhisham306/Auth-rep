import { io } from 'socket.io-client';

let socket = null;

export const initializeSocket = (token) => {
    if (socket?.connected) {
        return socket;
    }
    socket = io(import.meta.env.VITE_BACKEND_URL, {
        auth: { token: token },
        withCredentials: true,
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5,
        autoConnect: true,
    });
    return socket;
}

export const getSocket = () => {
    return socket;
};

export const disconnectSocket = () => {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
};