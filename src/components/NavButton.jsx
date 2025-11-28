import React from "react";
import PropTypes from "prop-types";
import { cloneElement } from "react";

const NavButton = ({ name, icon, onClick, active }) => {
  return (
    <button
      onClick={onClick}
      className={`group  flex w-full rounded-lg cursor-pointer items-center px-3 py-1 gap-3
        ${
          active
            ? "bg-emerald-600 dark:bg-emerald-800 text-white "
            : "hover:bg-gray-100 text-gray-700 hover:text-white dark:hover:bg-neutral-800"
        }
      `}
    >
      {icon && (
        <span
          className={`text-xl  ${
            active ? "text-white" : "text-gray-700 dark:text-emerald-100"
          }`}
        >
          {cloneElement(icon, { strokeWidth: 1.5 })}
        </span>
      )}
      <span
        className={`text-sm font-normal dark:text-emerald-100 dark:font-medium ${
          active ? "text-white" : "text-gray-700 "
        }`}
      >
        {name}
      </span>
    </button>
  );
};

NavButton.propTypes = {
  name: PropTypes.string.isRequired,
  icon: PropTypes.node,
  onClick: PropTypes.func,
};

NavButton.defaultProps = {
  icon: null,
  onClick: () => {},
};

export default NavButton;
