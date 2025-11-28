import React, { useEffect, useState } from "react";
import RouteSection from "../../components/RouteSection.jsx";
import NameSection from "../../components/NameSection.jsx";
import InputSearch from "../../components/InputSearchTable.jsx";
import InputSelect from "../../components/InputSelectSearchTable.jsx";
import ModalCustomer from "../../components/customers/ModalCustomer.jsx";
import ConfirmModal from "../../components/ConfirmModal.jsx";
import {
  Users,
  ChevronDown,
  Wallet,
  ClipboardPen,
  Trash2,
  ArchiveRestore,
  Filter,
} from "lucide-react";
import { BrushCleaning } from "lucide-react";

const TableClientes = ({ clientes = [], onEdit, openConfirmModal }) => {
  const [filterTipo, setFilterTipo] = useState("");
  const [filterEstado, setFilterEstado] = useState("");
  const [searchText, setSearchText] = useState("");

  const columnas = [
    { label: "Nombre", key: "fullName" },
    { label: "Teléfono", key: "phone" },
    { label: "Email", key: "email" },
    { label: "Estado", key: "isActive" },
    { label: "Acciones", key: "acciones" },
  ];

  const clientesFiltrados = clientes.filter((cli) => {
    let matchSearch = true;

    if (searchText) {
      if (filterTipo) {
        const valor =
          filterTipo === "isActive"
            ? String(cli[filterTipo])
            : cli[filterTipo] ?? "";
        matchSearch = valor.toLowerCase().includes(searchText.toLowerCase());
      } else {
        matchSearch = cli.fullName
          ?.toLowerCase()
          .includes(searchText.toLowerCase());
      }
    }

    const matchEstado = filterEstado
      ? (filterEstado === "active" && cli.isActive) ||
        (filterEstado === "inactive" && !cli.isActive)
      : true;

    return matchSearch && matchEstado;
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

            {(searchText || filterTipo || filterEstado) && (
              <button
                onClick={() => {
                  setSearchText("");
                  setFilterTipo("");
                  setFilterEstado("");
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
                { value: "fullName", label: "Nombre" },
                { value: "phone", label: "Teléfono" },
                { value: "email", label: "Email" },
              ]}
              Icon={ChevronDown}
              className="border-r border-gray-200 dark:border-neutral-700 rounded-tl-lg rounded-bl-lg"
              value={filterTipo}
              onChange={(val) => setFilterTipo(val)}
            />
            <InputSelect
              placeholder="Estado"
              options={[
                { value: "active", label: "Activos" },
                { value: "inactive", label: "Inactivos" },
              ]}
              Icon={Filter}
              className="rounded-br-lg rounded-tr-lg"
              value={filterEstado}
              onChange={(val) => setFilterEstado(val)}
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
              {clientesFiltrados.length > 0 ? (
                clientesFiltrados.map((cli, index) => (
                  <tr
                    key={cli.id || index}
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
                              className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900 cursor-pointer"
                              onClick={() => onEdit(cli)}
                            >
                              <ClipboardPen
                                strokeWidth={1.5}
                                className="w-5 h-5"
                              />
                            </button>

                            {cli.isActive ? (
                              <button
                                className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900 cursor-pointer"
                                onClick={() =>
                                  openConfirmModal("deactivate", cli.id)
                                }
                              >
                                <Trash2 strokeWidth={1.5} className="w-5 h-5" />
                              </button>
                            ) : (
                              <button
                                className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900 cursor-pointer"
                                onClick={() =>
                                  openConfirmModal("reactivate", cli.id)
                                }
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
                              cli.isActive
                                ? "text-green-800 bg-green-100 dark:text-emerald-100 dark:bg-emerald-800"
                                : "bg-red-100 text-red-900 dark:text-red-100 dark:bg-red-900"
                            }`}
                          >
                            {cli.isActive ? "Disponible" : "Inactivo"}
                          </span>
                        ) : (
                          cli[col.key] ?? "-"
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
                    No se encontraron clientes con los filtros seleccionados.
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

const InicioClientes = () => {
  const [clientes, setClientes] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [clienteEdit, setClienteEdit] = useState(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmData, setConfirmData] = useState({
    action: null,
    id: null,
    title: "",
    message: "",
  });

  const openConfirmModal = (action, id) => {
    if (action === "deactivate") {
      setConfirmData({
        action,
        id,
        title: "Desactivar cliente",
        message:
          "Este cliente se desactivará y dejará de aparecer en la lista activa. Podrás reactivarlo en cualquier momento.",
      });
    } else if (action === "reactivate") {
      setConfirmData({
        action,
        id,
        title: "Confirmar reactivación",
        message:
          "Este cliente volverá a aparecer en la lista activa y estará disponible nuevamente.",
      });
    }
    setConfirmOpen(true);
  };

  const handleConfirmAction = async () => {
    const { action, id } = confirmData;

    if (action === "deactivate") {
      await handleDeactivate(id);
    } else if (action === "reactivate") {
      await handleReactivate(id);
    }
  };

  const handleReactivate = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:3000/customers/${id}/reactivate`,
        {
          method: "PATCH",
        }
      );

      if (!res.ok) throw new Error("Error al reactivar");

      fetchClientes();
    } catch (error) {
      console.error("Error reactivando cliente:", error);
    }
  };

  const handleDeactivate = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/customers/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Error al desactivar cliente");
      }

      fetchClientes();
    } catch (error) {
      console.error("Error desactivando cliente:", error);
    }
  };

  const fetchClientes = async () => {
    try {
      const res = await fetch("http://localhost:3000/customers");
      const data = await res.json();
      setClientes(data);
    } catch (error) {
      console.error("Error al obtener clientes:", error);
    }
  };

  useEffect(() => {
    fetchClientes();
  }, []);

  const handleEdit = (cliente) => {
    setClienteEdit(cliente);
    setModalOpen(true);
  };

  const handleNew = () => {
    setClienteEdit(null);
    setModalOpen(true);
  };

  const handleSave = async (formData) => {
    try {
      if (clienteEdit) {
        await fetch(`http://localhost:3000/customers/${clienteEdit.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      } else {
        await fetch("http://localhost:3000/customers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      }

      setModalOpen(false);
      fetchClientes();
    } catch (error) {
      console.error("Error al guardar cliente:", error);
    }
  };

  return (
    <div className="w-full">
      <RouteSection sections={["Menu principal", "Clientes"]} />

      <NameSection
        Icon={Wallet}
        title="Clientes"
        description="Gestiona todos los clientes registrados en el sistema."
        buttonLabel="Registrar nuevo cliente"
        buttonIcon={Users}
        onButtonClick={handleNew}
      />

      <TableClientes
        clientes={clientes}
        onEdit={handleEdit}
        openConfirmModal={openConfirmModal}
      />

      <ModalCustomer
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        customer={clienteEdit}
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

export default InicioClientes;
