import React from "react";

const HeaderColumn = ({ columns }) => {
  return (
    <thead className="bg-gray-100">
      <tr>
        {columns.map((col, index) => (
          <th
            key={index}
            className="px-4 py-2 text-left text-gray-700 font-medium"
          >
            {col}
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default HeaderColumn;
