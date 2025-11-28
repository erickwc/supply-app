import React from "react";
import { Search } from "lucide-react";

const SelectSearchTable = ({
  placeholder,
  options = [],
  className = "",
  Icon = Search,
  value,
  onChange,
}) => {
  return (
    <div className="relative w-full max-w-sm">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Icon
          strokeWidth={1.5}
          className="w-5 h-5 text-gray-800 ml-1 dark:text-neutral-200"
        />
      </div>

      <select
        className={`py-2 pl-12 pr-4 w-[250px] dark:bg-neutral-900 text-sm text-gray-800 dark:text-neutral-200 placeholder-gray-800 placeholder-font-bold focus:outline-none appearance-none ${className}`}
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
  );
};

export default SelectSearchTable;
