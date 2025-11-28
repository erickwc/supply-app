import React, { useState, useEffect } from "react";
import { Printer } from "lucide-react";

const ModalDetalleVenta = ({ show, onClose, venta }) => {
  const [detalle, setDetalle] = useState([]);

  // Traer detalles de la venta cuando se abra el modal
  useEffect(() => {
    if (!venta) return;

    const fetchDetalle = async () => {
      try {
        const res = await fetch(
          `http://localhost:3000/purchase-details/by-purchase/${venta.id}`
        );

        const data = await res.json();

        setDetalle(data.details || []); // <-- solo el array
      } catch (error) {
        console.error("Error al cargar detalles:", error);
      }
    };

    fetchDetalle();
  }, [venta]);

  const handlePrint = async () => {
    try {
      // Solicitar acceso a la impresora USB
      const device = await navigator.usb.requestDevice({
        filters: [{ vendorId: 0x0519 }], // 3nStart vendor ID
      });

      await device.open();
      await device.selectConfiguration(1);
      await device.claimInterface(0);

      // Comandos ESC/POS
      const encoder = new TextEncoder();
      const ESC = 0x1b;
      const GS = 0x1d;

      // Inicializar impresora
      await device.transferOut(1, new Uint8Array([ESC, 0x40]));

      // Centrar texto
      await device.transferOut(1, new Uint8Array([ESC, 0x61, 0x01]));

      // Negrita y tamaño grande
      await device.transferOut(1, new Uint8Array([ESC, 0x21, 0x30]));
      await device.transferOut(1, encoder.encode("TICKET DE VENTA\n"));

      // Tamaño normal
      await device.transferOut(1, new Uint8Array([ESC, 0x21, 0x00]));
      await device.transferOut(1, encoder.encode(`Venta #${venta.id}\n`));
      await device.transferOut(
        1,
        encoder.encode(`${new Date(venta.date).toLocaleString()}\n`)
      );
      await device.transferOut(
        1,
        encoder.encode("--------------------------------\n")
      );

      // Alinear izquierda
      await device.transferOut(1, new Uint8Array([ESC, 0x61, 0x00]));
      await device.transferOut(
        1,
        encoder.encode(`Cliente: ${venta.customer?.fullName}\n`)
      );
      await device.transferOut(
        1,
        encoder.encode(`Vendedor: ${venta.user?.name}\n`)
      );
      await device.transferOut(
        1,
        encoder.encode("--------------------------------\n\n")
      );

      // Productos
      for (const item of detalle) {
        await device.transferOut(1, encoder.encode(`${item.product?.name}\n`));
        const linea = `  ${item.quantity} x $${Number(
          item.product?.price
        ).toFixed(2)} = $${Number(item.subtotal).toFixed(2)}\n`;
        await device.transferOut(1, encoder.encode(linea));
      }

      await device.transferOut(
        1,
        encoder.encode("\n--------------------------------\n")
      );

      // Total en negrita
      await device.transferOut(1, new Uint8Array([ESC, 0x21, 0x30]));
      await device.transferOut(
        1,
        encoder.encode(`TOTAL: $${venta.total.toFixed(2)}\n`)
      );
      await device.transferOut(1, new Uint8Array([ESC, 0x21, 0x00]));

      // Centrar
      await device.transferOut(1, new Uint8Array([ESC, 0x61, 0x01]));
      await device.transferOut(
        1,
        encoder.encode("\nGracias por su compra!\n\n\n")
      );

      // Cortar papel
      await device.transferOut(1, new Uint8Array([GS, 0x56, 0x00]));

      await device.close();
    } catch (error) {
      // Fallback a impresión del navegador
      window.print();
    }
  };

  if (!show || !venta) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 print:hidden p-4">
        <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-lg w-full max-w-2xl relative max-h-[90vh] flex flex-col animate-fadeIn">
          {/* Header */}
          <div className="px-4 pt-4 flex items-start justify-between  border-gray-200 dark:border-neutral-700">
            <div className="flex gap-3">
              <div className="grid gap-1">
                <h2 className="text-base font-medium dark:text-neutral-200">
                  Detalle de la venta
                </h2>
                <p className="text-sm text-gray-500 dark:text-neutral-400">
                  Ticket #{venta.id}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-500  dark:text-neutral-400  dark:hover:bg-neutral-800 rounded-lg transition-all duration-200"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content con scroll */}
          <div className="flex-1 overflow-y-auto p-4 scroll-container">
            {/* Info Cards */}
            <div className="border border-gray-200 dark:border-neutral-700 flex rounded-lg mb-4">
              <div className="grid gap-1 p-4 border-r border-gray-200 dark:border-neutral-700 w-full">
                <h2 className="text-sm text-gray-600 dark:text-neutral-400">
                  Cliente
                </h2>
                <p className="text-sm font-medium text-gray-900 dark:text-neutral-200">
                  {venta.customer?.fullName}
                </p>
              </div>
              <div className="grid gap-1 p-4 border-r border-gray-200 dark:border-neutral-700 w-full">
                <h2 className="text-sm text-gray-600 dark:text-neutral-400">
                  Vendedor
                </h2>
                <p className="text-sm font-medium text-gray-900 dark:text-neutral-200">
                  {venta.user?.name}
                </p>
              </div>
              <div className="grid gap-1 p-4 w-full">
                <h2 className="text-sm text-gray-600 dark:text-neutral-400">
                  Fecha
                </h2>
                <p className="text-sm font-medium text-gray-900 dark:text-neutral-200">
                  {new Date(venta.date).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Products Table */}

            <div className="border border-gray-200 dark:border-neutral-700 rounded-lg overflow-hidden mb-4">
              {/* Tabla con scroll */}
              <div className="scroll-container overflow-x-auto">
                <h3 className="text-sm border-b border-gray-200 dark:border-neutral-700 p-4 font-medium text-gray-900 dark:text-neutral-200 flex items-center gap-2">
                  Productos vendidos
                </h3>
                <table className="w-full border-collapse">
                  <thead className="bg-gray-50 dark:bg-neutral-800 sticky top-0 z-10">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-neutral-400 border-b border-gray-200 dark:border-neutral-700">
                        Producto
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-neutral-400 border-b border-gray-200 dark:border-neutral-700">
                        Cantidad
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-neutral-400 border-b border-gray-200 dark:border-neutral-700">
                        Precio Unit.
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-neutral-400 border-b border-gray-200 dark:border-neutral-700">
                        Subtotal
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {detalle.map((item, index) => (
                      <tr
                        key={index}
                        className="border-t border-gray-200 dark:border-neutral-700 hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors"
                      >
                        <td className="px-4 py-3 text-sm text-gray-700 dark:text-neutral-200">
                          {item.product?.name}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="px-4 py-3 text-sm text-gray-700 dark:text-neutral-200">
                            {item.quantity}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right text-sm text-gray-700 dark:text-neutral-200">
                          <span className="bg-green-100 text-green-800 px-1 py-0.5 rounded dark:bg-emerald-800 dark:text-emerald-100">
                            ${Number(item.product?.price).toFixed(2)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right text-sm font-medium text-gray-900 dark:text-neutral-100">
                          <span className="bg-green-100 text-green-800 px-1 py-0.5 rounded dark:bg-emerald-800 dark:text-emerald-100">
                            ${Number(item.subtotal).toFixed(2)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Total */}
            <div className="bg-gray-0 border-gray-200 dark:bg-emerald-800 border dark:border-emerald-800 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <div className="grid gap-1">
                  <span className="text-sm font-medium text-gray-800 dark:text-emerald-50 ">
                    Total final
                  </span>
                  <span className="text-sm font-light text-gray-500 dark:text-emerald-100">
                    Monto total correspondiente a la venta realizaste.
                  </span>
                </div>
                <span className="text-lg font-medium text-gray-800 dark:text-neutral-100">
                  ${venta.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="  px-4 py-3 flex justify-end gap-2 border-t border-gray-200 dark:border-neutral-800">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-emerald-800 dark:bg-emerald-700 text-white rounded-lg  transition-all duration-200 flex items-center gap-2 text-sm font-medium"
            >
              <Printer className="w-4"></Printer>
              Imprimir Ticket
            </button>
          </div>
        </div>
      </div>

      {/* Versión para impresión */}
      <style jsx global>{`
        .scroll-container::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        .scroll-container::-webkit-scrollbar-track {
          background: transparent;
        }

        .scroll-container::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 4px;
        }

        .dark .scroll-container::-webkit-scrollbar-thumb {
          background: #525252;
        }

        .scroll-container::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }

        .dark .scroll-container::-webkit-scrollbar-thumb:hover {
          background: #737373;
        }

        @media print {
          body * {
            visibility: hidden;
          }

          #ticket-print,
          #ticket-print * {
            visibility: visible;
          }

          #ticket-print {
            position: absolute;
            left: 0;
            top: 0;
            width: 80mm;
            margin: 0;
            padding: 5mm;
          }

          @page {
            size: 80mm auto;
            margin: 0;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>

      <div id="ticket-print" className="hidden print:block print:w-full">
        <div className="text-center mb-4">
          <h1 className="text-lg font-bold">Supply App</h1>
          <p className="text-sm">Venta #{venta.id}</p>
          <p className="text-xs">{new Date(venta.date).toLocaleString()}</p>
        </div>

        <div className="border-t border-b border-black py-2 mb-2 text-sm">
          <p>
            <strong>Cliente:</strong> {venta.customer?.fullName}
          </p>
          <p>
            <strong>Vendedor:</strong> {venta.user?.name}
          </p>
        </div>

        <table className="w-full text-xs mb-2">
          <thead>
            <tr className="border-b border-black">
              <th className="text-left py-1">Producto</th>
              <th className="text-center py-1">Cant.</th>
              <th className="text-right py-1">Precio</th>
              <th className="text-right py-1">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {detalle.map((item, index) => (
              <tr key={index} className="border-b border-dashed">
                <td className="py-1">{item.product?.name}</td>
                <td className="text-center py-1">{item.quantity}</td>
                <td className="text-right py-1">
                  ${Number(item.product?.price).toFixed(2)}
                </td>
                <td className="text-right py-1">
                  ${Number(item.subtotal).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border-t-2 border-black pt-2 text-sm">
          <p className="text-right">
            <strong>TOTAL: ${venta.total.toFixed(2)}</strong>
          </p>
        </div>

        <div className="text-center mt-4 text-xs">
          <p>¡Gracias por su compra!</p>
        </div>
      </div>
    </>
  );
};

export default ModalDetalleVenta;
