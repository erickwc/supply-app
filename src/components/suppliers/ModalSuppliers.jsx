import React, { useEffect, useState } from "react";
import InputRegister from "../InputRegister.jsx"; // reutilizamos tus componentes
import { X } from "lucide-react";

const ModalSuppliers = ({ show, onClose, onSave, supplier }) => {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    phone: "",
    email: "",
    isActive: true,
  });

  const [hasErrors, setHasErrors] = useState(false);
  const [saving, setSaving] = useState(false);

  // Rellenar datos si es edición
  useEffect(() => {
    if (supplier) {
      setFormData({
        companyName: supplier.companyName || "",
        contactName: supplier.contactName || "",
        phone: supplier.phone || "",
        email: supplier.email || "",
        isActive: supplier.isActive,
      });
    } else {
      setFormData({
        companyName: "",
        contactName: "",
        phone: "",
        email: "",
        isActive: true,
      });
    }
  }, [supplier]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setHasErrors(false);
  };

  const validate = () => {
    const required = ["companyName", "contactName", "phone", "email"];
    const missing = required.some((f) => !formData[f]?.trim());
    setHasErrors(missing);
    return !missing;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setSaving(true);
    onSave(formData, supplier?.id || null);
    setSaving(false);
  };

  if (!show) return null;

  const isEditing = Boolean(supplier);

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="dark:bg-neutral-900 border-gray-200 bg-white rounded-lg w-[480px] p-4 grid gap-6 border dark:border-neutral-800">
        {/* HEADER */}
        <div className="flex justify-between items-start">
          <div className="grid gap-1">
            <h2 className="text-sl font-medium text-gray-800 dark:text-neutral-200">
              {isEditing ? "Editar proveedor" : "Registrar nuevo proveedor"}
            </h2>
            <p className="text-sm text-gray-600 dark:text-neutral-400">
              {isEditing
                ? "Modifica los datos del proveedor."
                : "Completa la información para añadir un proveedor."}
            </p>
          </div>
          <button type="button" onClick={onClose}>
            <X
              strokeWidth={1.5}
              className="w-5 h-5 text-gray-700 dark:text-neutral-200 cursor-pointer"
            />
          </button>
        </div>

        {/* ERRORES */}
        {hasErrors && (
          <div className="px-3 py-2 bg-red-100 text-red-700 text-sm rounded-lg">
            Todos los campos obligatorios deben completarse.
          </div>
        )}

        {/* FORM */}
        <form className="grid gap-4">
          <InputRegister
            label="Nombre de la empresa"
            placeholder="Ingresa el nombre de la empresa"
            value={formData.companyName}
            onChange={(e) => handleChange("companyName", e.target.value)}
          />
          <InputRegister
            label="Nombre de contacto"
            placeholder="Ingresa el nombre del contacto"
            value={formData.contactName}
            onChange={(e) => handleChange("contactName", e.target.value)}
          />
          <div className="flex gap-2">
            <InputRegister
              label="Numero de teléfono"
              placeholder="Ingresa el numero de teléfono"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
            />
            <InputRegister
              label="Correo electrónico"
              placeholder="ejemplo@email.com"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
          </div>

          {/* BOTÓN */}
          <button
            type="button"
            disabled={saving}
            onClick={handleSubmit}
            className="px-4 cursor-pointer transition-colors duration-200 mt-4 w-full py-2 bg-emerald-800 text-white text-sm rounded-lg hover:bg-[var(--green-hover)] disabled:opacity-50"
          >
            {saving
              ? "Guardando..."
              : isEditing
              ? "Guardar cambios"
              : "Registrar proveedor"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ModalSuppliers;
