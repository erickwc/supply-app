import React from "react";
import { ChevronDown, Check } from "lucide-react";

const InputSelectRegister = ({
  label,
  placeholder,
  options = [],
  className = "",
  Icon = ChevronDown,
  value,
  onChange,
}) => {
  return (
    <div className="grid gap-2 relative">
      {label && (
        <label className="text-sm font-medium text-gray-800 dark:text-neutral-200">
          {label}
        </label>
      )}
      <div className="relative w-full">
        {/* Icono a la izquierda */}
        <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
          <Icon
            strokeWidth={1.5}
            className="w-5 h-5 text-gray-800 ml-1 dark:text-neutral-200"
          />
        </div>

        <select
          className={`
            appearance-none  /* quita la flecha nativa */
            dark:border-neutral-700
            dark:text-neutral-200
            dark:placeholder-neutral-400
            dark:bg-neutral-900
            py-2 pl-11 pr-10 w-full border border-gray-200 rounded-lg text-sm text-gray-700
            focus:outline-none 
            focus:border-emerald-500 
            focus:shadow-[0_0_0_4px_rgba(34,197,94,0.2)]
            transition
            placeholder-gray-700
            hover:border-gray-300
            hover:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]
            ${className}
          `}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="" disabled hidden>
            {placeholder}
          </option>
          {options.map((opt, idx) => (
            <option key={idx} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default InputSelectRegister;
