/**
 * Spanish copy for the dashboard UI (code stays English; user-facing strings here).
 */
export const uiLabels = {
  appTitle: "Monitoreo de microservicios",
  subtitle: "Proxy de auditoría · métricas en tiempo casi real",
  lastSync: "Última sincronización",
  servicesSection: "Microservicios",
  metricsSection: "Rendimiento y errores",
  logsSection: "Registro del proxy",
  logsDescription:
    "Últimas operaciones interceptadas por el proxy de monitoreo (auditoría simulada).",
  noLogs: "Aún no hay entradas. Invoca operaciones en el backend para generar tráfico.",
  loading: "Cargando métricas…",
  errorLoad: "No se pudieron obtener las métricas. ¿Está el backend en ejecución?",
  calls: "Llamadas",
  avgLatency: "Latencia media",
  lastLatency: "Última latencia",
  errors: "Errores",
  health: "Estado",
  healthHealthy: "Saludable",
  healthDegraded: "Degradado",
  healthIdle: "Sin tráfico",
  inventory: "Inventario",
  orders: "Pedidos",
  payments: "Pagos",
  timestamp: "Marca de tiempo",
  operation: "Operación",
  service: "Servicio",
  latency: "Latencia",
  refreshHint: "Los datos se actualizan automáticamente cada pocos segundos.",
  invokeOp: "Simular Operación",
  invoking: "Procesando...",
} as const;

