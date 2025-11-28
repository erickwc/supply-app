import React from "react";
import { Check, CheckCheck, CircleCheck, FolderCheck } from "lucide-react";

const InputRegister = ({ label, placeholder, value, onChange }) => {
  return (
    <div className="grid gap-2 relative w-full">
      {label && (
        <label className="text-sm font-medium text-gray-800 dark:text-neutral-200">
          {label}
        </label>
      )}
      <div className="grid gap-2 relative">
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="
          dark:border-neutral-700
          dark:text-neutral-200
          dark:placeholder-neutral-400
          py-2 px-3 w-full text-sm text-gray-800 
          border border-gray-200 rounded-lg
          focus:outline-none 
          focus:border-emerald-500 
          focus:shadow-[0_0_0_4px_rgba(34,197,94,0.2)]
          transition
          placeholder-gray-700
          hover:border-gray-300
    hover:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]
        "
        />
      </div>
    </div>
  );
};

export default InputRegister;
