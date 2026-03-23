# 💈 BarberControl Pro - Sistema de Gestión para Barberías

Sistema web integral diseñado para la administración eficiente de barberías, permitiendo el control de clientes, programas de fidelización (puntos/cortes gratis) y gestión de flujo de caja en tiempo real.

Este proyecto fue desarrollado como parte de mis prácticas de desarrollo web en el **Instituto Tecnológico de Culiacán**.

---

##  Características Principales

* ** Acceso Seguro:** Sistema de login mediante PIN de seguridad para proteger los datos financieros.
* ** Control de Clientes:** Registro detallado de clientes con seguimiento automático de cortes (7mo corte gratis).
* ** Gestión de Caja Dinámica:** Registro de ingresos y egresos vinculados a una base de datos en tiempo real.
* ** Dashboard de Metas:** Visualización de ganancias netas mensuales y barra de progreso hacia metas de ventas.
* ** Multi-método de Pago:** Soporte para transacciones en efectivo y tarjeta.
* ** Corte de Caja:** Resumen diario detallado con desglose de métodos de pago y ganancia neta.

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** HTML5, CSS3 (Custom Styles), **Bootstrap 5.3** (Diseño Responsivo).
* **Backend & DB:** **Supabase** (PostgreSQL as a Service).
* **Visualización:** Chart.js para gráficas de actividad.
* **Iconografía:** Bootstrap Icons.

---
LINK:https://jesusmontya.github.io/barber-360-admin/

## 📂 Estructura del Proyecto

```text
├── index.html          # Página de Login (Acceso principal)
├── dashboard.html      # Panel principal y registro de clientes
├── caja.html           # Módulo de finanzas y corte de caja
├── style.css           # Estilos personalizados y diseño minimalista
└── README.md           # Documentación del proyecto

1. Tabla clientes

id: UUID / Serial

nombre: Text

apellido: Text

telefono: Text

cortes_acumulados: Int (Default: 0)

2. Tabla caja

id: UUID / Serial

tipo: Text (ingreso/egreso)

concepto: Text

monto: Decimal

metodo_pago: Text

creado_en: Timestamptz (Default: now())

👤 Autor
Jesus Montoya 📍 Culiacán, Sinaloa, México

🎓 Estudiante de Ingeniería en Sistemas - Instituto Tecnológico de Culiacán

📝 Licencia
Este proyecto es para fines educativos y portafolio personal.

