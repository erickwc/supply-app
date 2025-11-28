import React, { useEffect, useState } from "react";
import RouteSection from "../../components/RouteSection.jsx";
import NameSection from "../../components/NameSection.jsx";
import InputSearch from "../../components/InputSearchTable.jsx";
import InputSelect from "../../components/InputSelectSearchTable.jsx";
import {
  Archive,
  ArchiveRestore,
  ArchiveX,
  ClipboardPen,
  PackageOpen,
  Pencil,
  PencilLine,
  PencilRuler,
  Settings,
  SquarePen,
} from "lucide-react";
import { BrushCleaning } from "lucide-react";
import ModalProduct from "../../components/ModalProduct.jsx";
import ConfirmModal from "../../components/ConfirmModal.jsx";

import {
  ChevronDown,
  FolderOpen,
  Handshake,
  Package,
  PackagePlus,
  Trash2,
  RotateCcw,
} from "lucide-react";

// Componente de tabla
// Componente de tabla
const TableProductos = ({ productos = [], onEdit, openConfirmModal }) => {
  const [filterTipo, setFilterTipo] = useState("");
  const [filterCategoria, setFilterCategoria] = useState("");
  const [filterProveedor, setFilterProveedor] = useState("");
  const [searchText, setSearchText] = useState("");

  const [categorias, setCategorias] = useState([]);
  const [proveedores, setProveedores] = useState([]);

  const columnas = [
    { label: "Nombre del producto", key: "name" },
    { label: "Stock", key: "stock" },
    { label: "Precio de venta", key: "price" },
    { label: "Categoria", key: "category" },
    { label: "Proveedor", key: "supplier" },
    { label: "Estado", key: "isActive" },
    { label: "Acciones", key: "acciones" },
  ];

  // Cargar categorías
  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const res = await fetch("http://localhost:3000/categories");
        const data = await res.json();
        setCategorias(
          data.map((cat) => ({ value: cat.name, label: cat.name }))
        );
      } catch (error) {
        console.error("Error al obtener categorías:", error);
      }
    };
    fetchCategorias();
  }, []);

  // Cargar proveedores
  useEffect(() => {
    const fetchProveedores = async () => {
      try {
        const res = await fetch("http://localhost:3000/suppliers");
        const data = await res.json();
        setProveedores(
          data.map((prov) => ({
            value: prov.companyName,
            label: prov.companyName,
          }))
        );
      } catch (error) {
        console.error("Error al obtener proveedores:", error);
      }
    };
    fetchProveedores();
  }, []);

  const productosFiltrados = productos.filter((prod) => {
    let matchSearch = true;
    if (searchText) {
      if (filterTipo) {
        const valor =
          filterTipo === "name"
            ? prod.name
            : filterTipo === "stock" || filterTipo === "price"
            ? prod[filterTipo]
            : "";
        matchSearch = valor
          ?.toString()
          .toLowerCase()
          .includes(searchText.toLowerCase());
      } else {
        matchSearch = prod.name
          ?.toLowerCase()
          .includes(searchText.toLowerCase());
      }
    }

    const matchCategoria = filterCategoria
      ? prod.category?.name?.toLowerCase() === filterCategoria.toLowerCase()
      : true;

    const matchProveedor = filterProveedor
      ? prod.supplier?.companyName?.toLowerCase() ===
        filterProveedor.toLowerCase()
      : true;

    return matchSearch && matchCategoria && matchProveedor;
  });

  return (
    <div className="p-6 dark:bg-neutral-900 grid">
      <div className="border border-gray-200 rounded-lg overflow-hidden dark:border-neutral-700">
        {/* Filtros */}
        <div className="p-4 flex w-full justify-between gap-2 items-center">
          <div className="relative w-full">
            <InputSearch
              placeholder="Buscador..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            {(searchText ||
              filterTipo ||
              filterCategoria ||
              filterProveedor) && (
              <button
                onClick={() => {
                  setSearchText("");
                  setFilterTipo("");
                  setFilterCategoria("");
                  setFilterProveedor("");
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-700 transition-colors"
                title="Limpiar filtros"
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

          <div className="border-gray-200 dark:border-neutral-700 border rounded-lg flex">
            <InputSelect
              placeholder="Tipo de búsqueda"
              options={[
                { value: "name", label: "Nombre" },
                { value: "stock", label: "Stock" },
                { value: "price", label: "Precio de venta" },
              ]}
              Icon={ChevronDown}
              className="border-r border-gray-200 dark:border-neutral-700 rounded-tl-lg rounded-bl-lg"
              value={filterTipo}
              onChange={(val) => setFilterTipo(val)}
            />
            <InputSelect
              placeholder="Selecciona un proveedor"
              options={proveedores}
              Icon={Handshake}
              className="border-r border-gray-200 dark:border-neutral-700"
              value={filterProveedor}
              onChange={(val) => setFilterProveedor(val)}
            />
            <InputSelect
              placeholder="Selecciona una categoría"
              options={categorias}
              Icon={FolderOpen}
              className="rounded-br-lg rounded-tr-lg"
              value={filterCategoria}
              onChange={(val) => setFilterCategoria(val)}
            />
          </div>
        </div>

        {/* Tabla con header sticky y scroll solo en tbody */}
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

            {/* SOLO BODY TIENE SCROLL */}
            <tbody className="scroll-container block max-h-[calc(100vh-330px)] overflow-y-scroll">
              {productosFiltrados.length > 0 ? (
                productosFiltrados.map((prod, index) => (
                  <tr
                    key={prod.id || index}
                    className="table w-full table-fixed "
                  >
                    {columnas.map((col) => (
                      <td
                        key={col.key}
                        className="px-4 py-3 text-sm text-gray-700 border-b border-gray-200 dark:border-neutral-700 dark:text-neutral-200"
                      >
                        {col.key === "price" ? (
                          `$${prod[col.key] ?? "-"}`
                        ) : col.key === "acciones" ? (
                          <div className="flex gap-2">
                            <button
                              className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900  cursor-pointer"
                              onClick={() => onEdit(prod.id)}
                            >
                              <ClipboardPen
                                strokeWidth={1.5}
                                className="w-5 h-5"
                              />
                            </button>

                            {prod.isActive ? (
                              <button
                                className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900  cursor-pointer"
                                onClick={() =>
                                  openConfirmModal("delete", prod.id)
                                }
                              >
                                <Trash2 strokeWidth={1.5} className="w-5 h-5" />
                              </button>
                            ) : (
                              <button
                                className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900  cursor-pointer"
                                onClick={() =>
                                  openConfirmModal("reactivate", prod.id)
                                }
                              >
                                <ArchiveRestore
                                  strokeWidth={1.5}
                                  className="w-5 h-5"
                                />
                              </button>
                            )}
                          </div>
                        ) : col.key === "category" ? (
                          <span>{prod.category?.name || "-"}</span>
                        ) : col.key === "supplier" ? (
                          <span>{prod.supplier?.companyName || "-"}</span>
                        ) : col.key === "isActive" ? (
                          <span
                            className={`px-2 py-1 inline-flex items-center gap-2 text-xs tracking-normal uppercase font-medium rounded-md ${
                              prod.isActive
                                ? "text-green-800 bg-green-100 dark:text-emerald-100 dark:bg-emerald-800"
                                : "bg-red-100 text-red-900 dark:text-red-100 dark:bg-red-900"
                            }`}
                          >
                            {prod.isActive ? "Disponible" : "Cancelado"}
                          </span>
                        ) : (
                          prod[col.key] ?? "-"
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr className="table w-full">
                  <td
                    colSpan={columnas.length}
                    className="px-4 py-8 text-center text-sm text-gray-500"
                  >
                    No se encontraron productos con los filtros seleccionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const InicioProductos = () => {
  const [productos, setProductos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmData, setConfirmData] = useState({
    action: null,
    id: null,
    title: "",
    message: "",
  });

  const openConfirmModal = (action, id) => {
    if (action === "delete") {
      setConfirmData({
        action,
        id,
        title: "Archivar producto",
        message:
          "Este producto se archivará y dejará de aparecer en la lista activa. Podrás reactivarlo en cualquier momento.",
      });
    } else if (action === "reactivate") {
      setConfirmData({
        action,
        id,
        title: "Confirmar reactivación",
        message:
          "Este producto volverá a aparecer en la lista activa y estará disponible para su uso nuevamente.",
      });
    }
    setConfirmOpen(true);
  };

  const handleConfirmAction = async () => {
    const { action, id } = confirmData;

    if (action === "delete") {
      await handleDelete(id);
    } else if (action === "reactivate") {
      await handleReactivate(id);
    }
  };

  const handleReactivate = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:3000/products/${id}/reactivate`,
        {
          method: "PATCH",
        }
      );

      if (!res.ok) throw new Error("Error al reactivar");

      fetchProductos();
    } catch (error) {
      console.error("Error reactivando producto:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/products/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Error al eliminar producto");
      }

      fetchProductos();
    } catch (error) {
      console.error("Error eliminando producto:", error);
    }
  };

  const fetchProductos = async () => {
    try {
      const res = await fetch("http://localhost:3000/products");
      const data = await res.json();
      setProductos(data);
    } catch (error) {
      console.error("Error al obtener productos:", error);
    }
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  const handleEdit = (id) => {
    setEditingProductId(id);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProductId(null);
    fetchProductos();
  };

  return (
    <div className="w-full">
      <RouteSection sections={["Menu principal", "Productos"]} />
      <NameSection
        Icon={Package}
        title="Productos"
        description="Gestiona todos tus productos disponibles en el sistema."
        buttonLabel="Registrar nuevo producto"
        buttonIcon={PackagePlus}
        onButtonClick={() => {
          setEditingProductId(null);
          setIsModalOpen(true);
        }}
      />

      <TableProductos
        productos={productos}
        onEdit={handleEdit}
        openConfirmModal={openConfirmModal}
      />

      <ModalProduct
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        productId={editingProductId}
      />

      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmAction}
        title={confirmData.title}
        message={confirmData.message}
      />
    </div>
  );
};

export default InicioProductos;
