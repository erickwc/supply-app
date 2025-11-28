import React, { useEffect, useState } from "react";
import RouteSection from "../../components/RouteSection.jsx";
import NameSection from "../../components/NameSection.jsx";
import InputSearch from "../../components/InputSearchTable.jsx";
import ModalCategory from "../../components/categories/ModalCategory.jsx";
import ConfirmModal from "../../components/ConfirmModal.jsx";
import {
  ClipboardPen,
  Trash2,
  ArchiveRestore,
  BrushCleaning,
  FolderOpen,
  Plus,
} from "lucide-react";

const InicioCategorias = () => {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [categoriaAEliminar, setCategoriaAEliminar] = useState(null);
  const [searchText, setSearchText] = useState("");

  const fetchCategorias = async () => {
    try {
      const res = await fetch("http://localhost:3000/categories");
      const data = await res.json();
      setCategorias(data);
    } catch (err) {
      console.error("Error al obtener categorías:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategorias();
  }, []);

  const columnas = [
    { label: "Nombre", key: "name" },
    { label: "Descripción", key: "description" },
    { label: "# Productos relacionados", key: "products" },
    { label: "Estado", key: "isActive" },
    { label: "Acciones", key: "acciones" },
  ];

  const categoriasFiltradas = categorias.filter((cat) => {
    if (!searchText) return true;
    return cat.name?.toLowerCase().includes(searchText.toLowerCase());
  });

  return (
    <div className="w-full  dark:bg-neutral-900">
      {/* Breadcrumb */}
      <RouteSection sections={["Menú principal", "Categorías"]} />

      {/* Encabezado */}
      <NameSection
        Icon={FolderOpen}
        title="Categorías"
        description="Gestiona todas tus categorías disponibles en el sistema."
        buttonLabel="Registrar nueva categoría"
        buttonIcon={Plus}
        onButtonClick={() => {
          setCategoriaSeleccionada(null);
          setIsModalOpen(true);
        }}
      />

      {/* Tabla */}

      <div className="p-6">
        <div className="border border-gray-200 dark:border-neutral-700 rounded-lg overflow-hidden">
          {/* Buscador */}

          <div className="p-4 flex w-full justify-between gap-2 items-center">
            <div className="relative w-full">
              <InputSearch
                placeholder="Buscar categoría..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              {searchText && (
                <button
                  onClick={() => setSearchText("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-700 transition-colors"
                  title="Limpiar búsqueda"
                >
                  <div className="dark:bg-emerald-600 p-2 bg-emerald-50 cursor-pointer rounded-lg">
                    <BrushCleaning
                      strokeWidth={1.5}
                      className="w-5 h-5 text-emerald-700 dark:text-emerald-100"
                    />
                  </div>
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="p-4 space-y-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-12 bg-gray-100 dark:bg-neutral-800 rounded animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="scroll-container overflow-x-auto">
              <table className="w-full border-collapse">
                {/* HEADER STICKY */}
                <thead className="bg-gray-50 dark:bg-neutral-800 sticky top-0 z-10 block">
                  <tr className="table w-full table-fixed">
                    {columnas.map((col) => (
                      <th
                        key={col.key}
                        className="dark:text-neutral-400 dark:border-neutral-700 px-4 py-4 text-left text-xs border-y border-gray-200 text-gray-600 spacing-2 tracking-wide font-medium uppercase"
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* BODY CON SCROLL */}
                <tbody className="scroll-container block max-h-[calc(100vh-330px)] overflow-y-scroll">
                  {categoriasFiltradas.length > 0 ? (
                    categoriasFiltradas.map((cat) => (
                      <tr key={cat.id} className="table w-full table-fixed">
                        {columnas.map((col) => (
                          <td
                            key={col.key}
                            className="px-4 py-3 text-sm text-gray-700 dark:text-neutral-200 border-b border-gray-200 dark:border-neutral-700"
                          >
                            {col.key === "acciones" ? (
                              <div className="flex gap-2">
                                {/* Editar */}
                                <button
                                  className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900 cursor-pointer"
                                  onClick={() => {
                                    setCategoriaSeleccionada(cat);
                                    setIsModalOpen(true);
                                  }}
                                >
                                  <ClipboardPen
                                    strokeWidth={1.5}
                                    className="w-5 h-5"
                                  />
                                </button>

                                {/* Eliminar / Reactivar */}
                                {cat.isActive ? (
                                  <button
                                    className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900 cursor-pointer"
                                    onClick={() => {
                                      setCategoriaAEliminar(cat);
                                      setIsDeleteModalOpen(true);
                                    }}
                                  >
                                    <Trash2
                                      strokeWidth={1.5}
                                      className="w-5 h-5"
                                    />
                                  </button>
                                ) : (
                                  <button
                                    className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900 cursor-pointer"
                                    onClick={() => {
                                      setCategoriaAEliminar(cat);
                                      setIsDeleteModalOpen(true);
                                    }}
                                  >
                                    <ArchiveRestore
                                      strokeWidth={1.5}
                                      className="w-5 h-5"
                                    />
                                  </button>
                                )}
                              </div>
                            ) : col.key === "isActive" ? (
                              <span
                                className={`px-2 py-1 inline-flex items-center gap-2 text-xs tracking-normal uppercase font-medium rounded-md ${
                                  cat.isActive
                                    ? "text-green-800 bg-green-100 dark:text-emerald-100 dark:bg-emerald-800"
                                    : "bg-red-100 text-red-900 dark:text-red-100 dark:bg-red-900"
                                }`}
                              >
                                {cat.isActive ? "Disponible" : "Cancelado"}
                              </span>
                            ) : col.key === "products" ? (
                              <div className="text-emerald-800 bg-emerald-100 dark:text-emerald-100 dark:bg-emerald-800 text-xs tracking-normal uppercase font-medium inline-flex items-center gap-2 px-2 py-1 rounded-md">
                                <span>{cat.products?.length ?? 0}</span>
                                <p>Productos</p>
                              </div>
                            ) : (
                              cat[col.key] ?? "-"
                            )}
                          </td>
                        ))}
                      </tr>
                    ))
                  ) : (
                    <tr className="table w-full">
                      <td
                        colSpan={columnas.length}
                        className="px-4 py-8 text-center text-sm text-gray-500 dark:text-neutral-400"
                      >
                        No se encontraron categorías con ese nombre.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal crear/editar */}
      {isModalOpen && (
        <ModalCategory
          category={categoriaSeleccionada}
          onClose={() => setIsModalOpen(false)}
          onCreated={fetchCategorias}
        />
      )}

      {/* Confirm modal */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={async () => {
          if (!categoriaAEliminar) return;
          try {
            const url = categoriaAEliminar.isActive
              ? `http://localhost:3000/categories/${categoriaAEliminar.id}`
              : `http://localhost:3000/categories/${categoriaAEliminar.id}/activate`;

            await fetch(url, {
              method: categoriaAEliminar.isActive ? "DELETE" : "PATCH",
            });

            fetchCategorias();
          } catch (err) {
            console.error("Error al actualizar categoría:", err);
          } finally {
            setCategoriaAEliminar(null);
          }
        }}
        title={
          categoriaAEliminar?.isActive
            ? "Archivar categoría"
            : "Reactivar categoría"
        }
        message={
          categoriaAEliminar?.isActive ? (
            <span>
              ¿Deseas archivar la categoría{" "}
              <strong>{categoriaAEliminar?.name}</strong>? Podrás reactivarla en
              cualquier momento.
            </span>
          ) : (
            <span>
              ¿Deseas reactivar la categoría{" "}
              <strong>{categoriaAEliminar?.name}</strong>? Volverá a aparecer
              activa en la lista y estará disponible para su uso nuevamente.
            </span>
          )
        }
      />
    </div>
  );
};

export default InicioCategorias;
