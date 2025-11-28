import React from "react";
import { useNavigate } from "react-router-dom";

const ButtonMain = ({ to, label, Icon, onClick, className }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) onClick();
    else if (to) navigate(to);
  };

  return (
    <button
      onClick={handleClick}
      className={`dark:bg-emerald-800 dark:text-emerald-50 font-medium cursor-pointer text-sm flex items-center gap-2 px-3 py-2 bg-[var(--green)] text-white rounded-lg hover:bg-emerald-700 transition-colors duration-200s ${
        className || ""
      }`}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {label}
    </button>
  );
};

export default ButtonMain;
