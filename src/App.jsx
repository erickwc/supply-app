import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Login from "./pages/Auth/Login.jsx";

// Importar tus páginas
import InicioProductos from "./pages/productos/InicioProductos.jsx";
import NuevoProductos from "./pages/productos/NuevoProducto.jsx";
import InicioUsuarios from "./pages/Usuarios/InicioUsuarios.jsx";
import NuevoUsuario from "./pages/Usuarios/InicioUsuarios.jsx";
import RegistroVenta from "./pages/Caja/RegistroVenta.jsx";
import InicioCaja from "./pages/Caja/InicioCaja.jsx";
import InicioCategorias from "./pages/Categorias/InicioCategorias.jsx";
import InicioProveedores from "./pages/Proveedores/InicioProveedores.jsx";
import InicioClientes from "./pages/Clientes/InicioClientes.jsx";
import InicioVenta from "./pages/Ventas/InicioVenta.jsx";
import Dashboard from "./pages/Dashboard/InicioDashboard.jsx";

// ⛔ Componente para rutas protegidas
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" />;
  return children;
}

// 🆕 Componente interno que usa useLocation
function AppContent() {
  const location = useLocation();

  // ✅ No mostrar Navbar en la ruta de login
  const showNavbar = location.pathname !== "/login";

  // ✅ Cargar tema guardado al montar la app
  React.useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    const isDark = saved ? JSON.parse(saved) : false;

    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return (
    <div className="h-screen min-w-screen flex dark:bg-neutral-900">
      {/* Solo mostrar Navbar si NO estamos en /login */}
      {showNavbar && <Navbar />}

      <Routes>
        {/* Página inicial → login */}
        <Route path="/login" element={<Login redirectTo="/inicio" />} />

        {/* RUTAS PROTEGIDAS */}
        <Route
          path="/inicio"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/productos"
          element={
            <ProtectedRoute>
              <InicioProductos />
            </ProtectedRoute>
          }
        />

        <Route
          path="/productos/nuevo"
          element={
            <ProtectedRoute>
              <NuevoProductos />
            </ProtectedRoute>
          }
        />

        <Route
          path="/usuarios"
          element={
            <ProtectedRoute>
              <InicioUsuarios />
            </ProtectedRoute>
          }
        />

        <Route
          path="/usuarios/nuevo"
          element={
            <ProtectedRoute>
              <NuevoUsuario />
            </ProtectedRoute>
          }
        />

        <Route
          path="/caja"
          element={
            <ProtectedRoute>
              <InicioCaja />
            </ProtectedRoute>
          }
        />

        <Route
          path="/caja/nuevo"
          element={
            <ProtectedRoute>
              <RegistroVenta />
            </ProtectedRoute>
          }
        />

        <Route
          path="/categorias"
          element={
            <ProtectedRoute>
              <InicioCategorias />
            </ProtectedRoute>
          }
        />

        <Route
          path="/proveedores"
          element={
            <ProtectedRoute>
              <InicioProveedores />
            </ProtectedRoute>
          }
        />

        <Route
          path="/clientes"
          element={
            <ProtectedRoute>
              <InicioClientes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ventas"
          element={
            <ProtectedRoute>
              <InicioVenta />
            </ProtectedRoute>
          }
        />

        {/* Si no encuentra ruta → redirigir a login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
