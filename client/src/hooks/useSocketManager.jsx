import { useEffect } from "react";
import { useDispatch, useSelector } from 'react-redux'
import { disconnectSocket, getSocket, initializeSocket } from '../lib/socket';
import { setConnected, setDisconnected } from '../lib/slices/socketSlice';

export const useSocketManager = () => {
    const dispatch = useDispatch();
    const {
        accessToken,
        isAuthenticated
    } = useSelector(state => state.auth);
    const { isConnected } = useSelector(state => state.socket);

    useEffect(() => {
        if (isAuthenticated && accessToken) {
            const socket = initializeSocket(accessToken);

            socket.on('connect', () => {
                dispatch(setConnected());
            });

            socket.on('disconnect', () => {
                dispatch(setDisconnected());
            });

            socket.connect();

            return () => {
                disconnectSocket();
                dispatch(setDisconnected());
            }

        }
        else {
            disconnectSocket();
            dispatch(setDisconnected());
        }

    }, [accessToken, isAuthenticated, dispatch]);
    return { isConnected, socket: getSocket() };
}
