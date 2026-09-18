# Supply App

Sistema de gestión de inventario y ventas desarrollado para centralizar la administración de productos, clientes, proveedores, categorías, usuarios y operaciones de venta desde una interfaz web.

El proyecto fue diseñado con un enfoque en la organización de procesos administrativos y en una experiencia de usuario clara, permitiendo consultar, registrar, editar y gestionar la información desde diferentes módulos.

<img width="1919" height="1079" alt="Captura de pantalla 2025-11-28 194842" src="https://github.com/user-attachments/assets/3a7cc9cf-e9eb-4a50-8d55-a516334fbb87" />


## Características principales

### Dashboard

Panel principal para visualizar información general del sistema y acceder rápidamente a los diferentes módulos de gestión.
<img width="1920" height="1080" alt="Captura de pantalla (116)" src="https://github.com/user-attachments/assets/55316568-4956-416b-bb78-eeac639ef4e3" />


### Gestión de productos
<img width="1918" height="1053" alt="Captura de pantalla 2025-11-28 194234" src="https://github.com/user-attachments/assets/fc088491-da48-4a23-a615-de3e70d225a4" />


Módulo para administrar los productos registrados dentro del sistema, permitiendo organizar y consultar la información necesaria para el control del inventario.

Incluye funcionalidades para:

- Consultar productos.
- Registrar nuevos productos.
- Editar información existente.
- Gestionar el estado de los registros.
- Buscar y filtrar información.


### Clientes
<img width="1920" height="1080" alt="Captura de pantalla (112)" src="https://github.com/user-attachments/assets/82a61f98-4c45-40e7-b26a-67dd7f103dd8" />


Administración de clientes mediante una interfaz de tabla con herramientas de búsqueda y filtrado.

Permite:

- Registrar clientes.
- Editar su información.
- Buscar por nombre, teléfono o correo electrónico.
- Filtrar clientes por estado.
- Desactivar y reactivar registros.


### Proveedores

Módulo destinado a gestionar los proveedores asociados al inventario y mantener organizada su información dentro del sistema.

<img width="1920" height="1080" alt="Captura de pantalla (114)" src="https://github.com/user-attachments/assets/b0f181fe-f7c0-4880-b199-23d85f7f7424" />



### Categorías

Gestión de categorías para mantener los productos organizados y facilitar la administración del inventario.

<img width="1919" height="1079" alt="Captura de pantalla 2025-11-28 194515" src="https://github.com/user-attachments/assets/05b5041e-3bc5-4fef-9e05-383aad96697e" />


### Ventas

Sección destinada a consultar y gestionar las ventas registradas dentro del sistema.

<img width="1920" height="1080" alt="Captura de pantalla (109)" src="https://github.com/user-attachments/assets/16e92776-4dfa-4540-b8d3-201a9aa5c371" />
<img width="1919" height="1079" alt="Captura de pantalla 2025-11-28 194140" src="https://github.com/user-attachments/assets/2ba44b23-337a-4ccd-9805-4957d5d09162" />
<img width="1919" height="964" alt="Captura de pantalla 2025-11-26 222548" src="https://github.com/user-attachments/assets/43fd6760-6fc7-40a4-8d7c-a347f9fa114c" />
<img width="1914" height="968" alt="Captura de pantalla 2025-11-26 222530" src="https://github.com/user-attachments/assets/959da473-089a-4b7d-88eb-f38b9859c538" />



### Usuarios

Módulo para la administración de los usuarios que utilizan el sistema.

<img width="1919" height="960" alt="Captura de pantalla 2025-11-28 193640" src="https://github.com/user-attachments/assets/76b90344-1f56-4502-863d-58a8dd259ec4" />


## UI/UX

La interfaz fue desarrollada buscando mantener una experiencia consistente entre todos los módulos.

El sistema utiliza componentes reutilizables para tablas, formularios, modales, filtros, navegación y acciones, manteniendo un mismo lenguaje visual a lo largo de la aplicación.

Entre los elementos de UX implementados se encuentran:

- Navegación lateral.
- Tablas con scroll.
- Búsqueda dinámica.
- Filtros por diferentes campos.
- Estados visuales para registros activos e inactivos.
- Modales para creación y edición.
- Modales de confirmación para acciones importantes.
- Tema claro y oscuro.
- Diseño responsive.

## Tecnologías

### Frontend

- React
- Vite
- JavaScript
- React Router
- Tailwind CSS
- Lucide React

### Arquitectura

La aplicación está organizada mediante componentes reutilizables y páginas independientes para cada módulo.

```text
src/
├── components/
│   ├── customers/
│   ├── Navbar
│   ├── RouteSection
│   ├── NameSection
│   ├── inputs
│   └── modals
│
├── pages/
│   ├── Auth/
│   ├── Dashboard/
│   ├── Productos/
│   ├── Usuarios/
│   ├── Caja/
│   ├── Categorias/
│   ├── Proveedores/
│   ├── Clientes/
│   └── Ventas/
│
└── App.jsx
```

## Módulos

| Módulo | Función |
|---|---|
| Dashboard | Vista general del sistema |
| Productos | Gestión del inventario |
| Categorías | Organización de productos |
| Clientes | Administración de clientes |
| Proveedores | Administración de proveedores |
| Caja | Registro de operaciones de venta |
| Ventas | Consulta y gestión de ventas |
| Usuarios | Administración de usuarios |
| Autenticación | Control de acceso a las rutas del sistema |

## Ejecución local

Clona el repositorio:

```bash
git clone https://github.com/erickwc/supply-app.git
```

Entra al proyecto:

```bash
cd supply-app
```

Instala las dependencias:

```bash
npm install
```

Ejecuta el entorno de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en la dirección indicada por Vite, normalmente:

```text
http://localhost:5173
```

## Objetivo del proyecto

Supply App fue desarrollado como una solución para aplicar conceptos de desarrollo frontend, organización de módulos administrativos y diseño de interfaces orientadas a sistemas de gestión.

El proyecto combina lógica CRUD, navegación mediante rutas, componentes reutilizables, filtrado de información y diseño UI/UX dentro de una misma aplicación.

## Autor

**Erick Cáceres**

Full Stack .NET Developer & UI/UX Designer

- GitHub: `@erickwc`
