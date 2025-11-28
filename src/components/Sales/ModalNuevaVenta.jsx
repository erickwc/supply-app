import React, { useState, useEffect } from "react";
import { X, Plus } from "lucide-react";

const ModalNuevaVenta = ({
  onClose,
  onVentaCreada,
  currentUser,
  customers,
}) => {
  const [productos, setProductos] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [detalle, setDetalle] = useState([]);
  const [total, setTotal] = useState(0);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [searchProducto, setSearchProducto] = useState("");

  // Cargar productos desde la API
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

  // Agregar producto al detalle
  const agregarProducto = () => {
    if (!selectedProduct || quantity <= 0) return;

    const subtotal = selectedProduct.price * quantity;

    setDetalle((prev) => {
      const nuevoDetalle = [
        ...prev,
        {
          productId: selectedProduct.id,
          name: selectedProduct.name,
          quantity,
          price: selectedProduct.price,
          subtotal,
        },
      ];
      setTotal(nuevoDetalle.reduce((acc, item) => acc + item.subtotal, 0));
      return nuevoDetalle;
    });

    setSelectedProduct(null);
    setQuantity(1);
  };

  // Eliminar producto del detalle
  const eliminarProducto = (index) => {
    const nuevoDetalle = detalle.filter((_, i) => i !== index);
    setDetalle(nuevoDetalle);
    setTotal(nuevoDetalle.reduce((acc, item) => acc + item.subtotal, 0));
  };

  // Guardar venta
  const guardarVenta = async () => {
    if (!selectedCustomer) {
      alert("Seleccione un cliente");
      return;
    }
    if (detalle.length === 0) {
      alert("Agregue al menos un producto");
      return;
    }

    try {
      // Crear purchase
      const purchaseRes = await fetch("http://localhost:3000/purchases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: selectedCustomer.id,
          userId: currentUser.id,
          total,
          date: new Date().toISOString(),
          isActive: true,
        }),
      });

      const purchaseCreada = await purchaseRes.json();
      const purchaseId = purchaseCreada.id;

      // Crear purchase_detail
      for (const item of detalle) {
        await fetch("http://localhost:3000/purchase_details", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            purchaseId,
            productId: item.productId,
            quantity: item.quantity,
            subtotal: item.subtotal,
            isActive: true,
          }),
        });
      }

      onVentaCreada();
      onClose();
    } catch (error) {
      console.error("Error al guardar venta:", error);
      alert("Ocurrió un error al guardar la venta");
    }
  };

  // Filtrar productos por búsqueda
  const productosFiltrados = productos.filter((p) =>
    p.name.toLowerCase().includes(searchProducto.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 print:hidden p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl p-2 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-xl font-bold mb-4">Registrar Nueva Venta</h2>

        {/* Seleccionar cliente */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Cliente:</label>
          <select
            className="border rounded px-2 py-1 w-full"
            value={selectedCustomer?.id || ""}
            onChange={(e) =>
              setSelectedCustomer(
                customers.find((c) => c.id === Number(e.target.value))
              )
            }
          >
            <option value="">Seleccione un cliente</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName}
              </option>
            ))}
          </select>
        </div>

        {/* Buscar producto */}
        <div className="flex gap-2 mb-4 flex-wrap">
          <input
            type="text"
            className="border rounded px-2 py-1 flex-1"
            placeholder="Buscar producto..."
            value={searchProducto}
            onChange={(e) => setSearchProducto(e.target.value)}
          />
          <select
            className="border rounded px-2 py-1 flex-1"
            value={selectedProduct?.id || ""}
            onChange={(e) =>
              setSelectedProduct(
                productos.find((p) => p.id === Number(e.target.value))
              )
            }
          >
            <option value="">Seleccione un producto</option>
            {productosFiltrados.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} - ${p.price.toFixed(2)}
              </option>
            ))}
          </select>
          <input
            type="number"
            min={1}
            className="border rounded px-2 py-1 w-20"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
          <button
            onClick={agregarProducto}
            className="bg-blue-600 text-white px-4 py-1 rounded flex items-center gap-1 hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" /> Agregar
          </button>
        </div>

        {/* Tabla de detalle */}
        <table className="w-full border mb-2">
          <thead className="bg-gray-50">
            <tr>
              <th className="border px-2 py-1">Producto</th>
              <th className="border px-2 py-1">Cantidad</th>
              <th className="border px-2 py-1">Precio</th>
              <th className="border px-2 py-1">Subtotal</th>
              <th className="border px-2 py-1">Acción</th>
            </tr>
          </thead>
          <tbody>
            {detalle.map((item, index) => (
              <tr key={index}>
                <td className="border px-2 py-1">{item.name}</td>
                <td className="border px-2 py-1">{item.quantity}</td>
                <td className="border px-2 py-1">${item.price.toFixed(2)}</td>
                <td className="border px-2 py-1">
                  ${item.subtotal.toFixed(2)}
                </td>
                <td className="border px-2 py-1">
                  <button type="button" onClick={onClose}>
                    <X
                      strokeWidth={1.5}
                      className="w-5 h-5 text-gray-700 dark:text-neutral-200 cursor-pointer"
                    />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="text-right font-bold text-lg">
          Total: ${total.toFixed(2)}
        </p>

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Cancelar
          </button>
          <button
            onClick={guardarVenta}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Guardar Venta
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalNuevaVenta;
