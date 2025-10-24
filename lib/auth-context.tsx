"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { User } from "./types"
import { demoUsers } from "./mock-data"

interface AuthContextType {
  user: (User & { email: string }) | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<(User & { email: string }) | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check localStorage for existing session
    const storedUser = localStorage.getItem("bpcc_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    const demoUser = demoUsers.find((u) => u.email === email && u.password === password)
    if (demoUser) {
      const userData = { ...demoUser, email }
      setUser(userData)
      localStorage.setItem("bpcc_user", JSON.stringify(userData))
    } else {
      throw new Error("Credenciales inválidas")
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("bpcc_user")
  }

  return <AuthContext.Provider value={{ user, isLoading, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
