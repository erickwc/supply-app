import React, { useEffect, useState } from "react";
import ApexCharts from "react-apexcharts";
import { Package, TriangleAlert, Info, DollarSign } from "lucide-react";
import RouteSection from "../../components/RouteSection.jsx";
import NameSection from "../../components/NameSection.jsx";

const API_BASE = "http://localhost:3000/dashboard";

const InicioDashboard = () => {
  const [productsByCategory, setProductsByCategory] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [criticalStock, setCriticalStock] = useState([]);
  const [salesByCategory, setSalesByCategory] = useState([]);
  const [salesByWeek, setSalesByWeek] = useState([]);
  const [productsWithoutSales, setProductsWithoutSales] = useState([]);
  const [averageDailySales, setAverageDailySales] = useState(0);
  const [topCustomers, setTopCustomers] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Detectar modo oscuro
    const checkDarkMode = () => {
      const isDark = document.documentElement.classList.contains("dark");
      setIsDarkMode(isDark);
    };

    checkDarkMode();

    // Observer para detectar cambios en el modo
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    fetchData();
    fetchSummaryData();

    return () => observer.disconnect();
  }, []);

  const fetchData = async () => {
    try {
      const [
        prodCatRes,
        topProductsRes,
        lowStockRes,
        criticalStockRes,
        salesWeekRes,
      ] = await Promise.all([
        fetch(`${API_BASE}/products-by-category`).then((r) => r.json()),
        fetch(`${API_BASE}/top-products?limit=10`).then((r) => r.json()),
        fetch(`${API_BASE}/low-stock?limit=10`).then((r) => r.json()),
        fetch(`${API_BASE}/critical-stock?threshold=5`).then((r) => r.json()),
        fetch(`${API_BASE}/sales-by-current-week`).then((r) => r.json()),
      ]);

      setProductsByCategory(prodCatRes);
      setTopProducts(topProductsRes);
      setLowStock(lowStockRes);
      setCriticalStock(criticalStockRes);
      setSalesByWeek(salesWeekRes);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSummaryData = async () => {
    try {
      const [noSalesRes, avgSalesRes, topCustomersRes] = await Promise.all([
        fetch(`${API_BASE}/no-sales`).then((r) => r.json()),
        fetch(`${API_BASE}/average-daily-sales`).then((r) => r.json()),
        fetch(`${API_BASE}/top-customers?limit=10`).then((r) => r.json()),
      ]);

      setProductsWithoutSales(noSalesRes);
      setAverageDailySales(avgSalesRes?.average || 0);
      setTopCustomers(topCustomersRes);
    } catch (err) {
      console.error(err);
    }
  };

  // Colores que cambian según el modo
  const chartColor = isDarkMode ? "#047857" : "#059669"; // emerald-700 : emerald-600
  const chartColors = isDarkMode
    ? ["#047857", "#059669", "#10b981", "#34d399", "#6ee7b7"] // dark: 700, 600, 500, 400, 300
    : ["#059669", "#10b981", "#34d399", "#6ee7b7", "#a7f3d0"]; // light: 600, 500, 400, 300, 200

  const commonChartOptions = {
    chart: {
      fontFamily: "'Be Vietnam Pro', sans-serif",
      background: "transparent",
      foreColor: "#9ca3af", // gray-400 para mejor visibilidad
    },
    theme: {
      mode: "light",
    },
  };

  return (
    <div className="dark:bg-neutral-900 min-h-screen w-full scroll-container overflow-y-auto">
      <style jsx global>{`
        .scroll-container::-webkit-scrollbar {
          width: 0px;
          height: 0px;
        }

        .scroll-container {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>

      <RouteSection sections={["Menu principal", "Dashboard"]} />
      <NameSection
        Icon={Package}
        title="Dashboard"
        description="Administra todos los datos actualizados de tu empresa."
        buttonIcon={Package}
        onButtonClick={() => {
          setEditingProductId(null);
          setIsModalOpen(true);
        }}
      />
      {/* ----- RESUMEN METRICAS ----- */}
      <div className="p-6">
        <div className="grid grid-cols-1 dark:bg-neutral-800 md:grid-cols-4 gap-4 mb-6 p-4 border border-gray-200 dark:border-neutral-700 rounded-lg">
          <div className="bg-white  dark:bg-neutral-800 flex items-center gap-4 border-r border-gray-200 dark:border-neutral-700">
            <div className="bg-emerald-600 dark:bg-emerald-700 text-white p-3 rounded-full">
              <DollarSign strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-neutral-400">
                Ventas promedio
              </p>
              <p className="text-xl font-bold text-gray-800 dark:text-neutral-100">
                ${averageDailySales.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-800 border-r border-gray-200 dark:border-neutral-700 flex items-center gap-4">
            <div className="bg-emerald-600 dark:bg-emerald-700 text-white p-3 rounded-full">
              <Package strokeWidth={1.5} />
            </div>
            <div className="grid gap-1">
              <p className="text-sm text-gray-500 dark:text-neutral-400">
                Total productos
              </p>
              <p className="text-xl font-bold text-gray-800 dark:text-neutral-100">
                {productsByCategory.reduce(
                  (acc, c) => acc + Number(c.productCount),
                  0
                )}
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-800 border-r border-gray-200 dark:border-neutral-700 flex items-center gap-4">
            <div className="bg-emerald-600 dark:bg-emerald-700 text-white p-3 rounded-full">
              <TriangleAlert strokeWidth={1.5} />
            </div>
            <div className="grid gap-1">
              <p className="text-sm text-gray-500 dark:text-neutral-400">
                Stock crítico
              </p>
              <p className="text-xl font-bold text-gray-800 dark:text-neutral-100">
                {criticalStock.length}
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-800 flex items-center gap-4">
            <div className="bg-emerald-600 dark:bg-emerald-700 text-white p-3 rounded-full">
              <Info strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-neutral-400">
                Productos sin ventas
              </p>
              <p className="text-xl font-bold text-gray-800 dark:text-neutral-100">
                {productsWithoutSales.length}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 0 pb-6">
          {/* Ventas por día */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 p-4 rounded-lg">
            <div className="grid gap-2 mb-4">
              <h2 className="text-sm font-medium text-gray-800 dark:text-neutral-200">
                Ventas por día (Semana actual)
              </h2>
              <p className="text-gray-500 dark:text-neutral-400 text-sm">
                Visualiza todas tus ventas diarias en la semana actual.
              </p>
            </div>
            <ApexCharts
              type="area"
              height={300}
              series={[
                {
                  name: "Ventas",
                  data: salesByWeek.map((s) => s.totalSales),
                },
              ]}
              options={{
                ...commonChartOptions,
                chart: {
                  ...commonChartOptions.chart,
                  foreColor: "#a1a1a1",
                },
                xaxis: {
                  categories: salesByWeek.map((s) => s.day),
                  labels: {
                    style: {
                      colors: Array(salesByWeek.length).fill("#9ca3af"),
                    },
                  },
                },
                yaxis: {
                  labels: {
                    style: {
                      colors: "#a1a1a1",
                    },
                  },
                },
                stroke: { curve: "smooth", width: 3 },
                colors: [chartColor],
                fill: {
                  type: "gradient",
                  gradient: {
                    shadeIntensity: 1,
                    opacityFrom: 0.7,
                    opacityTo: 0.2,
                  },
                },
              }}
            />
          </div>

          {/* Stock General */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 p-4 rounded-lg">
            <div className="grid gap-2 mb-4">
              <h2 className="text-sm font-medium text-gray-800 dark:text-neutral-200">
                Stock General
              </h2>
              <p className="text-gray-500 dark:text-neutral-400 text-sm">
                Visualiza todo tu stock actual, y conoce qué productos necesitan
                ser solventados.
              </p>
            </div>
            <ApexCharts
              type="bar"
              height={300}
              series={[{ name: "Stock", data: lowStock.map((p) => p.stock) }]}
              options={{
                ...commonChartOptions,
                chart: {
                  ...commonChartOptions.chart,
                  toolbar: { show: false },
                  foreColor: "#a1a1a1",
                },
                plotOptions: {
                  bar: {
                    borderRadius: 6,
                    horizontal: true,
                  },
                },
                xaxis: {
                  categories: lowStock.map((p) => p.name),
                  labels: {
                    style: {
                      colors: Array(lowStock.length).fill("#9ca3af"),
                    },
                  },
                },
                yaxis: {
                  labels: {
                    style: {
                      colors: Array(lowStock.length).fill("#9ca3af"),
                    },
                  },
                },
                colors: [chartColor],
                dataLabels: {
                  enabled: true,
                  style: {
                    colors: ["#a1a1a1"],
                  },
                },
              }}
            />
          </div>
        </div>

        {/* ----- GRAFICAS ----- */}
        <div className="grid grid-cols-3 gap-6">
          {/* DONUT - Productos por categoría */}
          <div className="w-full bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 p-4 rounded-lg">
            <div className="grid gap-2 mb-4">
              <h2 className="text-sm font-medium text-gray-800 dark:text-neutral-200">
                Productos por categoría
              </h2>
              <p className="text-gray-500 dark:text-neutral-400 text-sm">
                Visualiza en la gráfica de pastel tus productos que pertenecen a
                cierta categoría
              </p>
            </div>
            <ApexCharts
              type="donut"
              height={250}
              series={productsByCategory.map((c) => +c.productCount)}
              options={{
                ...commonChartOptions,
                labels: productsByCategory.map((c) => c.category),
                colors: chartColors,
                legend: {
                  position: "bottom",
                  labels: {
                    colors: "#a1a1a1",
                  },
                },
                plotOptions: {
                  pie: {
                    donut: {
                      size: "70%",
                      labels: {
                        show: true,
                        total: { show: false },
                      },
                    },
                  },
                },
                stroke: {
                  width: 0, // Elimina el borde blanco
                },
                dataLabels: { enabled: false },
              }}
            />
          </div>

          {/* BAR - Productos más vendidos */}
          <div className="w-full bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 p-4 rounded-lg">
            <div className="grid gap-2 mb-4">
              <h2 className="text-sm font-medium text-gray-800 dark:text-neutral-200">
                Productos más vendidos
              </h2>
              <p className="text-gray-500 dark:text-neutral-400 text-sm">
                Visualiza en la gráfica tus productos más vendidos de la
                empresa.
              </p>
            </div>
            <ApexCharts
              type="bar"
              height={300}
              series={[
                {
                  name: "Cantidad vendida",
                  data: topProducts.map((p) => +p.totalSold),
                },
              ]}
              options={{
                ...commonChartOptions,
                chart: {
                  ...commonChartOptions.chart,
                  toolbar: { show: false },
                  foreColor: "#a1a1a1",
                },
                plotOptions: {
                  bar: {
                    borderRadius: 6,
                    columnWidth: "25%",
                    distributed: false,
                  },
                },
                xaxis: {
                  categories: topProducts.map((p) => p.productName),
                  labels: {
                    style: {
                      colors: Array(topProducts.length).fill("#a1a1a1"),
                    },
                  },
                },
                yaxis: {
                  labels: {
                    style: {
                      colors: "#a1a1a1",
                    },
                  },
                },
                colors: [chartColor],
                dataLabels: {
                  enabled: true,
                  style: {
                    colors: ["#a1a1a1"],
                  },
                },
              }}
            />
          </div>

          {/* Stock crítico - Gráfica Radial Bar */}
          <div className="w-full bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 p-4 rounded-lg">
            <div className="grid gap-2 mb-4">
              <h2 className="text-sm font-medium text-gray-800 dark:text-neutral-200">
                Stock crítico
              </h2>
              <p className="text-gray-500 dark:text-neutral-400 text-sm">
                Visualiza en la gráfica tus productos con stock más bajo y
                urgentes de solventar.
              </p>
            </div>
            <ApexCharts
              type="radialBar"
              height={300}
              series={criticalStock.map((p) => {
                // Convertir stock a porcentaje (máximo 10 = 100%)
                const maxStock = 10;
                return (p.stock / maxStock) * 100;
              })}
              options={{
                ...commonChartOptions,
                chart: {
                  ...commonChartOptions.chart,
                  toolbar: { show: false },
                  foreColor: "#a1a1a1",
                },
                plotOptions: {
                  radialBar: {
                    offsetY: 0,
                    startAngle: 0,
                    endAngle: 270,
                    hollow: {
                      margin: 5,
                      size: "20%",
                      background: "transparent",
                    },
                    dataLabels: {
                      name: {
                        show: true,
                        fontSize: "16px",
                        fontWeight: 600,
                        color: "#a1a1a1",
                      },
                      value: {
                        show: true,
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#a1a1a1",
                        formatter: function (val) {
                          // Convertir el porcentaje de vuelta a unidades
                          return Math.round((val / 100) * 10);
                        },
                      },
                    },
                  },
                },
                colors: ["#ef4444", "#f87171", "#fca5a5", "#fecaca", "#fee2e2"],
                labels: criticalStock.map((p) => p.name),
                legend: {
                  show: true,
                  floating: true,
                  fontSize: "12px",
                  position: "left",
                  offsetX: 0,
                  offsetY: 10,
                  labels: {
                    colors: "#a1a1a1",
                    useSeriesColors: false,
                  },
                  markers: {
                    size: 0,
                  },
                  formatter: function (seriesName, opts) {
                    return (
                      seriesName +
                      ": " +
                      criticalStock[opts.seriesIndex].stock +
                      " unid."
                    );
                  },
                  itemMargin: {
                    vertical: 3,
                  },
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InicioDashboard;
