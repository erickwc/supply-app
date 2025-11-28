import React from "react";

const BodyColumn = ({ data, columns }) => {
  return (
    <tbody>
      {data.map((row, rowIndex) => (
        <tr key={rowIndex} className="border-b">
          {columns.map((col, colIndex) => (
            <td key={colIndex} className="px-4 py-2">
              {row[col]}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
};

export default BodyColumn;
