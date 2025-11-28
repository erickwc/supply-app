import React from "react";
import ButtonMain from "../components/ButtonMain.jsx";

const NameSection = ({
  Icon,
  title,
  description,
  buttonLabel,
  buttonTo,
  buttonIcon,
  onButtonClick,
}) => {
  return (
    <div className="px-6 py-6 border-b border-gray-200 flex justify-between items-center dark:bg-neutral-900 dark:border-neutral-700">
      <div className="flex items-center gap-6">
        <div className="p-3 bg-emerald-600 dark:bg-emerald-800 rounded-full">
          {Icon && <Icon strokeWidth={2} className="w-6 h-6 text-white" />}
        </div>
        <div className="grid gap-1">
          <h2 className="text-lg font-medium text-gray-800 dark:text-neutral-200">
            {title}
          </h2>
          {description && (
            <p className="text-sm text-gray-600 dark:text-neutral-400">
              {description}
            </p>
          )}
        </div>
      </div>

      {buttonLabel && (buttonTo || onButtonClick) && (
        <ButtonMain
          to={buttonTo}
          label={buttonLabel}
          Icon={buttonIcon}
          onClick={onButtonClick} // Si se pasa, abrirá el modal
        />
      )}
    </div>
  );
};

export default NameSection;
