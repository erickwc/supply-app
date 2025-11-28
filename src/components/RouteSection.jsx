import React from "react";

const RouteSection = ({ sections }) => {
  return (
    <div className="px-6 py-4 border-b border-gray-200 dark:bg-neutral-900 dark:border-neutral-700">
      <nav className="text-gray-700 text-sm flex items-center dark:text-neutral-400">
        {sections.map((section, index) => (
          <React.Fragment key={index}>
            <span>{section}</span>
            {index < sections.length - 1 && <span className="mx-2">{">"}</span>}
          </React.Fragment>
        ))}
      </nav>
    </div>
  );
};

export default RouteSection;
