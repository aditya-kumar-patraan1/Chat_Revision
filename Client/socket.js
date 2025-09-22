import {io} from 'socket.io-client';

const HOST = import.meta.env.VITE_BACKEND_URL;

export const initSocket = () => {
    return io(HOST,{
        transports:["websocket"],
        reconnectionAttempts:"infinity",
        timeout:1000,
        autoConnect:true,
    })
}