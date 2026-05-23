import Context from './Context';
import CryptoJS from 'crypto-js';

import cookies from 'js-cookie';

import { useEffect, useState, useRef } from 'react';
import { requestAuth } from '../config/UserRequest';
import { ToastContainer } from 'react-toastify';
import { requestGetAllCategory } from '../config/categoryRequest';
import { requestGetJobsByAdmin } from '../config/jobRequest';
import { io } from 'socket.io-client';
import { requestGetAllConversation } from '../config/ConversationRequest';
import { useNavigate } from 'react-router-dom';

export function Provider({ children }) {
    const [dataUser, setDataUser] = useState({});
    const [dataCategory, setDataCategory] = useState([]);
    const [jobs, setJobs] = useState([]);

    const [conversations, setConversations] = useState([]);
    const [newMessage, setNewMessage] = useState(null);

    const socketRef = useRef(null);

    useEffect(() => {
        const fetchConversations = async () => {
            const res = await requestGetAllConversation();
            setConversations(res.metadata);
        };
        if (dataUser._id) {
            fetchConversations();
        }
    }, [dataUser._id]);

    useEffect(() => {
        if (!dataUser._id) return;

        const socket = io(import.meta.env.VITE_API_URL, {
            withCredentials: true,
        });

        socket.on('new_message', (data) => {
            setNewMessage(data);
        });

        socket.on('new_conversation', (data) => {
            setConversations((prev) => [data, ...prev]);
        });

        socketRef.current = socket;

        return () => {
            socket.disconnect();
        };
    }, [dataUser._id]);

    const fetchCategory = async () => {
        const res = await requestGetAllCategory();
        setDataCategory(res.metadata);
    };

    const fetchJobs = async () => {
        const res = await requestGetJobsByAdmin();
        setJobs(res.metadata);
    };

    const fetchAuth = async () => {
        try {
            const res = await requestAuth();
            const bytes = CryptoJS.AES.decrypt(res.metadata, import.meta.env.VITE_SECRET_CRYPTO);
            const originalText = bytes.toString(CryptoJS.enc.Utf8);
            if (!originalText) {
                console.error('Failed to decrypt data');
                return;
            }
            const user = JSON.parse(originalText);
            setDataUser(user);
        } catch (error) {
            console.error('Auth error:', error);
        }
    };

    useEffect(() => {
        const token = cookies.get('logged');
        fetchCategory();
        if (!token) {
            return;
        }

        fetchAuth();
        fetchJobs();
    }, []);

    return (
        <Context.Provider
            value={{
                dataUser,
                dataCategory,
                jobs,
                fetchJobs,
                conversations,
                newMessage,
            }}
        >
            {children}
            <ToastContainer />
        </Context.Provider>
    );
}
