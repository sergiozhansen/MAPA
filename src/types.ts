export interface TaskItem {
  id: string;
  area: 'Marketing' | 'Ventas' | 'Atención al Cliente' | 'Administración' | 'Operaciones' | 'Uso personal';
  name: string;
  frequency: number; // Veces por semana
  minutesPerTime: number; // Minutos por ejecución
  responsible: string; // Dueño, Equipo, Admin
  pain: number; // Dolor 1-5 (Nivel de molestia o fricción)
  automatizable: boolean;
  hourlyValue: number; // Valor de la hora de trabajo
  templateUrl?: string; // Flujo validado del catálogo, si la tarea proviene de un template
  personsInvolved?: number; // Número de personas involucradas
  minutesAfterAutomation?: number; // Minutos después de automatizar (habitualmente 0)
  
  // Priorización (Sección 4: 1 a 5)
  impactScore?: number;    // ¿Cuánto tiempo o dinero recupera?
  frequencyScore?: number; // ¿Cuántas veces se repite?
  painScore?: number;      // ¿Cuánto estrés o fricción genera?
  facilityScore?: number;  // ¿Se puede probar con herramientas simples?
  riskScore?: number;      // ¿Qué pasa si falla? (Menor riesgo = mayor puntaje)
  priorityTotal?: number;  // Suma de los anteriores (5-25)
  
  // Detalle del primer paso
  firstStep?: string;
  createdAt: string;
}

export interface ProcessFlow {
  area: string;
  entrada: string;
  pasosRepetitivos: string;
  decisiones: string;
  salida: string;
  seguimiento: string;
  isCompleted: boolean;
  subprocesos?: SubprocesoItem[];
}

export interface SubprocesoItem {
  id: string;
  nombre: string;
  descripcion?: string;
  dependenciaProceso?: string; // Proceso o área del cual depende
  actividades: ActividadItem[];
}

export interface ActividadItem {
  id: string;
  nombre: string;
  tipo: 'manual' | 'semiautomatica' | 'automatizada';
  tiempoMinutos: number;
  responsable: string;
  frecuencia: 'diaria' | 'semanal';
}

export interface PilotFlow {
  taskId: string;
  taskName: string;
  disparador: string;
  entradaData: string;
  regla: string;
  salidaData: string;
  control: string;
  isVerified: boolean;
}

export interface WeeklyChecklist {
  week1: { registered15: boolean; durationEstimated: boolean; painMarked: boolean; total20: boolean };
  week2: { ventasMapeado: boolean; clienteMapeado: boolean; adminMapeado: boolean; bottlenecksFound: boolean };
  week3: { calculatedReturn: boolean; scoredFacility: boolean; pilotChosen: boolean };
  week4: { flowDesigned: boolean; flowTested: boolean; savingsMeasured: boolean };
}

export interface FinalChecklist {
  procesoClaro: boolean;
  tareaRepetitiva: boolean;
  datosDisponibles: boolean;
  reglasSimples: boolean;
  riesgoControlado: boolean;
  roiEvidente: boolean;
  responsableDefinido: boolean;
}

export interface SystemAlert {
  id: string;
  type: 'success' | 'warning' | 'info' | 'error';
  message: string;
  timestamp: string;
  stage: 'M' | 'A' | 'P' | 'A_FLUX' | 'GENERAL';
  read: boolean;
}

export type UserRole = 'Administrador' | 'Cliente' | 'Colaborador';

export interface UserProfileConfig {
  id: string;
  name: UserRole;
  description: string;
  features: {
    dashboard: boolean;          // Acceso a Reportes y Estadísticas
    mapear: boolean;             // Registrar e inventariar tareas
    analizar: boolean;           // Mapa de Procesos y Subprocesos
    priorizar: boolean;          // Evaluación Matriz MAPA IA e IA recomendación
    automatizar: boolean;        // Automatizar Flujo Piloto y Plan 30 Días
    catalogo: boolean;           // Ver Catálogo Ampliado de Automatizaciones
    configurarUsuarios: boolean; // Permiso para ajustar perfiles y permisos
  };
}

export interface PermissionLog {
  id: string;
  timestamp: string;      // ISO string
  modifiedBy: string;     // Quién realizó la modificación
  details: string;        // Detalle de la modificación
}

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
  createdAt: string;
  permissionLogs?: PermissionLog[];
}

export interface ClientInstance {
  id: string;
  tipoCliente: 'individual' | 'empresa';
  pais: string;
  codigoTelefono: string;
  tipoDocumentoLabel: string;
  documentoIdentidad: string;     // RUT, DNI, etc. del representante o profesional
  documentoEmpresa?: string;      // RUT Empresa, CUIT, NIF, etc. si aplica
  nombreCliente: string;          // Nombre completo, Razón Social o Profesional
  direccion: string;
  emailAdmin: string;
  telefono: string;               // Completo con código
  createdAt: string;
  databaseSchemaId: string;       // ID de base de datos aislada generado
}

