import React from "react";
import { Search } from "lucide-react";

const InputSearchTable = ({ placeholder, value, onChange }) => {
  return (
    <div className="relative w-full max-w-sm">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="w-5 h-5 text-gray-800 dark:text-neutral-200" />
      </div>

      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="dark:text-neutral-200 dark:placeholder-neutral-200 py-2 pl-14 w-full text-sm text-gray-800 placeholder-gray-800 placeholder-font-bold rounded focus:outline-none"
      />
    </div>
  );
};

export default InputSearchTable;
