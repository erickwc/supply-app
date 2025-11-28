import React, { useState, useEffect } from "react";
import InputRegister from "./InputRegister.jsx";
import InputSelectRegister from "./InputSelectRegister.jsx";
import { X } from "lucide-react";

const ModalProduct = ({ isOpen, onClose, productId }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    stock: "",
    price: "",
    categoryId: "",
    supplierId: "",
    isActive: true,
    imageFile: null,
  });

  const [categorias, setCategorias] = useState([]);
  const [proveedores, setProveedores] = useState([]);
  const [hasErrors, setHasErrors] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);

  const isEditing = Boolean(productId);

  // Cargar categorías y proveedores
  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const res = await fetch("http://localhost:3000/categories");
        const data = await res.json();
        setCategorias(
          data.map((cat) => ({ value: String(cat.id), label: cat.name }))
        );
      } catch (err) {
        console.error("Error al obtener categorías", err);
      }
    };

    const fetchProveedores = async () => {
      try {
        const res = await fetch("http://localhost:3000/suppliers");
        const data = await res.json();
        setProveedores(
          data.map((prov) => ({
            value: String(prov.id),
            label: prov.companyName,
          }))
        );
      } catch (err) {
        console.error("Error al obtener proveedores", err);
      }
    };

    fetchCategorias();
    fetchProveedores();
  }, []);

  // Cargar datos del producto si estamos editando
  useEffect(() => {
    const fetchProductData = async () => {
      if (productId) {
        setLoading(true);
        try {
          const res = await fetch(
            `http://localhost:3000/products/${productId}`
          );
          const data = await res.json();

          setFormData({
            name: data.name || "",
            description: data.description || "",
            stock: String(data.stock) || "",
            price: String(data.price) || "",
            categoryId: data.category?.id ? String(data.category.id) : "",
            supplierId: data.supplier?.id ? String(data.supplier.id) : "",
            isActive: Boolean(data.isActive),
            imageFile: null,
          });
        } catch (err) {
          console.error("Error al cargar producto:", err);
          alert("No se pudo cargar la información del producto.");
        } finally {
          setLoading(false);
        }
      } else {
        // Resetear formulario para nuevo producto
        setFormData({
          name: "",
          description: "",
          stock: "",
          price: "",
          categoryId: "",
          supplierId: "",
          isActive: true,
          imageFile: null,
        });
      }
    };

    if (isOpen) {
      fetchProductData();
    }
  }, [productId, isOpen]);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setFormData((s) => ({ ...s, [field]: value }));
    setHasErrors(false);
  };

  const validate = () => {
    const required = ["name", "stock", "price", "categoryId", "supplierId"];
    const missing = required.some((f) => !formData[f]);
    setHasErrors(missing);
    return !missing;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);

    try {
      const formPayload = new FormData();
      formPayload.append("name", formData.name);
      formPayload.append("description", formData.description);
      formPayload.append("price", formData.price);
      formPayload.append("stock", formData.stock);
      formPayload.append("categoryId", formData.categoryId);
      formPayload.append("supplierId", formData.supplierId);
      formPayload.append("isActive", formData.isActive);

      if (formData.imageFile) {
        formPayload.append("image", formData.imageFile);
      }

      if (isEditing) {
        // EDITAR
        if (formData.imageFile) {
          await fetch(
            `http://localhost:3000/products/upload-image/${productId}`,
            {
              method: "PATCH",
              body: formPayload,
            }
          );
        }

        const updateData = {
          name: formData.name,
          description: formData.description,
          price: Number(formData.price),
          stock: Number(formData.stock),
          categoryId: Number(formData.categoryId),
          supplierId: Number(formData.supplierId),
        };

        await fetch(`http://localhost:3000/products/${productId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updateData),
        });
      } else {
        // 🚀 CREAR (AQUÍ FALTABA)
        await fetch("http://localhost:3000/products/create", {
          method: "POST",
          body: formPayload,
        });
      }

      onClose();
    } catch (err) {
      console.error("Error guardando producto:", err);
      alert("Ocurrió un error al guardar el producto.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="dark:bg-neutral-900 border-gray-200 bg-white rounded-lg w-[480px] p-4 grid gap-8 border dark:border-neutral-800">
        {/* HEADER */}
        <div className="flex justify-between items-start">
          <div className="grid gap-1">
            <h2 className="text-sl font-medium text-gray-800 dark:text-neutral-200">
              {isEditing ? "Editar producto" : "Registrar nuevo producto"}
            </h2>
            <p className="text-sm text-gray-600 dark:text-neutral-400">
              {isEditing
                ? "Modifica los datos del producto."
                : "Completa la información para añadir el producto."}
            </p>
          </div>
          <button type="button" onClick={onClose}>
            <X
              strokeWidth={1.5}
              className="w-5 h-5 text-gray-700 dark:text-neutral-200 cursor-pointer"
            />
          </button>
        </div>

        {/* Loading state */}
        {loading ? (
          <div className="py-8 text-center text-gray-500">
            Cargando datos del producto...
          </div>
        ) : (
          /* FORM */
          <form onSubmit={handleSubmit} className="space-y-6">
            <InputRegister
              label="Titulo del producto"
              placeholder="Ingresa el nombre del producto"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />

            <div className="flex gap-3">
              <InputRegister
                label="Cantidad en inventario"
                placeholder="Stock"
                value={formData.stock}
                onChange={(e) => handleChange("stock", e.target.value)}
              />
              <InputRegister
                label="Precio de venta"
                placeholder="Ej. 12.50"
                value={formData.price}
                onChange={(e) => handleChange("price", e.target.value)}
              />
            </div>

            <InputSelectRegister
              label="Categoria"
              placeholder="Selecciona una categoría"
              value={formData.categoryId}
              onChange={(v) => handleChange("categoryId", v)}
              options={categorias}
            />

            <InputSelectRegister
              label="Proveedor"
              placeholder="Selecciona un proveedor"
              value={formData.supplierId}
              onChange={(v) => handleChange("supplierId", v)}
              options={proveedores}
            />

            <InputRegister
              label="Descripción (Opcional)"
              placeholder="Descripción"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />

            {/* Subir imagen */}
            <div className="grid gap-1">
              <label className="text-sm font-medium text-gray-700 dark:text-neutral-300">
                Subir imagen (opcional)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleChange("imageFile", e.target.files[0])}
                className="w-full border dark:border-neutral-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-neutral-800 text-gray-700 dark:text-neutral-200"
              />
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
                type="submit"
                disabled={saving}
                className="px-4 cursor-pointer transition-colors duration-200 w-full py-2 bg-[var(--green)] text-white text-sm rounded-lg hover:bg-[var(--green-hover)] disabled:opacity-50"
              >
                {saving
                  ? "Guardando..."
                  : isEditing
                  ? "Guardar cambios"
                  : "Registrar producto"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ModalProduct;
