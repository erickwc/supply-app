import React, { useEffect, useState } from "react";
import RouteSection from "../../components/RouteSection.jsx";
import NameSection from "../../components/NameSection.jsx";
import InputSearch from "../../components/InputSearchTable.jsx";
import InputSelect from "../../components/InputSelectSearchTable.jsx";
import ModalDetalleVenta from "../../components/ModalDetalleVenta.jsx";
import ConfirmModal from "../../components/ConfirmModal.jsx";
import SearchSelect from "../../components/SearchSelect.jsx";

import {
  ShoppingCart,
  ChevronDown,
  BrushCleaning,
  Eye,
  Trash2,
  Calendar,
  DollarSign,
  User,
  Users,
  ArchiveRestore,
  X,
} from "lucide-react";

// ------------------------------
// Componente TableVentas
// ------------------------------
const TableVentas = ({ ventas = [], onEdit, openConfirmModal }) => {
  const [searchText, setSearchText] = useState("");
  const [filterTipo, setFilterTipo] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [minTotal, setMinTotal] = useState("");
  const [maxTotal, setMaxTotal] = useState("");

  const columnas = [
    { label: "ID", key: "id" },
    { label: "Cliente", key: "customerName" },
    { label: "Vendedor", key: "userName" },
    { label: "Fecha", key: "date" },
    { label: "Total", key: "total" },
    { label: "Estado", key: "estado" },
    { label: "Acciones", key: "acciones" },
  ];

  const ventasFiltradas = ventas.filter((venta) => {
    const texto = searchText.toLowerCase();
    const cliente = venta.customer?.fullName?.toLowerCase() ?? "";
    const vendedor = venta.user?.name?.toLowerCase() ?? "";
    const idStr = String(venta.id).toLowerCase();

    let textoCoincide = true;
    if (searchText) {
      if (filterTipo) {
        let valor = "";
        if (filterTipo === "customerName")
          valor = venta.customer?.fullName ?? "";
        else if (filterTipo === "userName") valor = venta.user?.name ?? "";
        else if (filterTipo === "id") valor = String(venta.id);
        else valor = venta[filterTipo] ?? "";
        textoCoincide = String(valor).toLowerCase().includes(texto);
      } else {
        textoCoincide =
          idStr.includes(texto) ||
          cliente.includes(texto) ||
          vendedor.includes(texto);
      }
    }

    const ventaDate = new Date(venta.date);
    const fechaCoincide =
      (!startDate || ventaDate >= new Date(startDate)) &&
      (!endDate || ventaDate <= new Date(endDate));

    const totalNum = Number(venta.total ?? 0);
    const totalCoincide =
      (!minTotal || totalNum >= Number(minTotal)) &&
      (!maxTotal || totalNum <= Number(maxTotal));

    return textoCoincide && fechaCoincide && totalCoincide;
  });

  const limpiarFiltros = () => {
    setSearchText("");
    setFilterTipo("");
    setStartDate("");
    setEndDate("");
    setMinTotal("");
    setMaxTotal("");
  };

  return (
    <div className="p-6 dark:bg-neutral-900 grid">
      <div className="border border-gray-200 rounded-lg overflow-hidden dark:border-neutral-700">
        {/* Filtros superiores */}
        <div className="p-4 flex w-full justify-between gap-2 items-center border-b border-gray-200 dark:border-neutral-700">
          <div className="relative w-full">
            <InputSearch
              placeholder="Buscar por ID, cliente o vendedor..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            {(searchText ||
              filterTipo ||
              startDate ||
              endDate ||
              minTotal ||
              maxTotal) && (
              <button
                onClick={limpiarFiltros}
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

          <div className="border-gray-200 dark:border-neutral-700 border rounded-lg">
            <InputSelect
              placeholder="Tipo de búsqueda"
              options={[
                { value: "id", label: "ID" },
                { value: "customerName", label: "Cliente" },
                { value: "userName", label: "Vendedor" },
              ]}
              Icon={ChevronDown}
              className="rounded-lg"
              value={filterTipo}
              onChange={(val) => setFilterTipo(val)}
            />
          </div>
        </div>

        {/* Filtros avanzados */}
        <div className=" flex w-full  items-center bg-white dark:bg-neutral-900 border-gray-200 dark:border-neutral-700">
          <div className="grid items-center p-4 gap-4 w-full">
            <div className="flex gap-4 items-center">
              <Calendar
                strokeWidth={1.5}
                className="w-5 h-5 text-gray-500 dark:text-neutral-400"
              />
              <div className="grid gap-1">
                <h3 className="text-sm font-medium dark:text-neutral-200">
                  Rangos de fecha
                </h3>
                <p className="text-gray-500 dark:text-neutral-400 text-sm">
                  Puedes buscar por totales de compra.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <input
                type="date"
                className="border border-gray-200 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                placeholder="Fecha inicio"
              />
              <input
                type="date"
                className="border border-gray-200 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                placeholder="Fecha fin"
              />
            </div>
          </div>

          {/* Filtros de total */}
          <div className="border-l w-full border-gray-200 dark:border-neutral-700  p-4 items-center gap-4 grid">
            <div className="flex gap-4 items-center">
              <DollarSign
                strokeWidth={1.5}
                className="w-5 h-5 text-gray-500 dark:text-neutral-400"
              />
              <div className="grid gap-1">
                <h3 className="text-sm font-medium dark:text-neutral-200">
                  Totales de compra
                </h3>
                <p className="text-gray-500 dark:text-neutral-400 text-sm">
                  Puedes buscar por totales de compra.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <input
                type="number"
                className="border border-gray-200 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
                value={minTotal}
                onChange={(e) => setMinTotal(e.target.value)}
                placeholder="Total mínimo $"
              />
              <input
                type="number"
                className="border border-gray-200 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
                value={maxTotal}
                onChange={(e) => setMaxTotal(e.target.value)}
                placeholder="Total máximo $"
              />
            </div>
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
            <tbody className="scroll-container block max-h-[calc(100vh-450px)] overflow-y-scroll">
              {ventasFiltradas.length > 0 ? (
                ventasFiltradas.map((venta, index) => (
                  <tr
                    key={venta.id || index}
                    className="table w-full table-fixed"
                  >
                    {columnas.map((col) => (
                      <td
                        key={col.key}
                        className="px-4 py-3 text-sm text-gray-700 border-b border-gray-200 dark:border-neutral-700 dark:text-neutral-200"
                      >
                        {col.key === "acciones" ? (
                          <div className="flex gap-2">
                            {/* Botón Ver detalles */}
                            <button
                              className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900 cursor-pointer"
                              onClick={() => onEdit(venta.id)}
                              title="Ver detalles"
                            >
                              <Eye strokeWidth={1.5} className="w-5 h-5" />
                            </button>

                            {/* Botón Desactivar/Reactivar - Condicional */}
                            {venta.isActive ? (
                              <button
                                className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900 cursor-pointer"
                                onClick={() =>
                                  openConfirmModal("deactivate", venta.id)
                                }
                                title="Desactivar venta"
                              >
                                <Trash2 strokeWidth={1.5} className="w-5 h-5" />
                              </button>
                            ) : (
                              <button
                                className="dark:text-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 flex items-center gap-2 px-2 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-900 cursor-pointer"
                                onClick={() =>
                                  openConfirmModal("activate", venta.id)
                                }
                                title="Reactivar venta"
                              >
                                <ArchiveRestore
                                  strokeWidth={1.5}
                                  className="w-5 h-5"
                                />
                              </button>
                            )}
                          </div>
                        ) : col.key === "total" ? (
                          <span className="px-2 py-1 inline-flex items-center gap-2 text-xs tracking-normal uppercase font-medium rounded-md bg-green-100 text-green-800 dark:text-emerald-100 dark:bg-emerald-800">
                            ${Number(venta.total ?? 0).toFixed(2)}
                          </span>
                        ) : col.key === "customerName" ? (
                          venta.customer?.fullName ?? "-"
                        ) : col.key === "userName" ? (
                          venta.user?.name ?? "-"
                        ) : col.key === "date" ? (
                          new Date(venta.date).toLocaleDateString("es-ES", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })
                        ) : col.key === "id" ? (
                          <span className="px-2 py-1  inline-flex items-center gap-2 text-xs tracking-normal uppercase font-medium rounded-md  text-gray-800 dark:text-neutral-300 dark:bg-neutral-900  dark:border-neutral-800 border-gray-200 border">
                            #{venta.id}
                          </span>
                        ) : col.key === "estado" ? (
                          <span
                            className={`px-2 py-1 uppercase inline-flex items-center gap-2 text-xs font-medium rounded-md ${
                              venta.isActive === true || venta.isActive === 1
                                ? "bg-green-100 text-green-800 dark:bg-emerald-800 dark:text-emerald-100"
                                : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"
                            }`}
                          >
                            {venta.isActive === true || venta.isActive === 1
                              ? "REALIZADA"
                              : "CANCELADA"}
                          </span>
                        ) : (
                          venta[col.key] ?? "-"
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
                    No se encontraron ventas con los filtros seleccionados.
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

// ------------------------------
// ModalNuevaVenta
// ------------------------------
const ModalNuevaVenta = ({
  show,
  onClose,
  currentUser,
  customers,
  onVentaCreada,
}) => {
  const [productos, setProductos] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [detalle, setDetalle] = useState([]);
  const [total, setTotal] = useState(0);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [searchProducto, setSearchProducto] = useState("");

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const res = await fetch("http://localhost:3000/products");
        const data = await res.json();
        setProductos(data);
      } catch (error) {
        console.error("Error al obtener productos:", error);
      }
    };
    fetchProductos();
  }, []);

  const agregarProducto = () => {
    if (!selectedProduct || quantity <= 0) return;
    const subtotal = selectedProduct.price * quantity;

    setDetalle((prev) => {
      const existente = prev.find((d) => d.productId === selectedProduct.id);
      let nuevoDetalle;
      if (existente) {
        nuevoDetalle = prev.map((d) =>
          d.productId === selectedProduct.id
            ? {
                ...d,
                quantity: d.quantity + quantity,
                subtotal: (d.quantity + quantity) * selectedProduct.price,
              }
            : d
        );
      } else {
        nuevoDetalle = [
          ...prev,
          {
            productId: selectedProduct.id,
            name: selectedProduct.name,
            quantity,
            price: selectedProduct.price,
            subtotal,
          },
        ];
      }
      setTotal(nuevoDetalle.reduce((acc, item) => acc + item.subtotal, 0));
      return nuevoDetalle;
    });

    setSelectedProduct(null);
    setQuantity(1);
  };

  const eliminarProducto = (index) => {
    const nuevoDetalle = detalle.filter((_, i) => i !== index);
    setDetalle(nuevoDetalle);
    setTotal(nuevoDetalle.reduce((acc, item) => acc + item.subtotal, 0));
  };

  const guardarVenta = async () => {
    if (!selectedCustomer) return alert("Seleccione un cliente");
    if (detalle.length === 0) return alert("Agregue al menos un producto");

    try {
      const purchaseRes = await fetch("http://localhost:3000/purchases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: selectedCustomer.id,
          userId: currentUser.id,
          total,
          details: detalle.map((d) => ({
            productId: d.productId,
            quantity: d.quantity,
            subtotal: d.subtotal,
          })),
        }),
      });

      if (!purchaseRes.ok) throw new Error("Error creando la venta");
      await purchaseRes.json();

      onVentaCreada();
      onClose();
      setDetalle([]);
      setTotal(0);
      setSelectedCustomer(null);
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al guardar la venta");
    }
  };

  if (!show) return null;

  const productosFiltrados = productos.filter((p) =>
    p.name.toLowerCase().includes(searchProducto.toLowerCase())
  );

  return (
    <div className="fixed bg-black/50 inset-0 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-neutral-900 border dark:border-neutral-800 rounded-lg w-[680px] max-w-4xl p-4 relative flex flex-col h-[680px]">
        <div className="flex justify-between items-start">
          <div className="grid gap-1 mb-6">
            <h2 className="font-medium dark:text-neutral-100">Nueva venta</h2>
            <p className="text-sm text-neutral-400">
              Registra una nueva venta en el sistema
            </p>
          </div>

          <button onClick={onClose}>
            <X
              strokeWidth={1.5}
              className="w-5 h-5 text-gray-700 dark:text-neutral-200 cursor-pointer"
            />
          </button>
        </div>

        {/* Contenido scrollable */}
        <div className="flex-1 overflow-y-auto scroll-container">
          {/* Cliente con SearchSelect */}
          <div className="mb-4">
            <label className="block font-base mb-2 text-sm dark:text-neutral-200">
              Seleccionar cliente
            </label>
            <SearchSelect
              options={customers}
              value={selectedCustomer}
              onChange={setSelectedCustomer}
              placeholder="Escribe para buscar un cliente..."
              maxResults={4}
              getOptionLabel={(customer) => customer.fullName}
              getOptionKey={(customer) => customer.id}
              renderOption={(customer) => (
                <div className="grid gap-1">
                  <p className="font-medium text-sm dark:text-neutral-200">
                    {customer.fullName}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-neutral-400">
                    {customer.email}
                  </p>
                </div>
              )}
              renderSelected={(customer) => (
                <span className="text-sm">{customer.fullName}</span>
              )}
            />
          </div>

          {/* Productos con SearchSelect */}
          <div className="mb-4">
            <label className="block font-base mb-2 text-sm dark:text-neutral-200">
              Agregar producto
            </label>
            <div className="flex gap-2 flex-wrap">
              <div className="flex-1 min-w-[300px]">
                <SearchSelect
                  options={productos}
                  value={selectedProduct}
                  onChange={setSelectedProduct}
                  placeholder="Escribe para buscar un producto..."
                  maxResults={4}
                  getOptionLabel={(product) => product.name}
                  getOptionKey={(product) => product.id}
                  renderOption={(product) => (
                    <div className="grid gap-1">
                      <p className="font-medium text-sm dark:text-neutral-200">
                        {product.name}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-neutral-400 font-medium">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                  )}
                  renderSelected={(product) => (
                    <div className="grid gap-0.5">
                      <p className="text-sm font-medium">{product.name}</p>
                    </div>
                  )}
                />
              </div>
              <input
                type="number"
                min={1}
                className="border border-gray-200 text-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 rounded-lg px-3 py-2 w-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                placeholder="Cant."
              />
              <button
                onClick={agregarProducto}
                className="bg-emerald-700 text-sm text-white px-4 py-2 rounded-md  font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!selectedProduct}
              >
                Agregar
              </button>
            </div>
          </div>

          {/* Tabla detalle con scroll independiente */}
          <div className="border border-gray-200 dark:border-neutral-700 rounded-lg overflow-hidden mb-4">
            <div className="overflow-x-auto">
              <table className="w-full table-fixed">
                <thead className="bg-gray-50 dark:bg-neutral-800 sticky top-0">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-neutral-300">
                      Producto
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-neutral-300">
                      Cantidad
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-neutral-300">
                      Precio
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-neutral-300">
                      Subtotal
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-neutral-300">
                      Acción
                    </th>
                  </tr>
                </thead>
              </table>
            </div>

            {/* Scroll solo en el tbody */}
            <div className="overflow-y-auto max-h-[200px] scroll-container">
              <table className="w-full table-fixed">
                <tbody>
                  {detalle.length > 0 ? (
                    detalle.map((item, index) => (
                      <tr
                        key={index}
                        className="border-t border-gray-200 dark:border-neutral-700"
                      >
                        <td className="px-4 py-3 text-sm dark:text-neutral-200">
                          {item.name}
                        </td>
                        <td className="px-4 py-3 text-sm dark:text-neutral-200">
                          {item.quantity}
                        </td>
                        <td className="px-4 py-3 text-sm dark:text-neutral-200">
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-md dark:bg-emerald-800 dark:text-emerald-100">
                            ${item.price.toFixed(2)}
                          </span>
                        </td>
                        <td className="px-4 py-2 text-sm dark:text-neutral-200">
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-md dark:bg-emerald-800 dark:text-emerald-100">
                            ${item.subtotal.toFixed(2)}
                          </span>
                        </td>

                        <td className="px-4 py-2">
                          <button
                            onClick={() => eliminarProducto(index)}
                            className="py-2 px-2 dark:bg-neutral-800 rounded-md border  border-gray-200 bg-gray-50 dark:border-neutral-700"
                          >
                            <Trash2
                              strokeWidth={1.5}
                              className="w-5 h-5 text-gray-700 dark:text-neutral-200 cursor-pointer"
                            />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-4 py-8 text-center text-sm text-gray-500 dark:text-neutral-400"
                      >
                        No hay productos agregados
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer - Fijo */}
        <div className="grid gap-4">
          <div className="flex items-center bg-gray-50 justify-between p-3 dark:bg-neutral-800 rounded-lg border dark:border-neutral-700 border-gray-200">
            <div className="grid gap-1  ">
              <h2 className="text-base font-medium  dark:text-neutral-200">
                Total final
              </h2>
              <p className="text-sm text-gray-500 font-regular dark:text-neutral-400">
                Monto total correspondiente a la venta que estás por realizar.
              </p>
            </div>

            <p className=" text-lg font-medium dark:text-green-100 dark:bg-emerald-800 px-2 py-1 rounded-md">
              ${total.toFixed(2)}
            </p>
          </div>

          <button
            onClick={guardarVenta}
            className="px-4 py-2  bg-emerald-600 dark:bg-emerald-700 text-sm w-full text-white rounded-md font-medium"
          >
            Generar nueva venta
          </button>
        </div>
      </div>
    </div>
  );
};

// ------------------------------
// Página principal InicioVenta
// ------------------------------
const InicioVenta = () => {
  const [ventas, setVentas] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showDetalleModal, setShowDetalleModal] = useState(false);
  const [selectedVenta, setSelectedVenta] = useState(null);
  const [customers, setCustomers] = useState([]);
  const currentUser = { id: 1, name: "Admin" };

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmData, setConfirmData] = useState({
    action: null,
    id: null,
    title: "",
    message: "",
  });

  const openConfirmModal = (action, id) => {
    let title = "";
    let message = "";

    if (action === "delete") {
      title = "Eliminar venta";
      message =
        "Esta venta se eliminará permanentemente del sistema. Esta acción no se puede deshacer.";
    } else if (action === "deactivate") {
      title = "Inactivar venta";
      message = "Esta venta será inactivada y no se mostrará como activa.";
    } else if (action === "activate") {
      title = "Reactivar venta";
      message = "Esta venta será reactivada y estará disponible nuevamente.";
    }

    setConfirmData({ action, id, title, message });
    setConfirmOpen(true);
  };

  const handleConfirmAction = async () => {
    const { action, id } = confirmData;

    try {
      if (action === "delete") {
        const res = await fetch(`http://localhost:3000/purchases/${id}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Error al eliminar la venta");
      } else if (action === "deactivate") {
        const res = await fetch(
          `http://localhost:3000/purchases/${id}/deactivate`,
          {
            method: "PATCH",
          }
        );
        if (!res.ok) throw new Error("Error al desactivar la venta");
      } else if (action === "activate") {
        const res = await fetch(
          `http://localhost:3000/purchases/${id}/activate`,
          {
            method: "PATCH",
          }
        );
        if (!res.ok) throw new Error("Error al activar la venta");
      }

      fetchVentas();
    } catch (error) {
      console.error(error);
    } finally {
      setConfirmOpen(false);
    }
  };

  const fetchVentas = async () => {
    try {
      const res = await fetch("http://localhost:3000/purchases");
      const data = await res.json();
      setVentas(data.map((v) => ({ ...v, total: Number(v.total ?? 0) })));
    } catch (error) {
      console.error("Error al obtener ventas:", error);
    }
  };

  const fetchAuxData = async () => {
    try {
      const resCustomers = await fetch("http://localhost:3000/customers");
      setCustomers(await resCustomers.json());
    } catch (error) {
      console.error("Error al obtener datos auxiliares:", error);
    }
  };

  useEffect(() => {
    fetchVentas();
    fetchAuxData();
  }, []);

  const handleEdit = (id) => {
    const venta = ventas.find((v) => v.id === id);
    if (!venta) return;
    setSelectedVenta(venta);
    setShowDetalleModal(true);
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/purchases/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Error al eliminar la venta");
      fetchVentas();
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al eliminar la venta");
    }
  };

  return (
    <div className="w-full">
      <RouteSection sections={["Menú principal", "Ventas"]} />
      <NameSection
        Icon={ShoppingCart}
        title="Ventas"
        description="Gestiona todas las ventas registradas en el sistema."
        buttonLabel="Registrar nueva venta"
        buttonIcon={ShoppingCart}
        onButtonClick={() => setShowModal(true)}
      />
      <TableVentas
        ventas={ventas}
        onEdit={handleEdit}
        openConfirmModal={openConfirmModal}
      />
      <ModalNuevaVenta
        show={showModal}
        onClose={() => setShowModal(false)}
        currentUser={currentUser}
        customers={customers}
        onVentaCreada={fetchVentas}
      />
      <ModalDetalleVenta
        show={showDetalleModal}
        onClose={() => setShowDetalleModal(false)}
        venta={selectedVenta}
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

export default InicioVenta;
