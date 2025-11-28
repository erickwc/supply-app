import React, { useEffect, useState } from "react";
import RouteSection from "../../components/RouteSection.jsx";
import NameSection from "../../components/NameSection.jsx";
import InputSearch from "../../components/InputSearchTable.jsx";
import InputSelect from "../../components/InputSelectSearchTable.jsx";
import {
  Handshake,
  ChevronDown,
  BrushCleaning,
  ClipboardPen,
  ArchiveRestore,
  Trash2,
} from "lucide-react";
import ModalSuppliers from "../../components/suppliers/ModalSuppliers.jsx";
import ConfirmModal from "../../components/ConfirmModal.jsx";

const TableProveedores = ({ proveedores = [], onEdit, openConfirmModal }) => {
  const [filterTipo, setFilterTipo] = useState("");
  const [searchText, setSearchText] = useState("");
  const [filterActivo, setFilterActivo] = useState("");

  const columnas = [
    { label: "Empresa", key: "companyName" },
    { label: "Email", key: "email" },
    { label: "Teléfono", key: "phone" },
    { label: "Estado", key: "isActive" },
    { label: "Acciones", key: "acciones" },
  ];

  const proveedoresFiltrados = proveedores.filter((prov) => {
    let matchSearch = true;
    let matchActivo = true;

    if (searchText) {
      const valor = filterTipo
        ? prov[filterTipo] ?? ""
        : prov.companyName ?? "";
      matchSearch = valor.toLowerCase().includes(searchText.toLowerCase());
    }

    if (filterActivo !== "") {
      matchActivo = String(prov.isActive) === filterActivo;
    }

    return matchSearch && matchActivo;
  });

  return (
    <div className="p-6 dark:bg-neutral-900 grid w-full">
      <div className="border border-gray-200 rounded-lg overflow-hidden dark:border-neutral-700">
        {/* FILTROS */}
        <div className="p-4 flex w-full justify-between gap-2 items-center">
          <div className="relative w-full">
            <InputSearch
              placeholder="Buscar proveedor..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            {(searchText || filterTipo || filterActivo) && (
              <button
                onClick={() => {
                  setSearchText("");
                  setFilterTipo("");
                  setFilterActivo("");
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

          <div className="border-gray-200 w-auto dark:border-neutral-700 border rounded-lg flex gap-2">
            <InputSelect
              placeholder="Tipo de búsqueda"
              options={[
                { value: "companyName", label: "Empresa" },
                { value: "contactName", label: "Contacto" },
                { value: "phone", label: "Teléfono" },
                { value: "email", label: "Email" },
              ]}
              Icon={ChevronDown}
              value={filterTipo}
              onChange={(val) => setFilterTipo(val)}
              className="border-r border-gray-200 dark:border-neutral-700 rounded-l-lg"
            />
            <InputSelect
              placeholder="Seleccionar estado"
              options={[
                { value: "", label: "Todos" },
                { value: "true", label: "Activos" },
                { value: "false", label: "Inactivos" },
              ]}
              Icon={ChevronDown}
              value={filterActivo}
              onChange={(val) => setFilterActivo(val)}
              className="rounded-r-lg"
            />
          </div>
        </div>

        {/* TABLA CON SCROLL Y HEADER STICKY */}
        <div className="scroll-container overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-gray-50 dark:bg-neutral-800 sticky top-0 z-10 block">
              <tr className="table w-full table-fixed">
                {columnas.map((col) => (
                  <th
                    key={col.key}
                    className="px-4 py-4 text-left text-xs border-y border-gray-200 dark:border-neutral-700 text-gray-600 dark:text-neutral-400 uppercase tracking-wide font-medium"
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="scroll-container block max-h-[calc(100vh-330px)] overflow-y-scroll">
              {proveedoresFiltrados.length > 0 ? (
                proveedoresFiltrados.map((prov, index) => (
                  <tr
                    key={prov.id || index}
                    className="table w-full table-fixed"
                  >
                    {columnas.map((col) => (
                      <td
                        key={col.key}
                        className="px-4 py-3 text-sm text-gray-700 border-b border-gray-200 dark:border-neutral-700 dark:text-neutral-200"
                      >
                        {col.key === "acciones" ? (
                          <div className="flex gap-2">
                            <button
                              className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900  cursor-pointer"
                              onClick={() => onEdit(prov.id)}
                            >
                              <ClipboardPen
                                strokeWidth={1.5}
                                className="w-5 h-5 "
                              />
                            </button>

                            {prov.isActive ? (
                              <button
                                className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900  cursor-pointer"
                                onClick={() =>
                                  openConfirmModal("delete", prov.id)
                                }
                              >
                                <Trash2
                                  strokeWidth={1.5}
                                  className="w-5 h-5 "
                                />
                              </button>
                            ) : (
                              <button
                                className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900  cursor-pointer"
                                onClick={() =>
                                  openConfirmModal("reactivate", prov.id)
                                }
                              >
                                <ArchiveRestore
                                  strokeWidth={1.5}
                                  className="w-5 h-5 "
                                />
                              </button>
                            )}
                          </div>
                        ) : col.key === "isActive" ? (
                          <span
                            className={`px-2 py-1 inline-flex items-center gap-2 text-xs uppercase font-medium rounded-md ${
                              prov.isActive
                                ? "text-emerald-700 bg-emerald-100 dark:text-emerald-100 dark:bg-emerald-800"
                                : "bg-red-100 text-red-900 dark:text-red-100 dark:bg-red-900"
                            }`}
                          >
                            {prov.isActive ? "Disponible" : "Cancelado"}
                          </span>
                        ) : col.key === "email" ? (
                          <span className="text-emerald-700 bg-emerald-100 dark:text-emerald-100 dark:bg-emerald-800 text-xs uppercase tracking-normal font-medium inline-flex items-center gap-2 px-2 py-1 rounded-md">
                            {prov.email}
                          </span>
                        ) : (
                          prov[col.key] ?? "-"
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
                    No se encontraron proveedores con los filtros aplicados.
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

const InicioProveedores = () => {
  const [proveedores, setProveedores] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmData, setConfirmData] = useState({
    action: null,
    id: null,
    title: "",
    message: "",
  });

  const fetchProveedores = async () => {
    try {
      const res = await fetch("http://localhost:3000/suppliers");
      const data = await res.json();
      setProveedores(data);
    } catch (error) {
      console.error("Error al obtener proveedores:", error);
    }
  };

  useEffect(() => {
    fetchProveedores();
  }, []);

  const handleEdit = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/suppliers/${id}`);
      const data = await res.json();
      setEditingSupplier(data);
      setIsModalOpen(true);
    } catch (error) {
      console.error("Error al obtener proveedor:", error);
    }
  };

  const openConfirmModal = (action, id) => {
    if (action === "delete") {
      setConfirmData({
        action,
        id,
        title: "Archivar proveedor",
        message:
          "Este proveedor se archivará y dejará de aparecer en la lista activa. Podrás reactivarlo en cualquier momento.",
      });
    } else if (action === "reactivate") {
      setConfirmData({
        action,
        id,
        title: "Confirmar reactivación",
        message:
          "Este proveedor volverá a aparecer en la lista activa y estará disponible para su uso nuevamente.",
      });
    }
    setConfirmOpen(true);
  };

  const handleConfirmAction = async () => {
    const { action, id } = confirmData;

    if (action === "delete") await handleDelete(id);
    else if (action === "reactivate") await handleReactivate(id);
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/suppliers/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Error al archivar proveedor");
      fetchProveedores();
    } catch (error) {
      console.error(error);
    }
  };

  const handleReactivate = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:3000/suppliers/${id}/reactivate`,
        { method: "PATCH" }
      );
      if (!res.ok) throw new Error("Error al reactivar proveedor");
      fetchProveedores();
    } catch (error) {
      console.error(error);
    }
  };

  const handleSave = async (formData, id) => {
    try {
      if (id) {
        await fetch(`http://localhost:3000/suppliers/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      } else {
        await fetch("http://localhost:3000/suppliers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      }
      setIsModalOpen(false);
      setEditingSupplier(null);
      fetchProveedores();
    } catch (error) {
      console.error("Error al guardar proveedor:", error);
    }
  };

  return (
    <div className="w-full">
      <RouteSection sections={["Menu principal", "Proveedores"]} />
      <NameSection
        Icon={Handshake}
        title="Proveedores"
        description="Gestiona todos tus proveedores disponibles en el sistema."
        buttonLabel="Registrar nuevo proveedor"
        buttonIcon={Handshake}
        onButtonClick={() => {
          setEditingSupplier(null);
          setIsModalOpen(true);
        }}
      />

      <TableProveedores
        proveedores={proveedores}
        onEdit={handleEdit}
        openConfirmModal={openConfirmModal}
      />

      <ModalSuppliers
        show={isModalOpen}
        supplier={editingSupplier}
        onClose={() => {
          setIsModalOpen(false);
          setEditingSupplier(null);
        }}
        onSave={handleSave}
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

export default InicioProveedores;
