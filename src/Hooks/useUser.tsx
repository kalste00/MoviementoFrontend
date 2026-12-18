import { useState } from 'react';
import type { User } from '../Types/User';

export const useUser = () => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const registerUser = (name: string, email: string, password: string) => {
        const newUser: User = {
            id: Date.now().toString(),
            name,
            email,
            password,
        };
        setUser(newUser);
    };

    const login = (email: string, password: string) => {
        if(user && user.email === email && user.password === password) {
            setIsLoggedIn(true);
        } else {
            setIsLoggedIn(false);
        }
    };

    return { user, registerUser, login, isLoggedIn, setIsLoggedIn };
};