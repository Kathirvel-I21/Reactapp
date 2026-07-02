import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser ] = useState(null);

    useEffect(() => {
        const StoredUser = localStorage.getItem("user");
        if(StoredUser){
            setUser(StoredUser);
        }
    }, []);

    const login = (username) => {
        localStorage.setItem("user", username);
        setUser(username)
    }
    const logout = ( )=> {
        localStorage.removeItem("user");
        setUser(null);

    }
    return(
        <AuthContext.Provider value={{ user, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}