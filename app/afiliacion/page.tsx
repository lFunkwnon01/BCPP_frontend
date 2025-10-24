"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FormField } from "@/components/form-field"
import { FormProgress } from "@/components/form-progress"
import { CheckCircle } from "lucide-react"

interface FormData {
  // Step 1: Personal
  nombre: string
  apellido: string
  email: string
  telefono: string

  // Step 2: Company
  empresa: string
  ruc: string
  rubro: string
  website: string

  // Step 3: Membership
  planInteres: string
  motivacion: string
  aceptaTerminos: boolean
}

export default function AfiliacionPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    empresa: "",
    ruc: "",
    rubro: "",
    website: "",
    planInteres: "premium_plus",
    motivacion: "",
    aceptaTerminos: false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const steps = ["Datos Personales", "Información Empresarial", "Plan de Membresía", "Confirmación"]

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {}

    if (step === 1) {
      if (!formData.nombre.trim()) newErrors.nombre = "El nombre es requerido"
      if (!formData.apellido.trim()) newErrors.apellido = "El apellido es requerido"
      if (!formData.email.trim()) newErrors.email = "El email es requerido"
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Email inválido"
      if (!formData.telefono.trim()) newErrors.telefono = "El teléfono es requerido"
      else if (!/^\+?[0-9\s\-()]{7,}$/.test(formData.telefono)) newErrors.telefono = "Teléfono inválido"
    }

    if (step === 2) {
      if (!formData.empresa.trim()) newErrors.empresa = "El nombre de empresa es requerido"
      if (!formData.ruc.trim()) newErrors.ruc = "El RUC es requerido"
      else if (!/^\d{11}$/.test(formData.ruc.replace(/\D/g, ""))) newErrors.ruc = "RUC debe tener 11 dígitos"
      if (!formData.rubro.trim()) newErrors.rubro = "El rubro es requerido"
    }

    if (step === 3) {
      if (!formData.motivacion.trim()) newErrors.motivacion = "Cuéntanos tu motivación"
      if (!formData.aceptaTerminos) newErrors.aceptaTerminos = "Debes aceptar los términos"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }))
    }
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length))
    }
  }

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const handleSubmit = async () => {
    if (!validateStep(3)) return

    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navigation />

        <section className="flex-1 py-16 px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="p-12 text-center">
              <div className="flex justify-center mb-6">
                <CheckCircle className="w-16 h-16 text-verde" />
              </div>
              <h1 className="text-3xl font-bold text-navy mb-4">¡Solicitud Enviada!</h1>
              <p className="text-gray-600 mb-6">
                Gracias por tu interés en BPCC. Hemos recibido tu solicitud de afiliación.
              </p>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8 text-left">
                <h2 className="font-bold text-navy mb-4">Próximos Pasos:</h2>
                <ol className="space-y-3 text-sm text-gray-700">
                  <li className="flex gap-3">
                    <span className="font-bold text-navy">1.</span>
                    <span>Revisaremos tu solicitud en los próximos 2-3 días hábiles</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-navy">2.</span>
                    <span>Te contactaremos para agendar una entrevista de bienvenida</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-navy">3.</span>
                    <span>Completaremos tu perfil y acceso a la plataforma</span>
                  </li>
                </ol>
              </div>

              <p className="text-sm text-gray-600 mb-8">
                Hemos enviado un email de confirmación a <span className="font-bold">{formData.email}</span>
              </p>

              <div className="flex gap-4 justify-center">
                <Button variant="outline" onClick={() => (window.location.href = "/")}>
                  Volver al Inicio
                </Button>
                <Button className="bg-navy hover:bg-blue-900" onClick={() => (window.location.href = "/membresias")}>
                  Ver Planes
                </Button>
              </div>
            </Card>
          </div>
        </section>

        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Solicitud de Afiliación</h1>
          <p className="text-xl text-gray-200">Únete a la comunidad BPCC en 4 sencillos pasos</p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 px-4 flex-1">
        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="mb-12">
            <FormProgress currentStep={currentStep} totalSteps={steps.length} steps={steps} />
          </div>

          <Card className="p-8">
            {/* Step 1: Personal Info */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h2 className="text-2xl font-bold text-navy mb-6">Datos Personales</h2>
                  <p className="text-gray-600 mb-6">Cuéntanos sobre ti</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    label="Nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={(e) => handleInputChange("nombre", e.target.value)}
                    error={errors.nombre}
                    required
                    placeholder="Juan"
                  />
                  <FormField
                    label="Apellido"
                    name="apellido"
                    value={formData.apellido}
                    onChange={(e) => handleInputChange("apellido", e.target.value)}
                    error={errors.apellido}
                    required
                    placeholder="Pérez"
                  />
                </div>

                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  error={errors.email}
                  required
                  placeholder="juan@empresa.com"
                  hint="Usaremos este email para tu cuenta BPCC"
                />

                <FormField
                  label="Teléfono"
                  name="telefono"
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => handleInputChange("telefono", e.target.value)}
                  error={errors.telefono}
                  required
                  placeholder="+51 1 XXXX XXXX"
                  hint="Incluye el código de país"
                />
              </div>
            )}

            {/* Step 2: Company Info */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h2 className="text-2xl font-bold text-navy mb-6">Información Empresarial</h2>
                  <p className="text-gray-600 mb-6">Detalles sobre tu empresa</p>
                </div>

                <FormField
                  label="Nombre de Empresa"
                  name="empresa"
                  value={formData.empresa}
                  onChange={(e) => handleInputChange("empresa", e.target.value)}
                  error={errors.empresa}
                  required
                  placeholder="Mi Empresa S.A.C."
                />

                <FormField
                  label="RUC"
                  name="ruc"
                  value={formData.ruc}
                  onChange={(e) => handleInputChange("ruc", e.target.value)}
                  error={errors.ruc}
                  required
                  placeholder="12345678901"
                  hint="11 dígitos sin guiones"
                />

                <FormField
                  label="Rubro / Industria"
                  name="rubro"
                  value={formData.rubro}
                  onChange={(e) => handleInputChange("rubro", e.target.value)}
                  error={errors.rubro}
                  required
                  placeholder="Ej: Tecnología, Manufactura, Servicios"
                />

                <FormField
                  label="Sitio Web (Opcional)"
                  name="website"
                  type="url"
                  value={formData.website}
                  onChange={(e) => handleInputChange("website", e.target.value)}
                  placeholder="https://miempresa.com"
                />
              </div>
            )}

            {/* Step 3: Membership */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h2 className="text-2xl font-bold text-navy mb-6">Plan de Membresía</h2>
                  <p className="text-gray-600 mb-6">¿Cuál es tu interés?</p>
                </div>

                <div className="space-y-3">
                  {[
                    { value: "premium_plus", label: "Premium Plus - $500/año", desc: "Acceso completo" },
                    { value: "premium", label: "Premium - $300/año", desc: "Acceso principal" },
                    { value: "institucional", label: "Institucional - $200/año", desc: "Acceso básico" },
                  ].map((plan) => (
                    <label
                      key={plan.value}
                      className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.planInteres === plan.value
                          ? "border-navy bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="plan"
                        value={plan.value}
                        checked={formData.planInteres === plan.value}
                        onChange={(e) => handleInputChange("planInteres", e.target.value)}
                        className="w-4 h-4"
                      />
                      <div className="ml-4">
                        <p className="font-semibold text-gray-900">{plan.label}</p>
                        <p className="text-sm text-gray-600">{plan.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ¿Por qué te interesa unirte a BPCC?
                  </label>
                  <textarea
                    value={formData.motivacion}
                    onChange={(e) => handleInputChange("motivacion", e.target.value)}
                    placeholder="Cuéntanos sobre tus objetivos y cómo BPCC puede ayudarte..."
                    rows={4}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy ${
                      errors.motivacion ? "border-red-500" : "border-gray-300"
                    }`}
                    aria-invalid={!!errors.motivacion}
                    aria-describedby={errors.motivacion ? "motivacion-error" : undefined}
                  />
                  {errors.motivacion && (
                    <p id="motivacion-error" className="text-xs text-red-600 mt-1" role="alert">
                      {errors.motivacion}
                    </p>
                  )}
                </div>

                <label className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <input
                    type="checkbox"
                    checked={formData.aceptaTerminos}
                    onChange={(e) => handleInputChange("aceptaTerminos", e.target.checked)}
                    className="w-4 h-4 mt-1"
                    aria-invalid={!!errors.aceptaTerminos}
                  />
                  <div>
                    <p className="text-sm text-gray-700">
                      Acepto los{" "}
                      <a href="#" className="text-navy font-semibold hover:underline">
                        términos y condiciones
                      </a>{" "}
                      y la{" "}
                      <a href="#" className="text-navy font-semibold hover:underline">
                        política de privacidad
                      </a>{" "}
                      de BPCC
                    </p>
                  </div>
                </label>
                {errors.aceptaTerminos && (
                  <p className="text-xs text-red-600" role="alert">
                    {errors.aceptaTerminos}
                  </p>
                )}
              </div>
            )}

            {/* Step 4: Summary */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h2 className="text-2xl font-bold text-navy mb-6">Resumen de tu Solicitud</h2>
                  <p className="text-gray-600 mb-6">Verifica que toda la información sea correcta</p>
                </div>

                <div className="space-y-4">
                  <Card className="p-4 bg-gray-50">
                    <h3 className="font-bold text-navy mb-3">Datos Personales</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Nombre</p>
                        <p className="font-medium">
                          {formData.nombre} {formData.apellido}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Email</p>
                        <p className="font-medium">{formData.email}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Teléfono</p>
                        <p className="font-medium">{formData.telefono}</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4 bg-gray-50">
                    <h3 className="font-bold text-navy mb-3">Información Empresarial</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Empresa</p>
                        <p className="font-medium">{formData.empresa}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">RUC</p>
                        <p className="font-medium">{formData.ruc}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Rubro</p>
                        <p className="font-medium">{formData.rubro}</p>
                      </div>
                      {formData.website && (
                        <div>
                          <p className="text-gray-600">Sitio Web</p>
                          <p className="font-medium text-blue-600">{formData.website}</p>
                        </div>
                      )}
                    </div>
                  </Card>

                  <Card className="p-4 bg-green-50 border border-green-200">
                    <h3 className="font-bold text-verde mb-3">Plan Seleccionado</h3>
                    <p className="text-sm font-medium">
                      {formData.planInteres === "premium_plus"
                        ? "Premium Plus - $500/año"
                        : formData.planInteres === "premium"
                          ? "Premium - $300/año"
                          : "Institucional - $200/año"}
                    </p>
                  </Card>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Nota:</span> Después de enviar tu solicitud, nuestro equipo se
                    pondrá en contacto contigo en 2-3 días hábiles para agendar una entrevista de bienvenida.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8 pt-8 border-t">
              <Button
                variant="outline"
                onClick={handlePrev}
                disabled={currentStep === 1}
                className="flex-1 bg-transparent"
              >
                Anterior
              </Button>

              {currentStep < steps.length ? (
                <Button
                  onClick={handleNext}
                  className="flex-1 bg-navy hover:bg-blue-900"
                  disabled={Object.keys(errors).length > 0}
                >
                  Siguiente
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  className="flex-1 bg-rojo hover:bg-red-700"
                  disabled={isLoading}
                  aria-busy={isLoading}
                >
                  {isLoading ? "Enviando..." : "Enviar Solicitud"}
                </Button>
              )}
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
