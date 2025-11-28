import React from "react";

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-neutral-900 dark:border-neutral-800 border border-gray-200 rounded-lg  w-full max-w-md p-4 animate-fadeIn">
        <h2 className="text-base text-center font-medium mb-2 dark:text-neutral-200">
          {title || "Confirmar acción"}
        </h2>
        <p className="text-sm text-center text-gray-600 mb-6 dark:text-neutral-400">
          {message || "¿Estás seguro de continuar?"}
        </p>

        <div className="flex justify-end gap-3 w-full">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 w-full text-sm rounded-lg border hover:bg-gray-200 border-gray-400 bg-gray-100 text-gray-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 font-medium dark:hover:bg-neutral-700 transition"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="px-4 py-2 w-full text-sm  rounded-lg bg-emerald-700 text-white font-medium hover:bg-emerald-800 transition cursor-pointer"
          >
            Confirmar acción
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
