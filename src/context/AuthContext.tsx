"use client";

import { createContext, useContext, useState, useEffect } from "react";

export interface TestReport {
    id: string;
    date: string;
    testName: string;
    doctorName: string;
    result: string;
}

export interface User {
    name: string;
    email: string;
    // Enhanced Profile Fields
    id: string; // Patient ID
    age: string;
    weight: string;
    bloodGroup: string;
    medicalConditions: string;
    address: string;
    testReports: TestReport[];
}

interface AuthContextType {
    user: User | null;
    login: (userData: Omit<User, "id" | "testReports">) => void;
    logout: () => void;
    updateProfile: (updatedData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = (userData: Omit<User, "id" | "testReports">) => {
        const newUser: User = {
            ...userData,
            id: "PID-" + Math.floor(100000 + Math.random() * 900000), // Generate 6-digit Patient ID
            testReports: [ // Mock reports for demo
                {
                    id: "TR-001",
                    date: "2024-11-15",
                    testName: "Complete Blood Count (CBC)",
                    doctorName: "Dr. Rajesh Sharma",
                    result: "Normal"
                },
                {
                    id: "TR-002",
                    date: "2024-10-20",
                    testName: "Lipid Profile",
                    doctorName: "Dr. Amit Verma",
                    result: "Cholesterol slightly high"
                }
            ]
        };
        setUser(newUser);
        localStorage.setItem("user", JSON.stringify(newUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    const updateProfile = (updatedData: Partial<User>) => {
        if (user) {
            const newUser = { ...user, ...updatedData };
            setUser(newUser);
            localStorage.setItem("user", JSON.stringify(newUser));
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
