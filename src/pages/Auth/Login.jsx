import React, { useState } from "react";
import { Eye, EyeOff, Feather, Package, BarChart3, Users } from "lucide-react";

function Login({ redirectTo = "/inicio" } = {}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        console.log("El backend respondió vacío");
      }

      if (!response.ok) {
        alert(data?.message || "Credenciales incorrectas");
        setLoading(false);
        return;
      }

      localStorage.setItem("token", data.token);
      window.location.href = redirectTo;
    } catch (err) {
      console.error(err);
      alert("Error del servidor");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-white dark:bg-neutral-900">
      {/* LADO IZQUIERDO - FORMULARIO */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo y Header - Mismo estilo del modal */}
          <div className="grid gap-1 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-full bg-emerald-600 dark:bg-emerald-700">
                <Feather className="w-6 h-6 text-white" />
              </div>
              <span className="font-semibold text-lg text-gray-800 dark:text-neutral-200">
                Supply App
              </span>
            </div>

            <h2 className="text-sl font-medium text-gray-800 dark:text-neutral-200">
              Bienvenido de nuevo
            </h2>
            <p className="text-sm text-gray-600 dark:text-neutral-400">
              Ingresa tus credenciales para acceder a tu cuenta
            </p>
          </div>

          {/* Formulario - Mismos estilos del modal */}
          <div className="space-y-6">
            {/* Email - Mismo estilo que InputRegister */}
            <div className="grid gap-1">
              <label className="text-sm font-medium text-gray-700 dark:text-neutral-300">
                Correo electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
                className="
          focus:border-emerald-500 
          focus:shadow-[0_0_0_4px_rgba(34,197,94,0.2)]
          transition
          
          hover:border-gray-300
    hover:shadow-[0_0_0_4px_rgba(59,130,246,0.1)] w-full border dark:border-neutral-700 rounded-lg px-3 py-2 text-sm border-gray-200 bg-white dark:bg-neutral-900 text-gray-700 dark:text-neutral-200 placeholder:text-gray-400 dark:placeholder:text-neutral-500 focus:outline-none  focus:ring-emerald-500 dark:focus:ring-emerald-600"
              />
            </div>

            {/* Password - Mismo estilo que InputRegister */}
            <div className="grid gap-1">
              <label className="text-sm font-medium text-gray-700 dark:text-neutral-300">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="
          focus:border-emerald-500 
          focus:shadow-[0_0_0_4px_rgba(34,197,94,0.2)]
          transition
          
          hover:border-gray-300
    hover:shadow-[0_0_0_4px_rgba(59,130,246,0.1)] w-full border dark:border-neutral-700 rounded-lg px-3 py-2 text-sm border-gray-200 bg-white dark:bg-neutral-900 text-gray-700 dark:text-neutral-200 placeholder:text-gray-400 dark:placeholder:text-neutral-500 focus:outline-none  focus:ring-emerald-500 dark:focus:ring-emerald-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Link de olvidaste contraseña */}

            {/* Submit Button - Mismo estilo del modal */}
            <div>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="px-4 cursor-pointer transition-colors duration-200 w-full py-2 bg-[var(--green)] text-white text-sm rounded-lg hover:bg-[var(--green-hover)] disabled:opacity-50"
              >
                {loading ? "Iniciando sesión..." : "Iniciar sesión"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* LADO DERECHO - PREVIEW */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 dark:from-emerald-700 dark:via-emerald-800 dark:to-emerald-900 p-12 items-center justify-center relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

        <div className="relative z-10 space-y-8 max-w-lg">
          {/* Título */}
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-white leading-tight">
              Gestiona tu inventario de forma inteligente
            </h2>
            <p className="text-emerald-100 text-lg">
              Control total de productos, ventas y proveedores en una sola
              plataforma.
            </p>
          </div>

          {/* Preview Card - Dashboard simulado */}
          <div className="dark:bg-neutral-900 border-gray-200 bg-white rounded-lg p-4 grid gap-6 border dark:border-neutral-800">
            {/* Mini Header */}
            <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-neutral-700">
              <div className="p-2 rounded-full bg-emerald-600 dark:bg-emerald-700">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-sl text-gray-800 dark:text-neutral-200">
                  Dashboard
                </h3>
                <p className="text-sm text-gray-600 dark:text-neutral-400">
                  Vista general
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600 dark:text-neutral-400">
                  <Package className="w-4 h-4" />
                  <span className="text-sm font-medium">Productos</span>
                </div>
                <p className="text-2xl font-bold text-gray-800 dark:text-neutral-200">
                  1,234
                </p>
                <p className="text-sm text-emerald-600 dark:text-emerald-500">
                  +12% este mes
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600 dark:text-neutral-400">
                  <Users className="w-4 h-4" />
                  <span className="text-sm font-medium">Clientes</span>
                </div>
                <p className="text-2xl font-bold text-gray-800 dark:text-neutral-200">
                  589
                </p>
                <p className="text-sm text-emerald-600 dark:text-emerald-500">
                  +8% este mes
                </p>
              </div>
            </div>

            {/* Mini Chart Representation */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600 dark:text-neutral-400">
                Ventas últimos 7 días
              </p>
              <div className="flex items-end gap-1 h-20">
                {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-emerald-600 dark:bg-emerald-700 rounded-t transition-all hover:bg-emerald-700 dark:hover:bg-emerald-600"
                    style={{ height: `${height}%` }}
                  ></div>
                ))}
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-3">
            {[
              "Control de inventario en tiempo real",
              "Gestión de ventas y facturación",
              "Reportes y análisis detallados",
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-white">
                <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="text-emerald-50">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
