"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type AuthState = {
    authed: boolean;
    token?: string;
    username?: string;
    login: (token: string, username: string) => void;
    logout: () => void;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [token, setToken] = useState<string | null>(null);
    const [username, setUsername] = useState<string | null>(null);

    useEffect(() => {
        const t = localStorage.getItem("token");
        const u = localStorage.getItem("username");
        if (t) setToken(t);
        if (u) setUsername(u);
    }, []);

    const login = (t: string, u: string) => {
        localStorage.setItem("token", t);
        localStorage.setItem("username", u);
        setToken(t);
        setUsername(u);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        setToken(null);
        setUsername(null);
    };

    return (
        <AuthContext.Provider
            value={{
                authed: !!token,
                token: token ?? undefined,
                username: username ?? undefined,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}
