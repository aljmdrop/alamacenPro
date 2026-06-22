// ──────────────────────────────────────────────────────────
// AlmacenaPro — versión HTML/CSS/JS vanilla
// ──────────────────────────────────────────────────────────

// ── DATOS MOCK ──
const USERS = [
  { id: 1, email: "admin@almacenapro.cl", password: "1234", role: "admin", name: "Carolina Rojas" },
  { id: 2, email: "operario@almacenapro.cl", password: "1234", role: "operario", name: "Pedro Soto" },
  { id: 3, email: "cliente@empresa.cl", password: "1234", role: "cliente", name: "María González" },
];

const CLIENTES_INIT = [
  { id: 1, rut: "76.123.456-7", nombre: "Distribuidora Norte S.A.", email: "contacto@norte.cl", estado: "Activo", ciudad: "Puerto Montt" },
  { id: 2, rut: "78.987.654-3", nombre: "Importadora Sur Ltda.", email: "info@sur.cl", estado: "Activo", ciudad: "Osorno" },
  { id: 3, rut: "79.111.222-5", nombre: "Logística Patagonia", email: "ops@patagonia.cl", estado: "Inactivo", ciudad: "Puerto Montt" },
];

const ESPACIOS_INIT = [
  { id: 1, codigo: "BOD-A1", sucursal: "Puerto Montt", tipo: "Rack estándar", m2: 50, estado: "Disponible", clienteId: null },
  { id: 2, codigo: "BOD-A2", sucursal: "Puerto Montt", tipo: "Rack refrigerado", m2: 30, estado: "Ocupado", clienteId: 1 },
  { id: 3, codigo: "BOD-B1", sucursal: "Puerto Montt", tipo: "Rack estándar", m2: 80, estado: "Disponible", clienteId: null },
  { id: 4, codigo: "BOD-B2", sucursal: "Osorno", tipo: "Piso abierto", m2: 200, estado: "Ocupado", clienteId: 2 },
  { id: 5, codigo: "BOD-C1", sucursal: "Puerto Montt", tipo: "Rack estándar", m2: 45, estado: "Disponible", clienteId: null },
];

const CONTRATOS_INIT = [
  { id: 1, clienteId: 1, espacioId: 2, fechaInicio: "2026-01-01", fechaFin: "2026-12-31", valorM2: 3500, estado: "Vigente" },
  { id: 2, clienteId: 2, espacioId: 4, fechaInicio: "2026-03-01", fechaFin: "2026-08-31", valorM2: 2800, estado: "Vigente" },
];

const PRODUCTOS_INIT = [
  { id: 1, sku: "PRD-001", nombre: "Aceite de motor 5W30", unidad: "Litros", stockActual: 240, espacioId: 2, clienteId: 1 },
  { id: 2, sku: "PRD-002", nombre: "Filtros de aire HF", unidad: "Unidades", stockActual: 580, espacioId: 2, clienteId: 1 },
  { id: 3, sku: "PRD-003", nombre: "Cajas de cartón 60x40", unidad: "Unidades", stockActual: 1200, espacioId: 4, clienteId: 2 },
];

const MOVIMIENTOS_INIT = [
  { id: 1, tipo: "Entrada", sku: "PRD-001", cantidad: 100, fecha: "2026-06-18", operarioId: 2, rack: "BOD-A2" },
  { id: 2, tipo: "Salida", sku: "PRD-002", cantidad: 20, fecha: "2026-06-19", operarioId: 2, rack: "BOD-A2" },
  { id: 3, tipo: "Entrada", sku: "PRD-003", cantidad: 500, fecha: "2026-06-20", operarioId: 2, rack: "BOD-B2" },
];

const FACTURAS_INIT = [
  { id: 1, contratoId: 1, clienteId: 1, mes: "Mayo 2026", monto: 175000, estado: "Pagada", fecha: "2026-06-01" },
  { id: 2, contratoId: 2, clienteId: 2, mes: "Mayo 2026", monto: 560000, estado: "Pendiente", fecha: "2026-06-01" },
];

// ── NAVEGACIÓN POR ROL ──
const NAV_ADMIN = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "clientes", label: "Clientes", icon: "🏢" },
  { id: "infraestructura", label: "Bodegas", icon: "🏭" },
  { id: "arriendos", label: "Arriendos", icon: "📋" },
  { id: "inventario", label: "Inventario", icon: "📦" },
  { id: "facturacion", label: "Facturación", icon: "💰" },
];
const NAV_OPERARIO = [
  { id: "dashboard", label: "Panel", icon: "📊" },
  { id: "inventario", label: "Inventario", icon: "📦" },
];
const NAV_CLIENTE = [
  { id: "dashboard", label: "Mi Panel", icon: "📊" },
  { id: "arriendos", label: "Mis Contratos", icon: "📋" },
  { id: "facturacion", label: "Mis Facturas", icon: "💰" },
];

// ── ESTADO GLOBAL ──
const state = {
  user: null,
  page: "dashboard",
  clientes: clone(CLIENTES_INIT),
  espacios: clone(ESPACIOS_INIT),
  contratos: clone(CONTRATOS_INIT),
  productos: clone(PRODUCTOS_INIT),
  movimientos: clone(MOVIMIENTOS_INIT),
  facturas: clone(FACTURAS_INIT),
  loginError: "",
  modal: null,        // "clientes" | "arriendos" | "inventario" | null
  modalError: "",
  forms: {
    clientes: { rut: "", nombre: "", email: "", ciudad: "Puerto Montt", estado: "Activo" },
    arriendos: { clienteId: "", espacioId: "", fechaInicio: "", fechaFin: "", valorM2: "3500" },
    inventario: { tipo: "Entrada", sku: "", cantidad: "", rack: "" },
  },
  clientesSearch: "",
  generandoFacturas: false,
};

function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

// ── HELPERS DE FORMATO ──
function money(n) { return "$" + Number(n).toLocaleString("es-CL"); }

function badgeHTML(estado) {
  const map = {
    Activo: ["#16A34A", "#DCFCE7"], Inactivo: ["#475569", "#E2E8F0"],
    Disponible: ["#16A34A", "#DCFCE7"], Ocupado: ["#EA580C", "#FFEDD5"],
    Vigente: ["#16A34A", "#DCFCE7"], Vencido: ["#DC2626", "#FEE2E2"],
    Pagada: ["#16A34A", "#DCFCE7"], Pendiente: ["#EA580C", "#FFEDD5"],
    Entrada: ["#16A34A", "#DCFCE7"], Salida: ["#DC2626", "#FEE2E2"],
  };
  const [c, bg] = map[estado] || ["#475569", "#E2E8F0"];
  return `<span class="badge" style="color:${c};background:${bg}">${escapeHTML(estado)}</span>`;
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function tableHTML(headers, rows) {
  const head = headers.map(h => `<th>${escapeHTML(h)}</th>`).join("");
  const body = rows.length
    ? rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")
    : `<tr class="empty-row"><td colspan="${headers.length}">Sin registros</td></tr>`;
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr>${head}</tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>`;
}

// ── RENDER PRINCIPAL ──
function render() {
  const app = document.getElementById("app");
  if (!state.user) {
    app.innerHTML = renderLogin();
    attachLoginEvents();
    return;
  }

  app.innerHTML = `
    <div class="app-shell">
      ${renderSidebar()}
      <main class="app-main">
        ${renderPage()}
      </main>
    </div>
    ${state.modal ? renderModal() : ""}
  `;
  attachAppEvents();
}

// ── LOGIN ──
function renderLogin() {
  return `
    <div class="login-screen">
      <div class="login-card">
        <div class="login-header">
          <div class="login-logo"><span>AlmacenaPro</span></div>
          <p>Gestión inteligente de bodegas</p>
        </div>
        <div class="field">
          <label>Correo electrónico</label>
          <input id="login-email" type="email" placeholder="usuario@empresa.cl" />
        </div>
        <div class="field">
          <label>Contraseña</label>
          <input id="login-pass" type="password" placeholder="••••••" />
        </div>
        ${state.loginError ? `<p class="login-error">${escapeHTML(state.loginError)}</p>` : ""}
        <button id="login-btn" class="btn btn-primary full">Iniciar sesión</button>
        <div class="login-demo">
          <strong>Demo:</strong><br>
          👔 admin@almacenapro.cl / 1234<br>
          🔧 operario@almacenapro.cl / 1234<br>
          🏢 cliente@empresa.cl / 1234
        </div>
      </div>
    </div>`;
}

function attachLoginEvents() {
  const doLogin = () => {
    const email = document.getElementById("login-email").value;
    const pass = document.getElementById("login-pass").value;
    const user = USERS.find(u => u.email === email && u.password === pass);
    if (user) {
      state.user = user;
      state.page = "dashboard";
      state.loginError = "";
      render();
    } else {
      state.loginError = "Correo o contraseña incorrectos.";
      render();
    }
  };
  document.getElementById("login-btn").addEventListener("click", doLogin);
  document.getElementById("login-pass").addEventListener("keydown", e => { if (e.key === "Enter") doLogin(); });
}

// ── SIDEBAR ──
function renderSidebar() {
  const navs = state.user.role === "admin" ? NAV_ADMIN : state.user.role === "operario" ? NAV_OPERARIO : NAV_CLIENTE;
  const roleLabel = state.user.role === "admin" ? "Administrador" : state.user.role === "operario" ? "Operario" : "Cliente";
  return `
    <div class="sidebar">
      <div class="sidebar-header">
        <div class="sidebar-logo"><span>AlmacenaPro</span></div>
        <div class="sidebar-role">${roleLabel}</div>
        <div class="sidebar-name">${escapeHTML(state.user.name)}</div>
      </div>
      <nav class="sidebar-nav">
        ${navs.map(n => `
          <button class="sidebar-nav-btn ${state.page === n.id ? "active" : ""}" data-nav="${n.id}">
            <span>${n.icon}</span> <span>${n.label}</span>
          </button>`).join("")}
      </nav>
      <button class="sidebar-logout" id="logout-btn">↩ Cerrar sesión</button>
    </div>`;
}

// ── ROUTER ──
function renderPage() {
  switch (state.page) {
    case "dashboard": return renderDashboard();
    case "clientes": return renderClientes();
    case "infraestructura": return renderInfraestructura();
    case "arriendos": return renderArriendos();
    case "inventario": return renderInventario();
    case "facturacion": return renderFacturacion();
    default: return "";
  }
}

// ── DASHBOARD ──
function renderDashboard() {
  const { clientes, espacios, contratos, movimientos, facturas, user } = state;
  const totalEspacios = espacios.length;
  const ocupados = espacios.filter(e => e.estado === "Ocupado").length;
  const pctOcupacion = Math.round((ocupados / totalEspacios) * 100);
  const pendientes = facturas.filter(f => f.estado === "Pendiente").length;
  const montoPendiente = facturas.filter(f => f.estado === "Pendiente").reduce((s, f) => s + f.monto, 0);

  if (user.role === "cliente") {
    const misContratos = contratos.slice(0, 2);
    return `
      <div class="page">
        <h2 class="page-title">Bienvenida, ${escapeHTML(user.name)}</h2>
        <p class="page-subtitle">Panel de cliente — AlmacenaPro</p>
        <div class="cards-row">
          ${statCardHTML("📋", "Contratos activos", misContratos.length)}
          ${statCardHTML("💰", "Facturas pendientes", pendientes, null, "#EA580C")}
        </div>
      </div>`;
  }

  if (user.role === "operario") {
    return `
      <div class="page">
        <h2 class="page-title">Panel Operario</h2>
        <p class="page-subtitle">Movimientos recientes de inventario</p>
        <div class="cards-row">
          ${statCardHTML("📦", "Movimientos hoy", movimientos.length)}
          ${statCardHTML("🏭", "Bodegas asignadas", ocupados)}
        </div>
        <div class="card">
          <h3 class="card-title">Últimos movimientos</h3>
          ${tableHTML(
            ["SKU", "Tipo", "Cantidad", "Rack", "Fecha"],
            movimientos.map(m => [`<span class="mono">${m.sku}</span>`, badgeHTML(m.tipo), m.cantidad, m.rack, m.fecha])
          )}
        </div>
      </div>`;
  }

  // admin
  return `
    <div class="page">
      <h2 class="page-title" style="font-size:22px">Dashboard</h2>
      <p class="page-subtitle">Resumen operacional — AlmacenaPro</p>
      <div class="cards-row">
        ${statCardHTML("🏢", "Clientes activos", clientes.filter(c => c.estado === "Activo").length, `de ${clientes.length} totales`)}
        ${statCardHTML("🏭", "Ocupación bodegas", pctOcupacion + "%", `${ocupados}/${totalEspacios} espacios`, pctOcupacion > 70 ? "#EA580C" : "#16A34A")}
        ${statCardHTML("📋", "Contratos vigentes", contratos.filter(c => c.estado === "Vigente").length)}
        ${statCardHTML("💰", "Por cobrar", "$" + (montoPendiente / 1000).toFixed(0) + "K", `${pendientes} facturas pendientes`, pendientes > 0 ? "#EA580C" : "#16A34A")}
      </div>
      <div class="content-row">
        <div class="card" style="flex:2;min-width:280px">
          <h3 class="card-title">Ocupación por espacio</h3>
          ${espacios.map(e => ocupacionBarHTML(e, clientes)).join("")}
        </div>
        <div class="card" style="flex:1;min-width:220px">
          <h3 class="card-title">Facturas recientes</h3>
          ${facturas.map(f => {
            const cliente = clientes.find(c => c.id === f.clienteId);
            return `
              <div class="factura-item">
                <div>
                  <div class="nombre">${escapeHTML((cliente?.nombre || "—").split(" ")[0])}</div>
                  <div class="mes">${f.mes}</div>
                </div>
                <div style="text-align:right">
                  <div class="monto">${money(f.monto)}</div>
                  ${badgeHTML(f.estado)}
                </div>
              </div>`;
          }).join("")}
        </div>
      </div>
    </div>`;
}

function statCardHTML(icon, label, value, sub, color) {
  return `
    <div class="card stat-card">
      <div class="stat-icon">${icon}</div>
      <div class="stat-value" style="${color ? `color:${color}` : ""}">${value}</div>
      <div class="stat-label">${label}</div>
      ${sub ? `<div class="stat-sub">${sub}</div>` : ""}
    </div>`;
}

function ocupacionBarHTML(espacio, clientes) {
  const cliente = clientes.find(c => c.id === espacio.clienteId);
  const ocupado = espacio.estado === "Ocupado";
  return `
    <div class="ocupacion-item">
      <div class="ocupacion-top">
        <span class="codigo">${espacio.codigo}</span>
        <span class="sucursal">${espacio.sucursal}</span>
      </div>
      <div class="ocupacion-track">
        <div class="ocupacion-fill ${ocupado ? "ocupado" : "disponible"}"></div>
      </div>
      <div class="ocupacion-meta">${ocupado ? `Cliente: ${escapeHTML(cliente?.nombre || "—")}` : "Disponible"}</div>
    </div>`;
}

// ── CLIENTES ──
function renderClientes() {
  const { clientes, clientesSearch } = state;
  const filtrados = clientes.filter(c =>
    c.nombre.toLowerCase().includes(clientesSearch.toLowerCase()) || c.rut.includes(clientesSearch)
  );
  return `
    <div class="page">
      <div class="page-header">
        <div>
          <h2 class="page-title">Clientes</h2>
          <p class="page-subtitle">Empresas registradas en AlmacenaPro</p>
        </div>
        <button class="btn btn-navy" id="btn-nuevo-cliente">+ Nuevo cliente</button>
      </div>
      <div class="card">
        <div class="field search-field">
          <input id="clientes-search" type="text" placeholder="Buscar por nombre o RUT..." value="${escapeHTML(clientesSearch)}" />
        </div>
        ${tableHTML(
          ["RUT", "Empresa", "Email", "Ciudad", "Estado"],
          filtrados.map(c => [c.rut, escapeHTML(c.nombre), c.email, c.ciudad, badgeHTML(c.estado)])
        )}
      </div>
    </div>`;
}

// ── INFRAESTRUCTURA ──
function renderInfraestructura() {
  const { espacios, clientes } = state;
  const sucursales = [...new Set(espacios.map(e => e.sucursal))];
  return `
    <div class="page">
      <h2 class="page-title" style="margin-bottom:4px">Bodegas</h2>
      <p class="page-subtitle" style="margin-bottom:22px">Mapa de espacios por sucursal</p>
      ${sucursales.map(suc => `
        <div class="sucursal-block">
          <h3 class="sucursal-title">📍 ${escapeHTML(suc)}</h3>
          <div class="espacios-grid">
            ${espacios.filter(e => e.sucursal === suc).map(e => {
              const cliente = clientes.find(c => c.id === e.clienteId);
              const ocupado = e.estado === "Ocupado";
              return `
                <div class="espacio-card ${ocupado ? "ocupado" : ""}">
                  <div class="codigo">${e.codigo}</div>
                  <div class="tipo">${e.tipo}</div>
                  <div class="m2">${e.m2} m²</div>
                  ${badgeHTML(e.estado)}
                  ${cliente ? `<div class="cliente">🏢 ${escapeHTML(cliente.nombre.split(" ")[0])}</div>` : ""}
                </div>`;
            }).join("")}
          </div>
        </div>`).join("")}
    </div>`;
}

// ── ARRIENDOS ──
function renderArriendos() {
  const { contratos, clientes, espacios, user } = state;
  return `
    <div class="page">
      <div class="page-header">
        <div>
          <h2 class="page-title">Arriendos</h2>
          <p class="page-subtitle">Contratos de arriendo de espacios</p>
        </div>
        ${user.role === "admin" ? `<button class="btn btn-navy" id="btn-nuevo-contrato">+ Nuevo contrato</button>` : ""}
      </div>
      <div class="card">
        ${tableHTML(
          ["ID", "Cliente", "Espacio", "Desde", "Hasta", "$/m²", "Estado"],
          contratos.map(c => [
            `#${c.id}`,
            escapeHTML(clientes.find(cl => cl.id === c.clienteId)?.nombre || "—"),
            espacios.find(e => e.id === c.espacioId)?.codigo || "—",
            c.fechaInicio, c.fechaFin,
            money(c.valorM2),
            badgeHTML(c.estado)
          ])
        )}
      </div>
    </div>`;
}

// ── INVENTARIO ──
function renderInventario() {
  const { productos, movimientos, espacios } = state;
  return `
    <div class="page">
      <div class="page-header">
        <div>
          <h2 class="page-title">Inventario</h2>
          <p class="page-subtitle">Registro de entradas y salidas de mercadería</p>
        </div>
        <button class="btn btn-navy" id="btn-nuevo-movimiento">📱 Registrar movimiento</button>
      </div>
      <div class="content-row">
        <div class="card" style="flex:2;min-width:300px">
          <h3 class="card-title">Stock actual por producto</h3>
          ${tableHTML(
            ["SKU", "Producto", "Stock", "Rack", "Unidad"],
            productos.map(p => [
              `<span class="mono">${p.sku}</span>`,
              escapeHTML(p.nombre),
              `<span style="font-weight:700;color:${p.stockActual < 50 ? "#DC2626" : "#16A34A"}">${p.stockActual}</span>`,
              espacios.find(e => e.id === p.espacioId)?.codigo || "—",
              p.unidad
            ])
          )}
        </div>
        <div class="card" style="flex:1;min-width:260px">
          <h3 class="card-title">Historial de movimientos</h3>
          ${movimientos.slice(0, 8).map(m => `
            <div class="mov-item">
              <div>
                <span class="sku">${m.sku}</span>
                <span class="rack">${m.rack}</span>
              </div>
              <div class="right">
                <span class="cantidad">${m.tipo === "Entrada" ? "+" : "-"}${m.cantidad}</span>
                ${badgeHTML(m.tipo)}
              </div>
            </div>`).join("")}
        </div>
      </div>
    </div>`;
}

// ── FACTURACIÓN ──
function renderFacturacion() {
  const { facturas, clientes, user } = state;
  return `
    <div class="page">
      <div class="page-header">
        <div>
          <h2 class="page-title">Facturación</h2>
          <p class="page-subtitle">Generación automática de facturas al cierre de mes</p>
        </div>
        ${user.role === "admin" ? `
          <button class="btn btn-navy" id="btn-generar-facturas" style="opacity:${state.generandoFacturas ? .7 : 1}">
            ${state.generandoFacturas ? "⏳ Generando…" : "⚡ Generar facturas del mes"}
          </button>` : ""}
      </div>
      <div class="card">
        ${tableHTML(
          ["#", "Cliente", "Período", "Monto", "Fecha emisión", "Estado", ""],
          facturas.map(f => [
            `F-${String(f.id).slice(-4)}`,
            escapeHTML(clientes.find(c => c.id === f.clienteId)?.nombre || "—"),
            f.mes,
            money(f.monto),
            f.fecha,
            badgeHTML(f.estado),
            f.estado === "Pendiente" && user.role === "admin"
              ? `<button class="btn btn-ghost small" data-marcar-pagada="${f.id}">✓ Marcar pagada</button>`
              : ""
          ])
        )}
      </div>
      <div class="content-row" style="margin-top:20px">
        <div class="card factura-stat">
          <div class="label">Total facturado</div>
          <div class="value">${money(facturas.reduce((s, f) => s + f.monto, 0))}</div>
        </div>
        <div class="card factura-stat">
          <div class="label">Pendiente de cobro</div>
          <div class="value" style="color:#EA580C">${money(facturas.filter(f => f.estado === "Pendiente").reduce((s, f) => s + f.monto, 0))}</div>
        </div>
        <div class="card factura-stat">
          <div class="label">Cobrado este mes</div>
          <div class="value" style="color:#16A34A">${money(facturas.filter(f => f.estado === "Pagada").reduce((s, f) => s + f.monto, 0))}</div>
        </div>
      </div>
    </div>`;
}

// ── MODALES ──
function renderModal() {
  if (state.modal === "clientes") return renderModalCliente();
  if (state.modal === "arriendos") return renderModalArriendo();
  if (state.modal === "inventario") return renderModalInventario();
  return "";
}

function modalShellHTML(title, bodyHTML) {
  return `
    <div class="modal-overlay" id="modal-overlay">
      <div class="modal-box">
        <div class="modal-header">
          <h3>${title}</h3>
          <button class="modal-close" id="modal-close-btn">×</button>
        </div>
        ${bodyHTML}
      </div>
    </div>`;
}

function renderModalCliente() {
  const f = state.forms.clientes;
  const body = `
    <div class="field">
      <label>RUT</label>
      <input id="form-rut" type="text" placeholder="76.123.456-7" value="${escapeHTML(f.rut)}" />
    </div>
    <div class="field">
      <label>Nombre empresa</label>
      <input id="form-nombre" type="text" value="${escapeHTML(f.nombre)}" />
    </div>
    <div class="field">
      <label>Email de contacto</label>
      <input id="form-email" type="email" value="${escapeHTML(f.email)}" />
    </div>
    <div class="field">
      <label>Ciudad</label>
      <input id="form-ciudad" type="text" value="${escapeHTML(f.ciudad)}" />
    </div>
    <div class="field">
      <label>Estado</label>
      <select id="form-estado">
        <option value="Activo" ${f.estado === "Activo" ? "selected" : ""}>Activo</option>
        <option value="Inactivo" ${f.estado === "Inactivo" ? "selected" : ""}>Inactivo</option>
      </select>
    </div>
    <div class="modal-footer" style="margin-top:8px">
      <button class="btn btn-ghost" id="modal-cancel-btn">Cancelar</button>
      <button class="btn btn-navy" id="modal-save-cliente-btn">Guardar</button>
    </div>`;
  return modalShellHTML("Registrar empresa cliente", body);
}

function renderModalArriendo() {
  const f = state.forms.arriendos;
  const clientesActivos = state.clientes.filter(c => c.estado === "Activo");
  const espaciosDisp = state.espacios.filter(e => e.estado === "Disponible");
  const body = `
    <div class="field">
      <label>Cliente *</label>
      <select id="form-clienteId">
        <option value="">Seleccionar…</option>
        ${clientesActivos.map(c => `<option value="${c.id}" ${String(f.clienteId) === String(c.id) ? "selected" : ""}>${escapeHTML(c.nombre)}</option>`).join("")}
      </select>
    </div>
    <div class="field">
      <label>Espacio disponible *</label>
      <select id="form-espacioId">
        <option value="">Seleccionar…</option>
        ${espaciosDisp.map(e => `<option value="${e.id}" ${String(f.espacioId) === String(e.id) ? "selected" : ""}>${e.codigo} — ${e.m2}m² — ${e.sucursal}</option>`).join("")}
      </select>
    </div>
    <div class="field-row">
      <div class="field">
        <label>Fecha inicio *</label>
        <input id="form-fechaInicio" type="date" value="${f.fechaInicio}" />
      </div>
      <div class="field">
        <label>Fecha fin *</label>
        <input id="form-fechaFin" type="date" value="${f.fechaFin}" />
      </div>
    </div>
    <div class="field">
      <label>Valor por m² (CLP)</label>
      <input id="form-valorM2" type="number" value="${escapeHTML(f.valorM2)}" />
    </div>
    ${state.modalError ? `<p class="modal-error">${escapeHTML(state.modalError)}</p>` : ""}
    <div class="modal-footer">
      <button class="btn btn-ghost" id="modal-cancel-btn">Cancelar</button>
      <button class="btn btn-navy" id="modal-save-contrato-btn">Crear contrato</button>
    </div>`;
  return modalShellHTML("Crear contrato de arriendo", body);
}

function renderModalInventario() {
  const f = state.forms.inventario;
  const body = `
    <div class="field">
      <label>Tipo de movimiento</label>
      <select id="form-tipo">
        <option value="Entrada" ${f.tipo === "Entrada" ? "selected" : ""}>📥 Entrada de mercadería</option>
        <option value="Salida" ${f.tipo === "Salida" ? "selected" : ""}>📤 Salida de mercadería</option>
      </select>
    </div>
    <div class="field">
      <label>SKU del producto</label>
      <input id="form-sku" type="text" placeholder="PRD-001" value="${escapeHTML(f.sku)}" />
    </div>
    <div class="field">
      <label>Cantidad</label>
      <input id="form-cantidad" type="number" value="${escapeHTML(f.cantidad)}" />
    </div>
    <div class="field">
      <label>Código de rack (opcional)</label>
      <input id="form-rack" type="text" placeholder="BOD-A2" value="${escapeHTML(f.rack)}" />
    </div>
    ${state.modalError ? `<p class="modal-error">${escapeHTML(state.modalError)}</p>` : ""}
    <div class="modal-hint">SKUs disponibles: PRD-001, PRD-002, PRD-003</div>
    <div class="modal-footer">
      <button class="btn btn-ghost" id="modal-cancel-btn">Cancelar</button>
      <button class="btn btn-navy" id="modal-save-movimiento-btn">Confirmar</button>
    </div>`;
  return modalShellHTML("Registrar movimiento de inventario", body);
}

// ── EVENTOS DE LA APP ──
function attachAppEvents() {
  // Navegación
  document.querySelectorAll(".sidebar-nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.page = btn.dataset.nav;
      render();
    });
  });

  // Logout
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) logoutBtn.addEventListener("click", () => {
    state.user = null;
    state.page = "dashboard";
    render();
  });

  // Buscador clientes
  const search = document.getElementById("clientes-search");
  if (search) search.addEventListener("input", () => {
    state.clientesSearch = search.value;
    render();
    // mantener foco y cursor tras re-render
    const newSearch = document.getElementById("clientes-search");
    if (newSearch) {
      newSearch.focus();
      newSearch.setSelectionRange(newSearch.value.length, newSearch.value.length);
    }
  });

  // Abrir modales
  const btnNuevoCliente = document.getElementById("btn-nuevo-cliente");
  if (btnNuevoCliente) btnNuevoCliente.addEventListener("click", () => {
    state.modal = "clientes";
    state.modalError = "";
    render();
  });

  const btnNuevoContrato = document.getElementById("btn-nuevo-contrato");
  if (btnNuevoContrato) btnNuevoContrato.addEventListener("click", () => {
    state.modal = "arriendos";
    state.modalError = "";
    render();
  });

  const btnNuevoMovimiento = document.getElementById("btn-nuevo-movimiento");
  if (btnNuevoMovimiento) btnNuevoMovimiento.addEventListener("click", () => {
    state.modal = "inventario";
    state.modalError = "";
    render();
  });

  // Generar facturas
  const btnGenerar = document.getElementById("btn-generar-facturas");
  if (btnGenerar) btnGenerar.addEventListener("click", generarFacturas);

  // Marcar pagada
  document.querySelectorAll("[data-marcar-pagada]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.marcarPagada);
      state.facturas = state.facturas.map(f => f.id === id ? { ...f, estado: "Pagada" } : f);
      render();
    });
  });

  // Eventos del modal (si está abierto)
  attachModalEvents();
}

function attachModalEvents() {
  const overlay = document.getElementById("modal-overlay");
  if (!overlay) return;

  const closeModal = () => {
    state.modal = null;
    state.modalError = "";
    render();
  };

  document.getElementById("modal-close-btn").addEventListener("click", closeModal);
  document.getElementById("modal-cancel-btn").addEventListener("click", closeModal);
  overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });

  if (state.modal === "clientes") {
    document.getElementById("modal-save-cliente-btn").addEventListener("click", guardarCliente);
  } else if (state.modal === "arriendos") {
    document.getElementById("modal-save-contrato-btn").addEventListener("click", guardarContrato);
  } else if (state.modal === "inventario") {
    document.getElementById("modal-save-movimiento-btn").addEventListener("click", registrarMovimiento);
  }
}

// ── ACCIONES: CLIENTES ──
function guardarCliente() {
  const rut = document.getElementById("form-rut").value.trim();
  const nombre = document.getElementById("form-nombre").value.trim();
  const email = document.getElementById("form-email").value.trim();
  const ciudad = document.getElementById("form-ciudad").value.trim();
  const estado = document.getElementById("form-estado").value;

  if (!rut || !nombre) return;

  state.clientes.push({ id: Date.now(), rut, nombre, email, ciudad, estado });
  state.modal = null;
  state.forms.clientes = { rut: "", nombre: "", email: "", ciudad: "Puerto Montt", estado: "Activo" };
  render();
}

// ── ACCIONES: ARRIENDOS ──
function guardarContrato() {
  const clienteId = document.getElementById("form-clienteId").value;
  const espacioId = document.getElementById("form-espacioId").value;
  const fechaInicio = document.getElementById("form-fechaInicio").value;
  const fechaFin = document.getElementById("form-fechaFin").value;
  const valorM2 = document.getElementById("form-valorM2").value;

  if (!clienteId || !espacioId || !fechaInicio || !fechaFin) {
    state.modalError = "Completa todos los campos obligatorios.";
    render();
    return;
  }

  const nuevo = {
    id: Date.now(),
    clienteId: +clienteId,
    espacioId: +espacioId,
    fechaInicio, fechaFin,
    valorM2: +valorM2,
    estado: "Vigente",
  };
  state.contratos.push(nuevo);
  state.espacios = state.espacios.map(e => e.id === +espacioId ? { ...e, estado: "Ocupado", clienteId: +clienteId } : e);
  state.modal = null;
  state.modalError = "";
  state.forms.arriendos = { clienteId: "", espacioId: "", fechaInicio: "", fechaFin: "", valorM2: "3500" };
  render();
}

// ── ACCIONES: INVENTARIO ──
function registrarMovimiento() {
  const tipo = document.getElementById("form-tipo").value;
  const sku = document.getElementById("form-sku").value.trim();
  const cantidad = document.getElementById("form-cantidad").value;
  const rack = document.getElementById("form-rack").value.trim();

  const producto = state.productos.find(p => p.sku === sku);
  if (!producto) { state.modalError = "SKU no encontrado. Verifica el código."; render(); return; }
  if (!cantidad || isNaN(+cantidad) || +cantidad <= 0) { state.modalError = "Cantidad inválida."; render(); return; }
  if (tipo === "Salida" && +cantidad > producto.stockActual) { state.modalError = "Stock insuficiente para la salida."; render(); return; }

  const delta = tipo === "Entrada" ? +cantidad : -cantidad;
  state.productos = state.productos.map(p => p.sku === sku ? { ...p, stockActual: p.stockActual + delta } : p);

  const nuevo = {
    id: Date.now(),
    tipo, sku,
    cantidad: +cantidad,
    fecha: new Date().toISOString().split("T")[0],
    operarioId: state.user.id,
    rack: rack || producto.espacioId,
  };
  state.movimientos.unshift(nuevo);
  state.modal = null;
  state.modalError = "";
  state.forms.inventario = { tipo: "Entrada", sku: "", cantidad: "", rack: "" };
  render();
}

// ── ACCIONES: FACTURACIÓN ──
function generarFacturas() {
  state.generandoFacturas = true;
  render();
  setTimeout(() => {
    const nuevas = state.contratos
      .filter(c => c.estado === "Vigente")
      .filter(c => !state.facturas.find(f => f.contratoId === c.id && f.mes === "Junio 2026"))
      .map(c => {
        const espacio = state.espacios.find(e => e.id === c.espacioId);
        const monto = espacio ? espacio.m2 * c.valorM2 : 0;
        return {
          id: Date.now() + c.id,
          contratoId: c.id,
          clienteId: c.clienteId,
          mes: "Junio 2026",
          monto,
          estado: "Pendiente",
          fecha: new Date().toISOString().split("T")[0],
        };
      });
    state.facturas = [...state.facturas, ...nuevas];
    state.generandoFacturas = false;
    render();
  }, 1200);
}

// ── INICIO ──
render();
