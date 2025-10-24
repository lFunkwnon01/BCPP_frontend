"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"
import Link from "next/link"
import { FormField } from "@/components/form-field"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [emailError, setEmailError] = useState("")
  const [passwordError, setPasswordError] = useState("")
  const { login } = useAuth()
  const router = useRouter()

  const validateEmail = (value: string) => {
    if (!value) {
      setEmailError("El email es requerido")
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setEmailError("Ingresa un email válido")
    } else {
      setEmailError("")
    }
  }

  const validatePassword = (value: string) => {
    if (!value) {
      setPasswordError("La contraseña es requerida")
    } else if (value.length < 6) {
      setPasswordError("La contraseña debe tener al menos 6 caracteres")
    } else {
      setPasswordError("")
    }
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setEmail(value)
    validateEmail(value)
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setPassword(value)
    validatePassword(value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validar antes de enviar
    validateEmail(email)
    validatePassword(password)

    if (emailError || passwordError || !email || !password) {
      setError("Por favor, completa todos los campos correctamente")
      return
    }

    setIsLoading(true)

    try {
      await login(email, password)
      router.push("/")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al iniciar sesión")
    } finally {
      setIsLoading(false)
    }
  }

  const demoCredentials = [
    { email: "admin@demo.bpcc", password: "Admin#2025", role: "Admin" },
    { email: "pp@demo.bpcc", password: "Member#2025", role: "Member (Premium Plus)" },
    { email: "p@demo.bpcc", password: "Member#2025", role: "Member (Premium)" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy to-blue-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold">BPCC</span>
            </div>
            <h1 className="text-2xl font-bold text-navy">Iniciar Sesión</h1>
            <p className="text-gray-600 text-sm mt-2">Plataforma BPCC</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 mb-6" noValidate>
            <FormField
              label="Email"
              name="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              error={emailError}
              placeholder="tu@email.com"
              disabled={isLoading}
              required
              hint="Usa tu email registrado en BPCC"
            />

            <FormField
              label="Contraseña"
              name="password"
              type="password"
              value={password}
              onChange={handlePasswordChange}
              error={passwordError}
              placeholder="••••••••"
              disabled={isLoading}
              required
            />

            {error && (
              <div
                className="flex gap-2 p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm"
                role="alert"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-navy hover:bg-blue-900 transition-all duration-200"
              disabled={isLoading || !!emailError || !!passwordError}
              aria-busy={isLoading}
            >
              {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
            </Button>
          </form>

          <div className="border-t pt-6">
            <p className="text-sm font-semibold text-gray-700 mb-3">Credenciales de Demo:</p>
            <div className="space-y-2">
              {demoCredentials.map((cred, i) => (
                <div
                  key={i}
                  className="p-3 bg-gray-50 rounded-md text-xs hover:bg-gray-100 transition-colors cursor-pointer"
                  onClick={() => {
                    setEmail(cred.email)
                    setPassword(cred.password)
                    setEmailError("")
                    setPasswordError("")
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setEmail(cred.email)
                      setPassword(cred.password)
                      setEmailError("")
                      setPasswordError("")
                    }
                  }}
                  aria-label={`Usar credenciales de ${cred.role}`}
                >
                  <p className="font-medium text-gray-900">{cred.role}</p>
                  <p className="text-gray-600">Email: {cred.email}</p>
                  <p className="text-gray-600">Pass: {cred.password}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-sm text-navy hover:underline focus:outline-none focus:ring-2 focus:ring-navy rounded"
            >
              Volver al inicio
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
