import React, { useEffect, useState } from "react";
import InputRegister from "../../components/InputRegister.jsx";
import ButtonMain from "../../components/ButtonMain.jsx";
import { X } from "lucide-react";

const ModalCategory = ({ onClose, onCreated, category }) => {
  const isEditing = !!category;

  const [form, setForm] = useState({
    name: "",
    description: "",
    isActive: true,
    id: null,
  });

  useEffect(() => {
    if (category) {
      setForm({
        name: category.name || "",
        description: category.description || "",
        isActive: category.isActive ?? true,
        id: category.id,
      });
    }
  }, [category]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = isEditing
        ? `http://localhost:3000/categories/${form.id}`
        : "http://localhost:3000/categories";

      const method = isEditing ? "PATCH" : "POST";

      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          isActive: form.isActive,
        }),
      });

      onCreated();
      onClose();
    } catch (error) {
      console.error("Error al guardar categoría:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white grid gap-6 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-lg  w-[480px]  p-4 animate-fadeIn">
        <div className="flex gap-2 justify-between items-start">
          <div className="grid gap-2 ">
            <h2 className="text-sl font-medium text-gray-800 dark:text-neutral-200">
              {isEditing ? "Editar categoría" : "Registrar categoría"}
            </h2>
            <p className="text-sm text-gray-600 dark:text-neutral-400">
              {isEditing
                ? "Editar categoría"
                : "Completa la información para añadir la categoría."}
            </p>
          </div>
          <button type="button" onClick={onClose}>
            <X
              strokeWidth={1.5}
              className="w-5 h-5 text-gray-700 dark:text-neutral-200 cursor-pointer"
            />
          </button>
        </div>

        <form className="space-y-8" onSubmit={handleSubmit}>
          <InputRegister
            label="Nombre"
            placeholder="Ingrese el nombre de la categoría"
            value={form.name}
            onChange={(e) =>
              handleChange({ target: { name: "name", value: e.target.value } })
            }
          />

          <InputRegister
            label="Descripción"
            placeholder="Ingrese la descripción"
            value={form.description}
            onChange={(e) =>
              handleChange({
                target: { name: "description", value: e.target.value },
              })
            }
          />
          <ButtonMain
            type="submit"
            className="w-full justify-center mt-4"
            label={isEditing ? "Guardar cambios" : "Crear nueva categoría"}
          />
        </form>
      </div>
    </div>
  );
};

export default ModalCategory;
