"use client";

import React, { createContext, useState, useEffect, ReactNode } from "react";
import type { User, Role } from "@/lib/types";
import { users, companies } from "@/lib/data";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string) => void;
  logout: () => void;
  signup: (companyName: string, name: string, email: string) => void;
  hasRole: (role: Role | Role[]) => boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user in localStorage
    try {
      const storedUserId = localStorage.getItem("expenseflow-user-id");
      if (storedUserId) {
        const foundUser = users.find((u) => u.id === storedUserId);
        setUser(foundUser || null);
      }
    } catch (error) {
      // localStorage is not available
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (email: string) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const foundUser = users.find((u) => u.email === email);
      if (foundUser) {
        setUser(foundUser);
        try {
            localStorage.setItem("expenseflow-user-id", foundUser.id);
        } catch (error) {}
      }
      setLoading(false);
    }, 500);
  };

  const logout = () => {
    setUser(null);
    try {
        localStorage.removeItem("expenseflow-user-id");
    } catch(error) {}
  };

  const signup = (companyName: string, name: string, email: string) => {
    setLoading(true);
    // Simulate API call to create user and company
    setTimeout(() => {
        const newCompany = { id: `comp_${Date.now()}`, name: companyName, baseCurrency: "USD" as const };
        companies.push(newCompany);

        const newUser: User = {
            id: `user_${Date.now()}`,
            name,
            email,
            role: "Admin", // First user becomes admin
            avatarUrl: `https://picsum.photos/seed/${name}/200/200`,
            companyId: newCompany.id,
        };
        users.push(newUser);
        setUser(newUser);
        try {
            localStorage.setItem("expenseflow-user-id", newUser.id);
        } catch (error) {}
        setLoading(false);
    }, 500);
  };
  
  const hasRole = (role: Role | Role[]) => {
    if (!user) return false;
    const rolesToCheck = Array.isArray(role) ? role : [role];
    return rolesToCheck.includes(user.role);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, signup, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
};
