import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Search, Trash2, X } from "lucide-react";

const SearchSelect = ({
  options = [],
  value,
  onChange,
  placeholder = "Buscar...",
  renderOption,
  renderSelected,
  getOptionLabel,
  getOptionKey,
  className = "",
  maxResults = 4,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // Cerrar el dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filtrar opciones según el término de búsqueda Y LIMITAR resultados
  const filteredOptions = options
    .filter((option) =>
      getOptionLabel(option).toLowerCase().includes(searchTerm.toLowerCase())
    )
    .slice(0, maxResults);

  const totalResults = options.filter((option) =>
    getOptionLabel(option).toLowerCase().includes(searchTerm.toLowerCase())
  ).length;

  const handleSelect = (option) => {
    onChange(option);
    setSearchTerm("");
    setIsOpen(false);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onChange(null);
    setSearchTerm("");
    setIsOpen(false);
  };

  const handleInputClick = () => {
    setIsOpen(true);
    // Enfocar el input después de abrir
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 0);
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Input principal - ahora editable */}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={isOpen || !value ? searchTerm : ""}
          onChange={handleInputChange}
          onClick={handleInputClick}
          placeholder={value && !isOpen ? "" : placeholder}
          className="border font-regular cursor-pointer h-auto border-gray-200 text-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 rounded-lg px-3 py-2 pr-20 w-full focus:outline-none "
        />

        {/* Mostrar el valor seleccionado como overlay cuando no está abierto */}
        {value && !isOpen && (
          <div
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            onClick={handleInputClick}
          >
            {renderSelected ? (
              <div className="text-sm dark:text-neutral-100">
                {renderSelected(value)}
              </div>
            ) : (
              <span className="text-sm">{getOptionLabel(value)}</span>
            )}
          </div>
        )}

        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {value && (
            <button
              onClick={handleClear}
              className="hover:bg-gray-100 dark:hover:bg-neutral-800 rounded p-1 z-10"
              type="button"
            >
              <Trash2
                strokeWidth={1.5}
                className="w-4 h-4 dark:text-neutral-200"
              />
            </button>
          )}
          <button
            onClick={handleInputClick}
            className="hover:bg-gray-100 dark:hover:bg-neutral-800 rounded p-1"
            type="button"
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform dark:text-neutral-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 rounded-lg shadow-lg overflow-hidden">
          {/* Lista de opciones */}
          <div className="overflow-y-auto max-h-64">
            {filteredOptions.length > 0 ? (
              <>
                {filteredOptions.map((option) => (
                  <div
                    key={getOptionKey(option)}
                    onClick={() => handleSelect(option)}
                    className="px-3 py-2 hover:bg-gray-50 dark:hover:bg-neutral-800 cursor-pointer border-b border-gray-100 dark:border-neutral-700 last:border-b-0"
                  >
                    {renderOption
                      ? renderOption(option)
                      : getOptionLabel(option)}
                  </div>
                ))}

                {/* Mostrar mensaje si hay más resultados */}
                {totalResults > maxResults && (
                  <div className="px-3 py-2 text-center text-xs text-gray-500 dark:text-neutral-400 bg-gray-50 dark:bg-neutral-800  border-gray-200 dark:border-neutral-700">
                    Mostrando {maxResults} de {totalResults} resultados. Sigue
                    escribiendo para filtrar.
                  </div>
                )}
              </>
            ) : (
              <div className="px-3 py-4 text-center text-sm text-gray-500 dark:text-neutral-400">
                {searchTerm
                  ? "No se encontraron resultados"
                  : "Escribe para buscar..."}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchSelect;
