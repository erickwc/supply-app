import React, { useEffect, useState } from "react";
import RouteSection from "../../components/RouteSection.jsx";
import NameSection from "../../components/NameSection.jsx";
import InputSearch from "../../components/InputSearchTable.jsx";
import InputSelect from "../../components/InputSelectSearchTable.jsx";
import ModalUser from "../../components/users/ModalUser.jsx";
import ConfirmModal from "../../components/ConfirmModal.jsx";

import {
  Users,
  ChevronDown,
  CircleArrowOutUpRight,
  User2,
  ClipboardPen,
  Trash2,
  ArchiveRestore,
  Filter,
} from "lucide-react";
import { BrushCleaning } from "lucide-react";

const TableUsuarios = ({ usuarios = [], onEdit, openConfirmModal }) => {
  const [filterTipo, setFilterTipo] = useState("");
  const [filterEstado, setFilterEstado] = useState("");
  const [filterRol, setFilterRol] = useState("");
  const [searchText, setSearchText] = useState("");

  const columnas = [
    { label: "Usuario", key: "name" },
    { label: "Email", key: "email" },
    { label: "Nivel", key: "role" },
    { label: "Estado", key: "isActive" },
    { label: "Acciones", key: "acciones" },
  ];

  const usuariosFiltrados = usuarios.filter((user) => {
    let matchSearch = true;

    if (searchText) {
      if (filterTipo) {
        const valor =
          filterTipo === "isActive"
            ? String(user[filterTipo])
            : user[filterTipo] ?? "";
        matchSearch = valor.toLowerCase().includes(searchText.toLowerCase());
      } else {
        matchSearch = user.name
          ?.toLowerCase()
          .includes(searchText.toLowerCase());
      }
    }

    const matchEstado = filterEstado
      ? (filterEstado === "active" && user.isActive) ||
        (filterEstado === "inactive" && !user.isActive)
      : true;

    const matchRol = filterRol
      ? user.role?.toLowerCase() === filterRol.toLowerCase()
      : true;

    return matchSearch && matchEstado && matchRol;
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

            {(searchText || filterTipo || filterEstado || filterRol) && (
              <button
                onClick={() => {
                  setSearchText("");
                  setFilterTipo("");
                  setFilterEstado("");
                  setFilterRol("");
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
                { value: "name", label: "Usuario" },
                { value: "email", label: "Email" },
                { value: "role", label: "Rol" },
                { value: "isActive", label: "Estado" },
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
              className="border-r border-gray-200 dark:border-neutral-700"
              value={filterEstado}
              onChange={(val) => setFilterEstado(val)}
            />
            <InputSelect
              placeholder="Rol"
              options={[
                { value: "employee", label: "Empleado" },
                { value: "admin", label: "Administrador" },
              ]}
              Icon={CircleArrowOutUpRight}
              className="rounded-br-lg rounded-tr-lg"
              value={filterRol}
              onChange={(val) => setFilterRol(val)}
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
              {usuariosFiltrados.length > 0 ? (
                usuariosFiltrados.map((user, index) => (
                  <tr
                    key={user.id || index}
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
                              onClick={() => onEdit(user.id)}
                            >
                              <ClipboardPen
                                strokeWidth={1.5}
                                className="w-5 h-5"
                              />
                            </button>

                            {user.isActive ? (
                              <button
                                className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900 cursor-pointer"
                                onClick={() =>
                                  openConfirmModal("deactivate", user.id)
                                }
                              >
                                <Trash2 strokeWidth={1.5} className="w-5 h-5" />
                              </button>
                            ) : (
                              <button
                                className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900 cursor-pointer"
                                onClick={() =>
                                  openConfirmModal("reactivate", user.id)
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
                              user.isActive
                                ? "text-green-800 bg-green-100 dark:text-emerald-100 dark:bg-emerald-800"
                                : "bg-red-100 text-red-900 dark:text-red-100 dark:bg-red-900"
                            }`}
                          >
                            {user.isActive ? "Activo" : "Inactivo"}
                          </span>
                        ) : col.key === "role" ? (
                          <span
                            className={`px-2 py-1 inline-flex items-center gap-2 text-xs tracking-normal uppercase font-medium rounded-md ${
                              user.role === "employee"
                                ? "bg-gray-100 text-gray-800 dark:bg-neutral-700 dark:text-neutral-200"
                                : "bg-amber-100 text-amber-800 dark:bg-blue-800 dark:text-blue-100"
                            }`}
                          >
                            {user.role === "employee"
                              ? "Empleado"
                              : "Administrador"}
                          </span>
                        ) : (
                          user[col.key] ?? "-"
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
                    No se encontraron usuarios con los filtros seleccionados.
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

const InicioUsuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [usuarioEdit, setUsuarioEdit] = useState(null);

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
        title: "Desactivar usuario",
        message:
          "Este usuario se desactivará y dejará de tener acceso al sistema. Podrás reactivarlo en cualquier momento.",
      });
    } else if (action === "reactivate") {
      setConfirmData({
        action,
        id,
        title: "Confirmar reactivación",
        message:
          "Este usuario volverá a tener acceso al sistema y estará activo nuevamente.",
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
      const res = await fetch(`http://localhost:3000/users/${id}/reactivate`, {
        method: "PATCH",
      });

      if (!res.ok) throw new Error("Error al reactivar");

      fetchUsuarios();
    } catch (error) {
      console.error("Error reactivando usuario:", error);
    }
  };

  const handleDeactivate = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/users/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Error al desactivar usuario");
      }

      fetchUsuarios();
    } catch (error) {
      console.error("Error desactivando usuario:", error);
    }
  };

  const fetchUsuarios = async () => {
    try {
      const res = await fetch("http://localhost:3000/users");
      const data = await res.json();
      setUsuarios(data);
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const handleEdit = (id) => {
    const user = usuarios.find((u) => u.id === id);
    setUsuarioEdit(user);
    setModalOpen(true);
  };

  const handleNew = () => {
    setUsuarioEdit(null);
    setModalOpen(true);
  };

  const handleSave = async (formData) => {
    try {
      if (usuarioEdit) {
        await fetch(`http://localhost:3000/users/${usuarioEdit.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      } else {
        await fetch("http://localhost:3000/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      }

      setModalOpen(false);
      fetchUsuarios();
    } catch (error) {
      console.error("Error al guardar usuario:", error);
    }
  };

  return (
    <div className="w-full">
      <RouteSection sections={["Menu principal", "Usuarios"]} />

      <NameSection
        Icon={User2}
        title="Usuarios"
        description="Gestiona todos los usuarios registrados en el sistema."
        buttonLabel="Registrar nuevo usuario"
        buttonIcon={Users}
        onButtonClick={handleNew}
      />

      <TableUsuarios
        usuarios={usuarios}
        onEdit={handleEdit}
        openConfirmModal={openConfirmModal}
      />

      <ModalUser
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        user={usuarioEdit}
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

export default InicioUsuarios;
