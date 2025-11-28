import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

const ModalUser = ({ isOpen, onClose, onSave, user }) => {
  const isEditing = !!user;

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
    isActive: true,
  });

  const [hasErrors, setHasErrors] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEditing) {
      setForm({
        name: user.name || "",
        email: user.email || "",
        password: "",
        role: user.role || "employee",
        isActive: user.isActive ?? true,
      });
    } else {
      setForm({
        name: "",
        email: "",
        password: "",
        role: "employee",
        isActive: true,
      });
    }
  }, [user, isEditing]);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
    setHasErrors(false);
  };

  const validate = () => {
    const required = isEditing
      ? ["name", "email", "role"]
      : ["name", "email", "password", "role"];
    const missing = required.some((f) => !form[f]);
    setHasErrors(missing);
    return !missing;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);

    try {
      const dataToSend = isEditing
        ? {
            name: form.name,
            email: form.email,
            role: form.role,
          }
        : form;

      await onSave(dataToSend);
      onClose();
    } catch (err) {
      console.error("Error guardando usuario:", err);
      alert("Ocurrió un error al guardar el usuario.");
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="dark:bg-neutral-900 border-gray-200 bg-white rounded-lg w-[480px] p-4 grid gap-8 border dark:border-neutral-800">
        {/* HEADER */}
        <div className="flex justify-between items-start">
          <div className="grid gap-1">
            <h2 className="text-sl font-medium text-gray-800 dark:text-neutral-200">
              {isEditing ? "Editar usuario" : "Registrar nuevo usuario"}
            </h2>
            <p className="text-sm text-gray-600 dark:text-neutral-400">
              {isEditing
                ? "Modifica los datos del usuario."
                : "Completa la información para añadir el usuario."}
            </p>
          </div>
          <button type="button" onClick={onClose}>
            <X
              strokeWidth={1.5}
              className="w-5 h-5 text-gray-700 dark:text-neutral-200 cursor-pointer"
            />
          </button>
        </div>

        {/* FORM */}
        <div className="space-y-6">
          {/* Nombre */}
          <div className="grid gap-1">
            <label className="text-sm font-medium text-gray-700 dark:text-neutral-300">
              Nombre completo
            </label>
            <input
              type="text"
              placeholder="Ingresa el nombre completo"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="
          focus:border-emerald-500 
          focus:shadow-[0_0_0_4px_rgba(34,197,94,0.2)]
          transition
          
          hover:border-gray-300
    hover:shadow-[0_0_0_4px_rgba(59,130,246,0.1)] w-full border dark:border-neutral-700 rounded-lg px-3 py-2 text-sm border-gray-200 bg-white dark:bg-neutral-900 text-gray-700 dark:text-neutral-200 placeholder:text-gray-400 dark:placeholder:text-neutral-500 focus:outline-none  focus:ring-emerald-500 dark:focus:ring-emerald-600"
            />
          </div>

          {/* Email */}
          <div className="grid gap-1">
            <label className="text-sm font-medium text-gray-700 dark:text-neutral-300">
              Correo electrónico
            </label>
            <input
              type="email"
              placeholder="usuario@ejemplo.com"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="
          focus:border-emerald-500 
          focus:shadow-[0_0_0_4px_rgba(34,197,94,0.2)]
          transition
          
          hover:border-gray-300
    hover:shadow-[0_0_0_4px_rgba(59,130,246,0.1)] w-full border dark:border-neutral-700 rounded-lg px-3 py-2 text-sm border-gray-200 bg-white dark:bg-neutral-900 text-gray-700 dark:text-neutral-200 placeholder:text-gray-400 dark:placeholder:text-neutral-500 focus:outline-none  focus:ring-emerald-500 dark:focus:ring-emerald-600"
            />
          </div>

          {/* Password (solo al crear) */}
          {!isEditing && (
            <div className="grid gap-1">
              <label className="text-sm font-medium text-gray-700 dark:text-neutral-300">
                Contraseña
              </label>
              <input
                type="password"
                placeholder="Ingresa una contraseña"
                value={form.password}
                onChange={(e) => handleChange("password", e.target.value)}
                className="
          focus:border-emerald-500 
          focus:shadow-[0_0_0_4px_rgba(34,197,94,0.2)]
          transition
          
          hover:border-gray-300
    hover:shadow-[0_0_0_4px_rgba(59,130,246,0.1)] w-full border dark:border-neutral-700 rounded-lg px-3 py-2 text-sm border-gray-200 bg-white dark:bg-neutral-900 text-gray-700 dark:text-neutral-200 placeholder:text-gray-400 dark:placeholder:text-neutral-500 focus:outline-none  focus:ring-emerald-500 dark:focus:ring-emerald-600"
              />
            </div>
          )}

          {/* Role */}
          <div className="grid gap-1">
            <label className="text-sm font-medium text-gray-700 dark:text-neutral-300">
              Rol
            </label>
            <select
              value={form.role}
              onChange={(e) => handleChange("role", e.target.value)}
              className="    hover:shadow-[0_0_0_4px_rgba(59,130,246,0.1)] w-full border dark:border-neutral-700 rounded-lg px-3 py-2 text-sm border-gray-200 bg-white dark:bg-neutral-900 text-gray-700 dark:text-neutral-200 placeholder:text-gray-400 dark:placeholder:text-neutral-500 focus:outline-none  focus:ring-emerald-500 dark:focus:ring-emerald-600"
            >
              <option value="employee">Empleado</option>
              <option value="admin">Administrador</option>
            </select>
          </div>

          {/* ERRORES */}
          {hasErrors && (
            <div className="px-3 py-2 bg-red-100 text-red-700 text-sm rounded-lg">
              Todos los campos obligatorios deben completarse.
            </div>
          )}

          {/* BOTÓN */}
          <div>
            <button
              onClick={handleSubmit}
              disabled={saving}
              className="px-4 cursor-pointer transition-colors duration-200 w-full py-2 bg-[var(--green)] text-white text-sm rounded-lg hover:bg-[var(--green-hover)] disabled:opacity-50"
            >
              {saving
                ? "Guardando..."
                : isEditing
                ? "Guardar cambios"
                : "Registrar usuario"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalUser;
