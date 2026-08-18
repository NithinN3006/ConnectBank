import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const name = localStorage.getItem('name');
        if (token && name) {
            setUser({ name });
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        const res = await api.post('/auth/login', { email, password });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('name', res.data.name);
        setUser({ name: res.data.name });
    };

    const register = async (name, email, password, businessName) => {
        const res = await api.post('/auth/register', { name, email, password, businessName });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('name', res.data.name);
        setUser({ name: res.data.name });
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('name');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
