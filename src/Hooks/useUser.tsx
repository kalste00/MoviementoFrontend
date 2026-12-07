import { useState, useEffect } from 'react';
import type { User } from '../Types/User';

export const useUser = () => {
    const [user, setUser] = useState<User | null>(null);
    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const registerUser = (name: string, email: string, password: string) => {
        const newUser: User = {
            id: Date.now().toString(),
            name,
            email,
            password,
        };
        setUser(newUser);
        localStorage.setItem('user', JSON.stringify(newUser));
    };

    const login = (name: string, email: string, password: string) => {
        const existingUser = localStorage.getItem('user');
        if (existingUser) {
            setUser(JSON.parse(existingUser));
        }
    };

    return { user, registerUser, login };
};