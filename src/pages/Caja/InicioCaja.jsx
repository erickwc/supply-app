import React from "react";
import RouteSection from "../../components/RouteSection.jsx";
import { ShoppingCart, PackagePlus } from "lucide-react";
import NameSection from "../../components/NameSection.jsx";

const InicioCaja = () => {
  return (
    <div className="w-full">
      <RouteSection sections={["Menu principal", "Productos"]} />
      <NameSection
        Icon={ShoppingCart}
        title="Punto de venta"
        description="Gestiona y registra las ventas realizadas desde la caja del sistema."
        buttonLabel="Registrar nueva venta"
        buttonTo="/caja/nuevo"
        buttonIcon={PackagePlus}
      />
    </div>
  );
};

export default InicioCaja;
