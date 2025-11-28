import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  Feather,
  Handshake,
  Moon,
  Sun,
  Package,
  UserRound,
  Wallet,
  FolderOpen,
  LayoutDashboard,
  ShoppingCart,
  LogOut,
  ChevronDown,
  ChevronRight,
  Truck,
} from "lucide-react";

// Componente NavButton mejorado
const NavButton = ({ name, icon, active, onClick, badge, indent = false }) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
        indent ? "pl-6" : ""
      } ${
        active
          ? "bg-emerald-600 dark:bg-emerald-700 text-white"
          : "text-gray-700 dark:text-neutral-300 hover:bg-gray-100 dark:hover:bg-neutral-800"
      }`}
    >
      <span className="flex-shrink-0">{icon}</span>
      <span className="text-sm font-medium flex-1 text-left">{name}</span>
      {badge && (
        <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-red-500 text-white">
          {badge}
        </span>
      )}
    </button>
  );
};

// Componente para secciones colapsables
const NavSection = ({ title, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="mb-3">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-500 dark:text-neutral-400 uppercase tracking-wider hover:text-gray-700 dark:hover:text-neutral-300 transition-colors"
      >
        {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        <span>{title}</span>
      </button>
      {isOpen && <div className="space-y-1 mt-1">{children}</div>}
    </div>
  );
};

const Navbar = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState("Dashboard");
  const [darkMode, setDarkMode] = useState(false);

  // Simular badges dinámicos (en producción vendrían de tu API)
  const [badges, setBadges] = useState({
    productos: 3, // Productos con stock bajo
    ventas: 2, // Ventas pendientes
  });

  // Cargar tema al montar el componente
  useEffect(() => {
    document.documentElement.classList.add("transition-colors", "duration-500");

    const saved = localStorage.getItem("darkMode");
    const isDark = saved ? JSON.parse(saved) : false;
    setDarkMode(isDark);

    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const newDark = !darkMode;
    setDarkMode(newDark);

    if (newDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("darkMode", JSON.stringify(newDark));
  };

  const handleNavClick = (route, name) => {
    navigate(route);
    setActive(name);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-white dark:bg-neutral-900 grid content-between w-80 border-r border-neutral-200 dark:border-neutral-700 px-4 pb-4 pt-2 overflow-y-auto">
      {/* Header */}
      <div>
        <div className="flex py-4 border-b border-gray-200 items-center gap-4 dark:border-neutral-700 mb-4">
          <div className="p-2 rounded-full bg-emerald-600 dark:bg-emerald-700">
            <Feather className="w-6 h-6 text-white" />
          </div>
          <span className="font-semibold text-lg text-gray-800 dark:text-neutral-200">
            Suply App
          </span>
        </div>

        {/* Sección: Vista General */}
        <div className="mb-4">
          <NavButton
            name="Dashboard"
            icon={<LayoutDashboard size={20} />}
            active={active === "Dashboard"}
            onClick={() => handleNavClick("/inicio", "Dashboard")}
          />
        </div>

        <NavSection title="Operaciones" defaultOpen={true}>
          <NavButton
            name="Ventas"
            icon={<ShoppingCart size={20} />}
            active={active === "Ventas"}
            onClick={() => handleNavClick("/ventas", "Ventas")}
          />
          <NavButton
            name="Productos"
            icon={<Package size={20} />}
            active={active === "Productos"}
            onClick={() => handleNavClick("/productos", "Productos")}
          />
          <NavButton
            name="Clientes"
            icon={<Wallet size={20} />}
            active={active === "Clientes"}
            onClick={() => handleNavClick("/clientes", "Clientes")}
          />
        </NavSection>

        {/* Separador */}

        {/* Sección: Gestión de Inventario */}
        <NavSection title="Inventario" defaultOpen={true}>
          <NavButton
            name="Categorías"
            icon={<FolderOpen size={20} />}
            active={active === "Categorias"}
            onClick={() => handleNavClick("/categorias", "Categorias")}
          />
          <NavButton
            name="Proveedores"
            icon={<Truck size={20} />}
            active={active === "Proveedores"}
            onClick={() => handleNavClick("/proveedores", "Proveedores")}
          />
        </NavSection>

        {/* Separador */}

        {/* Sección: Administración */}
        <NavSection title="Administración" defaultOpen={false}>
          <NavButton
            name="Usuarios"
            icon={<UserRound size={20} />}
            active={active === "Usuarios"}
            onClick={() => handleNavClick("/usuarios", "Usuarios")}
          />
        </NavSection>
      </div>

      {/* Sección inferior */}
      <div className="space-y-1 border-t border-gray-200 dark:border-neutral-700 pt-4 mt-4">
        <NavButton
          name={darkMode ? "Modo claro" : "Modo oscuro"}
          icon={darkMode ? <Sun size={20} /> : <Moon size={20} />}
          active={false}
          onClick={toggleDarkMode}
        />
        <NavButton
          name="Cerrar sesión"
          icon={<LogOut size={20} />}
          active={false}
          onClick={handleLogout}
        />
      </div>
    </nav>
  );
};

export default Navbar;
