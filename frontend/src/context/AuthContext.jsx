import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            // Simulating fetching user data from token or an endpoint
            const savedUser = localStorage.getItem('user');
            if (savedUser) {
                setUser(JSON.parse(savedUser));
            }
        } else {
            delete axios.defaults.headers.common['Authorization'];
        }
        setLoading(false);
    }, [token]);

    const login = async (username, password) => {
        const response = await axios.post('http://localhost:8080/api/auth/login', { username, password }, {
            headers: { Authorization: undefined }
        });
        const { token, role, username: returnedUsername } = response.data;
        const loggedUser = { role, username: returnedUsername };
        
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(loggedUser));
        
        setToken(token);
        setUser(loggedUser);
        return loggedUser;
    };

    const register = async (username, password, role) => {
        const response = await axios.post('http://localhost:8080/api/auth/register', { username, password, role }, {
            headers: { Authorization: undefined }
        });
        return response.data;
    };

    const loginWithToken = (newToken, userData) => {
        localStorage.setItem('token', newToken);
        localStorage.setItem('user', JSON.stringify(userData));
        axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
        setToken(newToken);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, register, loginWithToken, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
