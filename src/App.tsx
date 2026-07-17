import React, { useState, useEffect } from 'react';
import { TaskItem, ProcessFlow, WeeklyChecklist, FinalChecklist, PilotFlow, UserRole, UserProfileConfig, ManagedUser, ClientInstance } from './types';
import { useFirebaseSync } from './lib/useFirebaseSync';
import AuditoriaExpress from './components/AuditoriaExpress';
import MapaProcesos from './components/MapaProcesos';
import PriorizacionIA from './components/PriorizacionIA';
import AutomatizarFlujo from './components/AutomatizarFlujo';
import CatalogoAutomatizaciones from './components/CatalogoAutomatizaciones';
import ReportesEstadisticos from './components/ReportesEstadisticos';
import AlertasTrazabilidad from './components/AlertasTrazabilidad';
import GestionUsuarios from './components/GestionUsuarios';
import AsistenteOnboarding from './components/AsistenteOnboarding';
import ManualUsuario from './components/ManualUsuario';
import { CatalogItem } from './data/catalogo';
import { 
  LayoutDashboard, 
  Map, 
  GitCommit, 
  Zap, 
  ArrowUpRight, 
  ListOrdered, 
  Download, 
  BookOpen,
  Upload, 
  RotateCcw,
  Sparkles,
  Lock,
  ShieldCheck,
  Users,
  UserPlus,
  KeyRound,
  ShieldAlert
} from 'lucide-react';

// Preseeded data mirroring the exact examples in Section 1 of the PDF
const PRESEEDED_TASKS: TaskItem[] = [
  {
    id: 'T-01',
    area: 'Ventas',
    name: 'Responder consultas similares',
    frequency: 5,
    minutesPerTime: 45,
    responsible: 'Dueño',
    pain: 5,
    automatizable: true,
    hourlyValue: 25,
    impactScore: 5,
    frequencyScore: 5,
    painScore: 5,
    facilityScore: 4,
    riskScore: 4,
    priorityTotal: 23,
    createdAt: new Date().toISOString()
  },
  {
    id: 'T-02',
    area: 'Ventas',
    name: 'Enviar propuesta estándar',
    frequency: 1,
    minutesPerTime: 60,
    responsible: 'Dueño',
    pain: 4,
    automatizable: true,
    hourlyValue: 25,
    impactScore: 4,
    frequencyScore: 2,
    painScore: 4,
    facilityScore: 3,
    riskScore: 3,
    priorityTotal: 16,
    createdAt: new Date().toISOString()
  },
  {
    id: 'T-03',
    area: 'Administración',
    name: 'Ordenar documentos de clientes',
    frequency: 5,
    minutesPerTime: 30,
    responsible: 'Admin',
    pain: 3,
    automatizable: true,
    hourlyValue: 15,
    impactScore: 3,
    frequencyScore: 5,
    painScore: 3,
    facilityScore: 4,
    riskScore: 5,
    priorityTotal: 20,
    createdAt: new Date().toISOString()
  },
  {
    id: 'T-04',
    area: 'Ventas',
    name: 'Actualizar planilla de seguimiento',
    frequency: 5,
    minutesPerTime: 20,
    responsible: 'Dueño',
    pain: 4,
    automatizable: true,
    hourlyValue: 25,
    impactScore: 4,
    frequencyScore: 5,
    painScore: 4,
    facilityScore: 4,
    riskScore: 5,
    priorityTotal: 22,
    createdAt: new Date().toISOString()
  },
  {
    id: 'T-05',
    area: 'Marketing',
    name: 'Reunión estratégica con cliente',
    frequency: 1,
    minutesPerTime: 90,
    responsible: 'Dueño',
    pain: 2,
    automatizable: false,
    hourlyValue: 50,
    priorityTotal: 0,
    createdAt: new Date().toISOString()
  }
];

const PRESEEDED_FLOWS: ProcessFlow[] = [
  {
    area: 'Ventas',
    entrada: 'Formulario de contacto de la web / email de consulta comercial.',
    pasosRepetitivos: 'Copiar datos, redactar propuesta base en Word, exportar a PDF.',
    decisiones: '¿El servicio requerido califica como especializado o estándar?',
    salida: 'Folleto PDF de cotización adjunto enviado por correo.',
    seguimiento: 'Revisar si responde en 3 días. Si no, mandar email manual de seguimiento.',
    isCompleted: true
  },
  {
    area: 'Atención al Cliente',
    entrada: 'Llegan dudas frecuentes sobre el mismo tema por el chat de la web.',
    pasosRepetitivos: 'Copiar y pegar plantillas de respuesta desde un blog de notas.',
    decisiones: '¿Es un problema técnico avanzado? En raras ocasiones.',
    salida: 'Respuesta rápida de soporte enviada al cliente.',
    seguimiento: 'Cerrar el ticket de soporte.',
    isCompleted: true
  },
  {
    area: 'Administración',
    entrada: 'Llegan las facturas de proveedores al correo de cobros.',
    pasosRepetitivos: 'Revisar montos contra la cotización física y anotarlo en Google Sheets.',
    decisiones: '¿El monto total cargado coincide con lo pactado inicialmente?',
    salida: 'Factura archivada y hoja de cálculo actualizada.',
    seguimiento: 'Notificar al dueño para que realice el pago manual de fin de mes.',
    isCompleted: true
  }
];

const INITIAL_WEEKLY_CHECKLIST: WeeklyChecklist = {
  week1: { registered15: false, durationEstimated: false, painMarked: false, total20: false },
  week2: { ventasMapeado: false, clienteMapeado: false, adminMapeado: false, bottlenecksFound: false },
  week3: { calculatedReturn: false, scoredFacility: false, pilotChosen: false },
  week4: { flowDesigned: false, flowTested: false, savingsMeasured: false }
};

const INITIAL_FINAL_CHECKLIST: FinalChecklist = {
  procesoClaro: false,
  tareaRepetitiva: false,
  datosDisponibles: false,
  reglasSimples: false,
  riesgoControlado: false,
  roiEvidente: false,
  responsableDefinido: false
};

const DEFAULT_PROFILES: UserProfileConfig[] = [
  {
    id: 'admin',
    name: 'Administrador',
    description: 'Acceso total y administración de permisos del sistema.',
    features: { dashboard: true, mapear: true, analizar: true, priorizar: true, automatizar: true, catalogo: true, configurarUsuarios: true }
  },
  {
    id: 'colaborador',
    name: 'Colaborador',
    description: 'Permiso para auditar, mapear procesos, priorizar y diseñar pilotos de automatización.',
    features: { dashboard: true, mapear: true, analizar: true, priorizar: true, automatizar: true, catalogo: true, configurarUsuarios: false }
  },
  {
    id: 'cliente',
    name: 'Cliente',
    description: 'Acceso de visualización de dashboard, estadísticas y catálogo de plantillas.',
    features: { dashboard: true, mapear: false, analizar: false, priorizar: false, automatizar: false, catalogo: true, configurarUsuarios: false }
  }
];

const DEFAULT_USERS: ManagedUser[] = [
  { 
    id: 'U-01', 
    name: 'Sergio Hansen', 
    email: 'sergiozhansen@gmail.com', 
    role: 'Administrador', 
    active: true, 
    createdAt: '2026-01-10T12:00:00Z',
    permissionLogs: [
      { id: 'L-101', timestamp: '2026-06-01T10:00:00Z', modifiedBy: 'Sistema (Propietario)', details: 'Soporte principal activado para Sergio Hansen.' },
      { id: 'L-102', timestamp: '2026-06-18T05:10:00Z', modifiedBy: 'Sergio Hansen (Admin)', details: 'Verificación de accesos generales y validación de seguridad de datos.' }
    ]
  },
  { 
    id: 'U-02', 
    name: 'Ana Gómez', 
    email: 'ana.gomez@empresa.com', 
    role: 'Colaborador', 
    active: true, 
    createdAt: '2026-03-15T09:30:00Z',
    permissionLogs: [
      { id: 'L-201', timestamp: '2026-03-15T09:30:00Z', modifiedBy: 'Sergio Hansen (Admin)', details: 'Creación de cuenta con rol inicial de Colaborador.' },
      { id: 'L-202', timestamp: '2026-04-10T11:20:00Z', modifiedBy: 'Sergio Hansen (Admin)', details: 'Habilitación de acceso extendido a subprocesos mapeados.' },
      { id: 'L-203', timestamp: '2026-05-15T10:15:00Z', modifiedBy: 'Sergio Hansen (Admin)', details: 'Actualización automática del módulo de flujos n8n.' }
    ]
  },
  { 
    id: 'U-03', 
    name: 'Carlos Mendoza', 
    email: 'carlos.m@cliente.com', 
    role: 'Cliente', 
    active: true, 
    createdAt: '2026-05-20T14:45:00Z',
    permissionLogs: [
      { id: 'L-301', timestamp: '2026-05-20T14:45:00Z', modifiedBy: 'Sergio Hansen (Admin)', details: 'Registro inicial como Cliente.' },
      { id: 'L-302', timestamp: '2026-06-02T16:40:00Z', modifiedBy: 'Sergio Hansen (Admin)', details: 'Habilitación de acceso a la sección de Reportes ROI.' }
    ]
  },
  { 
    id: 'U-04', 
    name: 'Laura Peralta', 
    email: 'laura.p@colaborador.com', 
    role: 'Colaborador', 
    active: false, 
    createdAt: '2026-06-01T11:15:00Z',
    permissionLogs: [
      { id: 'L-401', timestamp: '2026-06-01T11:15:00Z', modifiedBy: 'Sergio Hansen (Admin)', details: 'Creación del perfil de Colaborador.' },
      { id: 'L-402', timestamp: '2026-06-10T14:22:00Z', modifiedBy: 'Sergio Hansen (Admin)', details: 'Desactivación temporal de cuenta (Inactivo).' }
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'mapear' | 'analizar' | 'priorizar' | 'automatizar' | 'catalogo' | 'usuarios' | 'manual'>('mapear');

  // Core Application States
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [flows, setFlows] = useState<ProcessFlow[]>([]);
  const [weeklyChecklist, setWeeklyChecklist] = useState<WeeklyChecklist>(INITIAL_WEEKLY_CHECKLIST);
  const [finalChecklist, setFinalChecklist] = useState<FinalChecklist>(INITIAL_FINAL_CHECKLIST);
  const [pilotTaskId, setPilotTaskId] = useState<string>('');
  const [pilotFlow, setPilotFlow] = useState<PilotFlow | null>(null);

  // Layout choice states: scope and subtab under 1. Mapear
  const [tipoMapeo, setTipoMapeo] = useState<'individual' | 'empresa'>(() => {
    return (localStorage.getItem('mapa_tipo_mapeo') as 'individual' | 'empresa') || 'individual';
  });
  const [subTabMapear, setSubTabMapear] = useState<'seccion1' | 'seccion2'>('seccion1');

  // Synchronize state mapping scope to local storage
  useEffect(() => {
    localStorage.setItem('mapa_tipo_mapeo', tipoMapeo);
  }, [tipoMapeo]);

  // Onboarding Instance States
  const [savedInstances, setSavedInstances] = useState<ClientInstance[]>([]);
  const [activeInstance, setActiveInstance] = useState<ClientInstance | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [showAuthOptions, setShowAuthOptions] = useState(false);
  const [onboardingPageOpen, setOnboardingPageOpen] = useState(false);

  // Profiles & Users Management States
  const [profiles, setProfiles] = useState<UserProfileConfig[]>(DEFAULT_PROFILES);
  const [users, setUsers] = useState<ManagedUser[]>(DEFAULT_USERS);
  const [simulatedRole, setSimulatedRole] = useState<UserRole>('Administrador');

  // Initialize Custom Sync Hook
  const fbSync = useFirebaseSync(
    setTasks,
    setFlows,
    setWeeklyChecklist,
    setFinalChecklist,
    setPilotTaskId,
    setPilotFlow,
    tasks,
    flows,
    weeklyChecklist,
    finalChecklist,
    pilotTaskId,
    pilotFlow,
    PRESEEDED_TASKS,
    PRESEEDED_FLOWS
  );

  // Load from LocalStorage or pre-seed initial states (For offline/non-authenticated sessions)
  useEffect(() => {
    if (fbSync.user) return; // Managed by Firebase subscription when authenticated

    try {
      const storedTasks = localStorage.getItem('mapa_tasks');
      const storedFlows = localStorage.getItem('mapa_flows');
      const storedWeekly = localStorage.getItem('mapa_weekly');
      const storedFinal = localStorage.getItem('mapa_final');
      const storedPilotId = localStorage.getItem('mapa_pilot_id');
      const storedPilotFlow = localStorage.getItem('mapa_pilot_flow');
      const storedProfiles = localStorage.getItem('mapa_profiles');
      const storedUsers = localStorage.getItem('mapa_users');
      const storedSimRole = localStorage.getItem('mapa_simulated_role');

      if (storedTasks) setTasks(JSON.parse(storedTasks));
      else setTasks(PRESEEDED_TASKS);

      if (storedFlows) setFlows(JSON.parse(storedFlows));
      else setFlows(PRESEEDED_FLOWS);

      if (storedWeekly) setWeeklyChecklist(JSON.parse(storedWeekly));
      if (storedFinal) setFinalChecklist(JSON.parse(storedFinal));
      if (storedPilotId) setPilotTaskId(storedPilotId);
      if (storedPilotFlow) setPilotFlow(JSON.parse(storedPilotFlow));
      
      if (storedProfiles) setProfiles(JSON.parse(storedProfiles));
      if (storedUsers) setUsers(JSON.parse(storedUsers));
      if (storedSimRole) setSimulatedRole(storedSimRole as UserRole);

      // Hydrate onboarding instances
      const storedInstances = localStorage.getItem('mapa_instances');
      const storedActiveInstance = localStorage.getItem('mapa_active_instance');
      if (storedInstances) setSavedInstances(JSON.parse(storedInstances));
      if (storedActiveInstance) setActiveInstance(JSON.parse(storedActiveInstance));

    } catch (err) {
      console.error('Error inicializando el localStorage:', err);
      setTasks(PRESEEDED_TASKS);
      setFlows(PRESEEDED_FLOWS);
    }
  }, [fbSync.user]);

  // Save to LocalStorage whenever State changes (For offline/non-authenticated sessions)
  useEffect(() => {
    if (fbSync.user) return;
    if (tasks.length > 0) {
      localStorage.setItem('mapa_tasks', JSON.stringify(tasks));
    }
  }, [tasks, fbSync.user]);

  useEffect(() => {
    if (fbSync.user) return;
    if (flows.length > 0) {
      localStorage.setItem('mapa_flows', JSON.stringify(flows));
    }
  }, [flows, fbSync.user]);

  useEffect(() => {
    if (fbSync.user) return;
    localStorage.setItem('mapa_weekly', JSON.stringify(weeklyChecklist));
  }, [weeklyChecklist, fbSync.user]);

  useEffect(() => {
    if (fbSync.user) return;
    localStorage.setItem('mapa_final', JSON.stringify(finalChecklist));
  }, [finalChecklist, fbSync.user]);

  useEffect(() => {
    if (fbSync.user) return;
    localStorage.setItem('mapa_pilot_id', pilotTaskId);
  }, [pilotTaskId, fbSync.user]);

  useEffect(() => {
    if (fbSync.user) return;
    if (pilotFlow) {
      localStorage.setItem('mapa_pilot_flow', JSON.stringify(pilotFlow));
    }
  }, [pilotFlow, fbSync.user]);

  // Profiles & Users Management Persistence & Handlers
  useEffect(() => {
    localStorage.setItem('mapa_profiles', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem('mapa_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('mapa_simulated_role', simulatedRole);
  }, [simulatedRole]);

  useEffect(() => {
    localStorage.setItem('mapa_instances', JSON.stringify(savedInstances));
  }, [savedInstances]);

  useEffect(() => {
    if (activeInstance) {
      localStorage.setItem('mapa_active_instance', JSON.stringify(activeInstance));
    } else {
      localStorage.removeItem('mapa_active_instance');
    }
  }, [activeInstance]);

  const handleUpdateProfileFeatures = (roleName: UserRole, updatedFeatures: UserProfileConfig['features']) => {
    setProfiles(prev => prev.map(p => p.name === roleName ? { ...p, features: updatedFeatures } : p));
  };

  const getModifierName = (role: UserRole) => {
    if (role === 'Administrador') return 'Sergio Hansen (Admin)';
    if (role === 'Colaborador') return 'Ana Gómez (Colaborador)';
    return 'Carlos Mendoza (Cliente)';
  };

  const handleAddUser = (user: Omit<ManagedUser, 'id' | 'createdAt'>) => {
    const newId = `U-0${users.length + 1}`;
    const modifier = getModifierName(simulatedRole);
    const newUser: ManagedUser = {
      ...user,
      id: newId,
      createdAt: new Date().toISOString(),
      permissionLogs: [
        {
          id: `L-${Date.now()}-001`,
          timestamp: new Date().toISOString(),
          modifiedBy: modifier,
          details: `Registro de nuevo usuario con rol ${user.role} (Estado: ${user.active ? 'Activo' : 'Inactivo'})`
        }
      ]
    };
    setUsers(prev => [...prev, newUser]);
  };

  const handleInstanceCreated = (instance: ClientInstance) => {
    // 1. Save instance to list
    setSavedInstances(prev => {
      const filtered = prev.filter(p => p.id !== instance.id);
      return [...filtered, instance];
    });

    // 2. Clear default active if any and set current
    setActiveInstance(instance);

    // 3. Automatically spawn their primary Administrator account list
    const newUserEmail = instance.emailAdmin.toLowerCase().trim();
    setUsers(prev => {
      if (prev.some(u => u.email.toLowerCase().trim() === newUserEmail)) {
        return prev;
      }
      const newId = `U-0${prev.length + 1}`;
      const newAdmin: ManagedUser = {
        id: newId,
        name: instance.nombreCliente,
        email: instance.emailAdmin,
        role: 'Administrador',
        active: true,
        createdAt: instance.createdAt,
        permissionLogs: [
          {
            id: `L-${Date.now()}-init`,
            timestamp: instance.createdAt,
            modifiedBy: 'Sistema (Asistente Onboarding)',
            details: `Aprovisionamiento de Instancia Aislada (${instance.databaseSchemaId}). Rol de Administrador Principal activado.`
          }
        ]
      };
      return [...prev, newAdmin];
    });
  };

  const handleUpdateUserRole = (id: string, role: UserRole) => {
    const modifier = getModifierName(simulatedRole);
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const oldLogs = u.permissionLogs || [];
        const newLogEntry = {
          id: `L-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          timestamp: new Date().toISOString(),
          modifiedBy: modifier,
          details: `Rango/Rol modificado de ${u.role} a ${role}`
        };
        // Keep last 5 logs
        const updatedLogs = [newLogEntry, ...oldLogs].slice(0, 5);
        return {
          ...u,
          role,
          permissionLogs: updatedLogs
        };
      }
      return u;
    }));
  };

  const handleToggleUserStatus = (id: string) => {
    const modifier = getModifierName(simulatedRole);
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const oldLogs = u.permissionLogs || [];
        const nextStatus = !u.active;
        const newLogEntry = {
          id: `L-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          timestamp: new Date().toISOString(),
          modifiedBy: modifier,
          details: `Estado de usuario cambiado a ${nextStatus ? 'Activo' : 'Inactivo'}`
        };
        // Keep last 5 logs
        const updatedLogs = [newLogEntry, ...oldLogs].slice(0, 5);
        return {
          ...u,
          active: nextStatus,
          permissionLogs: updatedLogs
        };
      }
      return u;
    }));
  };

  const handleDeleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  // Handler Actions
  const handleAddTask = (newItem: Omit<TaskItem, 'id' | 'createdAt'>) => {
    const nextNum = tasks.length + 1;
    const padding = nextNum < 10 ? '0' : '';
    const formattedId = `T-${padding}${nextNum}`;

    const parsed: TaskItem = {
      ...newItem,
      id: formattedId,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [...prev, parsed]);
    if (fbSync.user) {
      fbSync.addTask(parsed);
    }
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    if (pilotTaskId === id) {
      setPilotTaskId('');
      setPilotFlow(null);
      if (fbSync.user) {
        fbSync.savePilotTaskAndFlow('', null);
      }
    }
    if (fbSync.user) {
      fbSync.deleteTask(id);
    }
  };

  const handleUpdateTask = (updated: TaskItem) => {
    setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
    if (fbSync.user) {
      fbSync.updateTask(updated);
    }
  };

  const handleSaveFlow = (newFlow: ProcessFlow) => {
    setFlows(prev => {
      const idx = prev.findIndex(f => f.area === newFlow.area);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = newFlow;
        return copy;
      }
      return [...prev, newFlow];
    });
    if (fbSync.user) {
      fbSync.saveFlow(newFlow);
    }
  };

  const handleDeleteFlow = (areaName: string) => {
    setFlows(prev => prev.filter(f => f.area !== areaName));
    if (fbSync.user) {
      fbSync.deleteFlow(areaName);
    }
  };

  const handleUpdateWeeklyChecklist = (stage: 'week1' | 'week2' | 'week3' | 'week4', key: string, value: boolean) => {
    const updatedWeekly = {
      ...weeklyChecklist,
      [stage]: {
        ...weeklyChecklist[stage],
        [key]: value
      }
    };
    setWeeklyChecklist(updatedWeekly);
    if (fbSync.user) {
      fbSync.saveWeeklyChecklist(updatedWeekly);
    }
  };

  const handleUpdateFinalChecklist = (key: keyof FinalChecklist, value: boolean) => {
    const updatedFinal = {
      ...finalChecklist,
      [key]: value
    };
    setFinalChecklist(updatedFinal);
    if (fbSync.user) {
      fbSync.saveFinalChecklist(updatedFinal);
    }
  };

  const handleSetPilot = (task: TaskItem) => {
    const initialFlow: PilotFlow = {
      taskId: task.id,
      taskName: task.name,
      disparador: '',
      entradaData: '',
      regla: '',
      salidaData: '',
      control: '',
      isVerified: false
    };
    setPilotTaskId(task.id);
    setPilotFlow(initialFlow);
    if (fbSync.user) {
      fbSync.savePilotTaskAndFlow(task.id, initialFlow);
    }
    // Jump user safely to automate tab to let them draft immediately
    setActiveTab('automatizar');
  };

  const handleSavePilotFlow = (flow: PilotFlow) => {
    setPilotFlow(flow);
    if (fbSync.user) {
      fbSync.savePilotTaskAndFlow(pilotTaskId, flow);
    }
  };

  const handleImportCatalogItem = (item: CatalogItem) => {
    const nextNum = tasks.length + 1;
    const padding = nextNum < 10 ? '0' : '';
    const formattedId = `T-${padding}${nextNum}`;

    const mappedTask: TaskItem = {
      id: formattedId,
      area: item.category,
      name: item.name,
      frequency: 5, // Defaulting to simple values for auditing
      minutesPerTime: Math.round(item.savingsHours / 5 * 60) || 30, // mapping equivalent estimation
      responsible: 'Equipo',
      pain: item.difficulty === 'Baja' ? 2 : item.difficulty === 'Media' ? 3 : 5,
      automatizable: true,
      hourlyValue: 25,
      templateUrl: item.templateUrl,
      createdAt: new Date().toISOString()
    };

    setTasks(prev => [...prev, mappedTask]);
    if (fbSync.user) {
      fbSync.addTask(mappedTask);
    }
  };

  // Full reset capability
  const handleResetData = () => {
    if (window.confirm('¿Estás seguro de que deseas reiniciar todos los datos a la plantilla de ejemplo original? \nPerderás los cambios no respaldados.')) {
      setTasks(PRESEEDED_TASKS);
      setFlows(PRESEEDED_FLOWS);
      setWeeklyChecklist(INITIAL_WEEKLY_CHECKLIST);
      setFinalChecklist(INITIAL_FINAL_CHECKLIST);
      setPilotTaskId('');
      setPilotFlow(null);
      localStorage.clear();
      setActiveTab('mapear');
    }
  };

  // Backup Download JSON
  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(
      JSON.stringify({ tasks, flows, weeklyChecklist, finalChecklist, pilotTaskId, pilotFlow }, null, 2)
    );
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `mapa_ia_diagnostico_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Restoration Upload JSON
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    const files = e.target.files;
    if (!files || files.length === 0) return;

    fileReader.readAsText(files[0], "UTF-8");
    fileReader.onload = (event) => {
      try {
        const payload = JSON.parse(event.target?.result as string);
        if (payload.tasks) setTasks(payload.tasks);
        if (payload.flows) setFlows(payload.flows);
        if (payload.weeklyChecklist) setWeeklyChecklist(payload.weeklyChecklist);
        if (payload.finalChecklist) setFinalChecklist(payload.finalChecklist);
        if (payload.pilotTaskId) setPilotTaskId(payload.pilotTaskId);
        if (payload.pilotFlow) setPilotFlow(payload.pilotFlow);
        alert('¡Diagnóstico importado con éxito!');
      } catch (err) {
        alert('Error parsing JSON backup. Asegúrate de cargar un formato de archivo válido generado por esta app.');
      }
    };
  };

  const pilotTask = tasks.find(t => t.id === pilotTaskId) || null;

  const simulatedProfileConfig = profiles.find(p => p.name === simulatedRole) || profiles[0];

  const hasAccess = (tab: 'mapear' | 'analizar' | 'priorizar' | 'automatizar' | 'catalogo' | 'usuarios'): boolean => {
    if (tab === 'mapear') return simulatedProfileConfig.features.mapear;
    if (tab === 'analizar') return simulatedProfileConfig.features.dashboard;
    if (tab === 'priorizar') return simulatedProfileConfig.features.priorizar;
    if (tab === 'automatizar') return simulatedProfileConfig.features.automatizar;
    if (tab === 'catalogo') return simulatedProfileConfig.features.catalogo;
    if (tab === 'usuarios') return simulatedProfileConfig.features.configurarUsuarios;
    return true;
  };

  const renderRestrictedView = (tabName: string) => {
    return (
      <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center max-w-lg mx-auto my-12 shadow-sm space-y-6 animate-fade-in duration-300">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400 border border-slate-200 shadow-inner">
          <Lock className="w-7 h-7 animate-pulse" />
        </div>
        <div className="space-y-2">
          <span className="bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border border-slate-200">
            Acceso Restringido • {simulatedRole}
          </span>
          <h2 className="text-xl font-bold text-slate-800">Módulo de {tabName} bloqueado</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Tu perfil de simulación actual (<b>{simulatedRole}</b>) no dispone de permisos para interactuar con este módulo según la configuración activa de funcionalidades.
          </p>
        </div>
        
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-[11px] text-slate-600 text-left space-y-1.5">
          <p className="font-bold text-slate-700">¿Cómo habilitar este acceso?</p>
          <ul className="list-disc pl-4 space-y-1">
            <li>Cambia tu simulación de rol a <b>Administrador</b> en la barra superior o en la pestaña "5. Permisos".</li>
            <li>Accede a la pestaña de <b>5. Permisos</b> y activa la funcionalidad para el perfil <b>{simulatedRole}</b>.</li>
          </ul>
        </div>

        <div className="flex gap-2 justify-center">
          <button
            onClick={() => setSimulatedRole('Administrador')}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
          >
            Simular como Administrador
          </button>
          <button
            onClick={() => {
              if (hasAccess('usuarios')) {
                setActiveTab('usuarios');
              } else {
                alert('No tienes acceso al módulo de configuración de usuarios. Simula como Administrador primero.');
              }
            }}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl border border-slate-200 transition-all cursor-pointer"
          >
            Ir a Permisos
          </button>
        </div>
      </div>
    );
  };
  
  if (onboardingPageOpen) {
    return (
      <div className="min-h-screen bg-gradient-to-tr from-slate-50 via-white to-indigo-50/20 text-slate-800 flex flex-col font-sans">
        {/* Simple dedicated header */}
        <header className="border-b border-slate-200 bg-white sticky top-0 z-40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-black text-lg tracking-wider shadow-sm">
                M
              </span>
              <div className="text-left">
                <h1 className="font-bold tracking-tight text-slate-900 text-sm">Registro de Nueva Cuenta</h1>
                <p className="text-[11px] text-slate-500 leading-none mt-1">Módulo Onboarding MAPA IA™</p>
              </div>
            </div>
            
            <button
              onClick={() => setOnboardingPageOpen(false)}
              className="px-4 py-2 text-xs font-black bg-slate-105 hover:bg-slate-200 text-slate-750 border border-slate-200 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              title="Volver a la aplicación principal"
            >
              <span>Volver al Dashboard</span>
            </button>
          </div>
        </header>

        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 flex flex-col gap-6 animate-fade-in">
          <div className="space-y-1 text-left mb-2">
            <span className="text-[9px] bg-indigo-100 text-indigo-700 font-extrabold px-1.5 py-0.5 rounded uppercase font-mono border border-indigo-200">
              Formulario de Alta • Periodo 2026
            </span>
            <h2 className="text-xl font-bold text-slate-900">Configura tu Instancia Aislada de Cliente</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Completa las validaciones requeridas de RUT (Fórmula Módulo 11) o DNI para aprovisionar tu esquema único de datos en el sistema.
            </p>
          </div>

          <AsistenteOnboarding
            onInstanceCreated={(instance) => {
              handleInstanceCreated(instance);
              setOnboardingPageOpen(false); // Go back to dashboard with the brand new tenant active!
            }}
            activeInstance={null}
            onSelectInstance={setActiveInstance}
            savedInstances={savedInstances}
          />
        </main>
      </div>
    );
  }

  const isSessionLocked = !fbSync.user && !activeInstance;

  return (
    <div className="min-h-screen bg-[#f2efeb] text-[#111113] flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Navigation Bar */}
      <header className="border-b-2 border-[#111113] bg-white sticky top-0 z-40 shadow-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#111113] text-white flex items-center justify-center font-black text-xl tracking-wider">
              M
            </span>
            <div className="text-left">
              <div className="flex items-center gap-2">
                <h1 className="font-syne font-extrabold tracking-tighter text-[#111113] text-lg uppercase leading-none">Mapa IA</h1>
                <span className="text-[9px] font-mono bg-[#f2efeb] text-[#111113] border border-[#111113] px-2 py-0.5 uppercase tracking-wider font-bold leading-none">
                  Plan 30 Días
                </span>
              </div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#111113]/60 leading-none mt-1">[Metodología M.A.P.A.™ Completa]</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Cloud Sync Auth Widget */}
            <div className="flex items-center gap-2 border-l border-slate-200 pl-3 relative">
              {fbSync.authLoading ? (
                <span className="text-[11px] text-slate-400 font-medium">Cargando...</span>
              ) : fbSync.user ? (
                <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 p-1 px-2.5 rounded-lg">
                  <div className="text-left">
                    <p className="text-[10px] text-emerald-800 font-bold leading-tight flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block animate-pulse" />
                      Nube activa
                    </p>
                    <p className="text-[9px] text-emerald-600 truncate max-w-[100px] leading-none" title={fbSync.user.email || ''}>
                      {fbSync.user.displayName || fbSync.user.email}
                    </p>
                  </div>
                  <button
                    onClick={fbSync.logout}
                    className="p-1 px-1.5 text-[9px] font-bold text-slate-500 hover:text-rose-600 border border-slate-200 hover:border-rose-100 bg-white hover:bg-rose-50 rounded cursor-pointer leading-none"
                  >
                    Salir
                  </button>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => setShowAuthOptions(!showAuthOptions)}
                    className="p-1.5 px-3 text-[11px] font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 hover:scale-[1.02] active:scale-[0.98] rounded-lg transition-all flex items-center gap-1 cursor-pointer shadow-sm shadow-emerald-100"
                    title="Opciones de acceso"
                  >
                    <Upload className="w-3 h-3 rotate-180" />
                    Iniciar Sesión
                  </button>

                  {showAuthOptions && (
                    <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-slate-200 p-2.5 rounded-2xl shadow-xl z-50 flex flex-col gap-1.5 animate-fade-in text-left">
                      <div className="px-2 py-0.5 border-b border-slate-100 mb-1">
                        <span className="text-[9px] font-black uppercase tracking-wider text-slate-400">Acceso Cliente</span>
                      </div>
                      <button
                        onClick={() => {
                          setShowAuthOptions(false);
                          fbSync.loginWithGoogle();
                        }}
                        className="w-full px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 rounded-xl transition-all cursor-pointer flex items-center gap-2 text-left"
                      >
                        <span className="w-2 h-2 bg-emerald-500 rounded-full shrink-0 animate-pulse" />
                        <span>Ingresar</span>
                      </button>
                      <button
                        onClick={() => {
                          setShowAuthOptions(false);
                          setOnboardingPageOpen(true);
                        }}
                        className="w-full px-3 py-2 text-xs font-semibold text-slate-750 hover:bg-blue-50 hover:text-blue-800 rounded-xl transition-all cursor-pointer flex items-center gap-2 text-left"
                      >
                        <span className="w-2 h-2 bg-blue-500 rounded-full shrink-0" />
                        <span>Registrarse</span>
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">

        {/* Onboarding Interactive Assistant Panel */}
        {activeInstance && (
          <div id="onboarding-console-banner" className="space-y-4 animate-fade-in">
            <div className="bg-gradient-to-r from-blue-50 via-slate-50 to-indigo-50/50 border border-blue-200 p-4.5 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all">
              <div className="flex items-start sm:items-center gap-3">
                <span className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm text-md">
                  🚀
                </span>
                <div className="space-y-0.5 text-left">
                  <div className="flex items-center flex-wrap gap-2">
                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest font-sans">Instancia Conectada MAPA IA™</h3>
                    <span className="text-[8.5px] bg-indigo-100 text-indigo-700 font-extrabold px-1.5 py-0.5 rounded uppercase font-mono border border-indigo-200 font-mono">2026</span>
                    <span className="text-[8.5px] bg-emerald-100 text-emerald-850 font-extrabold px-1.5 py-0.5 rounded border border-emerald-200 flex items-center gap-1 font-mono uppercase">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block animate-ping" />
                      Tenant Activo: {activeInstance.nombreCliente} ({activeInstance.pais})
                    </span>
                  </div>
                  <p className="text-xs text-slate-550 leading-relaxed max-w-2xl">
                    Operando en ambiente simulado con base de datos físicamente aislada (<strong className="text-slate-800 font-mono font-bold">{activeInstance.databaseSchemaId}</strong>). Solo tu correo (<strong className="text-slate-850 font-mono font-bold">{activeInstance.emailAdmin}</strong>) tiene privilegios root totales.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveInstance(null)}
                  className="px-3.5 py-2 text-[11px] font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl border border-rose-100 transition-all cursor-pointer shadow-sm active:scale-[0.98]"
                  title="Volver a la demo sandbox libre"
                >
                  Desconectar Instancia
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Step Tab Buttons */}
        <div className={`grid grid-cols-4 sm:grid-cols-7 border-2 border-[#111113] bg-white p-1 rounded-none gap-1 shadow-none sticky top-[138px] sm:top-[69px] z-30 transition-all ${isSessionLocked ? 'pointer-events-none opacity-40 select-none' : ''}`}>
          <button
            onClick={() => setActiveTab('mapear')}
            className={`p-2.5 rounded-none text-center flex flex-col items-center justify-center transition-all cursor-pointer relative border ${
              activeTab === 'mapear'
                ? 'bg-[#2563eb] text-white border-[#2563eb] font-bold shadow-sm'
                : 'bg-white text-[#111113]/80 border-transparent hover:bg-[#f2efeb]'
            }`}
          >
            <ListOrdered className={`w-4.5 h-4.5 mb-1 ${activeTab === 'mapear' ? 'text-white' : 'text-[#111113]/60'}`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Mapear</span>
            {!hasAccess('mapear') && (
              <span className="absolute top-1.5 right-1.5 text-slate-400 bg-slate-100/60 p-0.5 rounded-none" title="Módulo restringido en simulación">
                <Lock className="w-2.5 h-2.5 text-[#111113]" />
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('analizar')}
            className={`p-2.5 rounded-none text-center flex flex-col items-center justify-center transition-all cursor-pointer relative border ${
              activeTab === 'analizar'
                ? 'bg-[#2563eb] text-white border-[#2563eb] font-bold shadow-sm'
                : 'bg-white text-[#111113]/80 border-transparent hover:bg-[#f2efeb]'
            }`}
          >
            <LayoutDashboard className={`w-4.5 h-4.5 mb-1 ${activeTab === 'analizar' ? 'text-white' : 'text-[#111113]/60'}`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Analizar</span>
            {!hasAccess('analizar') && (
              <span className="absolute top-1.5 right-1.5 text-slate-400 bg-slate-100/60 p-0.5 rounded-none" title="Módulo restringido en simulación">
                <Lock className="w-2.5 h-2.5 text-[#111113]" />
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('priorizar')}
            className={`p-2.5 rounded-none text-center flex flex-col items-center justify-center transition-all cursor-pointer relative border ${
              activeTab === 'priorizar'
                ? 'bg-[#2563eb] text-white border-[#2563eb] font-bold shadow-sm'
                : 'bg-white text-[#111113]/80 border-transparent hover:bg-[#f2efeb]'
            }`}
          >
            <Zap className={`w-4.5 h-4.5 mb-1 ${activeTab === 'priorizar' ? 'text-white' : 'text-[#111113]/60'}`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Priorizar</span>
            {!hasAccess('priorizar') && (
              <span className="absolute top-1.5 right-1.5 text-slate-400 bg-slate-100/60 p-0.5 rounded-none" title="Módulo restringido en simulación">
                <Lock className="w-2.5 h-2.5 text-[#111113]" />
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('automatizar')}
            className={`p-2.5 rounded-none text-center flex flex-col items-center justify-center transition-all cursor-pointer relative border ${
              activeTab === 'automatizar'
                ? 'bg-[#2563eb] text-white border-[#2563eb] font-bold shadow-sm'
                : 'bg-white text-[#111113]/80 border-transparent hover:bg-[#f2efeb]'
            }`}
          >
            <GitCommit className={`w-4.5 h-4.5 mb-1 ${activeTab === 'automatizar' ? 'text-white' : 'text-[#111113]/60'}`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Automatizar</span>
            {!hasAccess('automatizar') && (
              <span className="absolute top-1.5 right-1.5 text-slate-400 bg-slate-100/60 p-0.5 rounded-none" title="Módulo restringido en simulación">
                <Lock className="w-2.5 h-2.5 text-[#111113]" />
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('catalogo')}
            className={`p-2.5 rounded-none text-center flex flex-col items-center justify-center transition-all cursor-pointer relative border ${
              activeTab === 'catalogo'
                ? 'bg-[#2563eb] text-white border-[#2563eb] font-bold shadow-sm'
                : 'bg-white text-[#111113]/80 border-transparent hover:bg-[#f2efeb]'
            }`}
          >
            <Sparkles className={`w-4.5 h-4.5 mb-1 ${activeTab === 'catalogo' ? 'text-white' : 'text-[#111113]/60'}`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Catálogo (120)</span>
            {!hasAccess('catalogo') && (
              <span className="absolute top-1.5 right-1.5 text-slate-400 bg-slate-100/60 p-0.5 rounded-none" title="Módulo restringido en simulación">
                <Lock className="w-2.5 h-2.5 text-[#111113]" />
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('usuarios')}
            className={`p-2.5 rounded-none text-center flex flex-col items-center justify-center transition-all cursor-pointer relative border ${
              activeTab === 'usuarios'
                ? 'bg-[#2563eb] text-white border-[#2563eb] font-bold shadow-sm'
                : 'bg-white text-[#111113]/80 border-transparent hover:bg-[#f2efeb]'
            }`}
          >
            <Users className={`w-4.5 h-4.5 mb-1 ${activeTab === 'usuarios' ? 'text-white' : 'text-[#111113]/60'}`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Permisos</span>
            {!hasAccess('usuarios') && (
              <span className="absolute top-1.5 right-1.5 text-slate-400 bg-slate-100/60 p-0.5 rounded-none" title="Módulo restringido en simulación">
                <Lock className="w-2.5 h-2.5 text-[#111113]" />
              </span>
            )}
          </button>
          
          <button
            id="tab-button-manual"
            onClick={() => setActiveTab('manual')}
            className={`p-2.5 rounded-none text-center flex flex-col items-center justify-center transition-all cursor-pointer relative border ${
              activeTab === 'manual'
                ? 'bg-[#2563eb] text-white border-[#2563eb] font-bold shadow-sm'
                : 'bg-white text-[#111113]/80 border-transparent hover:bg-[#f2efeb]'
            }`}
          >
            <BookOpen className={`w-4.5 h-4.5 mb-1 ${activeTab === 'manual' ? 'text-white' : 'text-[#111113]/60'}`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Manual</span>
          </button>
        </div>

        {/* Dynamic Tab Render Engine */}
        <div className="flex-1 pb-16">
          {isSessionLocked ? (
            <div className="max-w-3xl mx-auto py-12 px-6 bg-white border border-slate-200 rounded-3xl shadow-xl shadow-slate-100/40 text-center animate-fade-in my-4">
              <div className="w-16 h-16 bg-blue-50 border border-blue-200 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
                <Lock className="w-7 h-7" />
              </div>
              
              <h2 className="text-xl font-black text-slate-900 tracking-tight font-sans">
                Área de Diagnóstico MAPA IA™ Bloqueada
              </h2>
              <p className="text-sm text-slate-500 mt-2 max-w-lg mx-auto leading-relaxed">
                Por políticas de privacidad, aislamiento de datos y seguridad multitenant de la versión 2026, debes registrar tu empresa o ingresar con una sesión acreditada para desbloquear la plataforma.
              </p>

              <div className="my-8 border-t border-b border-slate-100 py-6 max-w-xl mx-auto flex flex-col md:flex-row gap-5 justify-center">
                {/* Opción 1: Registrarse */}
                <div className="flex-1 p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/20 border border-slate-200 text-left flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="p-1 px-2 rounded-md bg-blue-600 text-white text-[9.5px] font-black font-mono">OPCIÓN 1</span>
                      <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 font-mono">Alta Nueva</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 leading-none">
                      <UserPlus className="w-4 h-4 text-blue-600" />
                      Registrar Empresa
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-2 leading-normal">
                      Aprovisiona un Tenant con base de datos simulada exclusiva asignando un email root del administrador y validando tu RUT o DNI.
                    </p>
                  </div>
                  <button
                    onClick={() => setOnboardingPageOpen(true)}
                    className="mt-4 w-full py-2.5 px-4 text-xs font-black text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] rounded-xl transition-all cursor-pointer shadow-sm shadow-blue-100 flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    Comenzar Registro
                  </button>
                </div>

                {/* Opción 2: Iniciar Sesión */}
                <div className="flex-1 p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-emerald-50/20 border border-slate-200 text-left flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="p-1 px-2 rounded-md bg-emerald-600 text-white text-[9.5px] font-black font-mono">OPCIÓN 2</span>
                      <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 font-mono">Google Auth</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 leading-none">
                      <KeyRound className="w-4 h-4 text-emerald-605" />
                      Ingresar con Google
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-2 leading-normal">
                      Si ya posees una sesión autorizada o deseas sincronizar tus datos en la base de datos de la nube en tiempo real, inicia tu acceso.
                    </p>
                  </div>
                  <button
                    onClick={fbSync.loginWithGoogle}
                    className="mt-4 w-full py-2.5 px-4 text-xs font-black text-white bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] rounded-xl transition-all cursor-pointer shadow-sm shadow-emerald-100 flex items-center justify-center gap-2"
                  >
                    <Upload className="w-3.5 h-3.5 rotate-180" />
                    Ingresar Ahora
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-mono">
                <ShieldAlert className="w-3.5 h-3.5 text-slate-400" />
                <span>Ecosistema Protegido mediante Criptografía de Sesión y Reglas Firestore v2</span>
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'mapear' && (
            !hasAccess('mapear') ? renderRestrictedView('Registrar e Inventariar Tareas') : (
              <div className="space-y-6">
                {/* Selector de Alcance en Mapeo */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <ListOrdered className="w-4 h-4 text-blue-600" />
                        Paso 1: Mapear Estructura Operativa
                      </h3>
                      <p className="text-xs text-slate-500">
                        Define el alcance del diagnóstico según tu organización para iniciar la auditoría.
                      </p>
                    </div>
                    
                    <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 self-start sm:self-auto shadow-inner">
                      <button
                        onClick={() => {
                          setTipoMapeo('individual');
                          setSubTabMapear('seccion1');
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          tipoMapeo === 'individual'
                            ? 'bg-white text-blue-700 shadow-sm border border-slate-200'
                            : 'text-slate-650 hover:text-slate-900'
                        }`}
                      >
                        👤 Profesional Independiente
                      </button>
                      <button
                        onClick={() => setTipoMapeo('empresa')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          tipoMapeo === 'empresa'
                            ? 'bg-white text-blue-700 shadow-sm border border-slate-200'
                            : 'text-slate-650 hover:text-slate-900'
                        }`}
                      >
                        🏢 Soy una Empresa
                      </button>
                    </div>
                  </div>

                  {/* Sub-tabs if Empresa is selected */}
                  {tipoMapeo === 'empresa' && (
                    <div className="flex border-t border-slate-100 mt-4 pt-4 gap-2">
                      <button
                        onClick={() => setSubTabMapear('seccion1')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border cursor-pointer ${
                          subTabMapear === 'seccion1'
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-slate-50 text-slate-600 border-slate-200/60 hover:bg-slate-100'
                        }`}
                      >
                        <span className="flex items-center justify-center w-4 h-4 rounded-full bg-blue-600 text-white text-[9px] font-bold font-mono">1</span>
                        <span>Sección 1: Auditoría Express</span>
                      </button>
                      <button
                        onClick={() => setSubTabMapear('seccion2')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border cursor-pointer ${
                          subTabMapear === 'seccion2'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-250 font-semibold'
                            : 'bg-slate-50 text-slate-600 border-slate-200/60 hover:bg-slate-100'
                        }`}
                      >
                        <span className="flex items-center justify-center w-4 h-4 rounded-full bg-emerald-600 text-white text-[9px] font-bold font-mono">2</span>
                        <span>Sección 2: Mapa de Procesos</span>
                        <span className="bg-emerald-600 text-white text-[8.5px] font-extrabold uppercase px-1.5 py-0.5 rounded tracking-wider animate-pulse">Empresa Requerido</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Render the appropriate section content */}
                {subTabMapear === 'seccion1' ? (
                  <AuditoriaExpress 
                    tasks={tasks}
                    onAddTask={handleAddTask}
                    onDeleteTask={handleDeleteTask}
                    onUpdateTask={handleUpdateTask}
                    checklist={weeklyChecklist.week1}
                    onUpdateChecklist={(key, val) => handleUpdateWeeklyChecklist('week1', key, val)}
                    onImportFromCatalog={() => setActiveTab('catalogo')}
                  />
                ) : (
                  <MapaProcesos 
                    flows={flows}
                    onSaveFlow={handleSaveFlow}
                    onDeleteFlow={handleDeleteFlow}
                    checklist={weeklyChecklist.week2}
                    onUpdateChecklist={(key, val) => handleUpdateWeeklyChecklist('week2', key, val)}
                  />
                )}
              </div>
            )
          )}

          {activeTab === 'analizar' && (
            !hasAccess('analizar') ? renderRestrictedView('Dashboard de Análisis de Negocio') : (
              <div className="space-y-8 animate-fade-in">
                {/* Alert Engine Display */}
                <AlertasTrazabilidad 
                  tasks={tasks}
                  flows={flows}
                  weeklyChecklist={weeklyChecklist}
                  finalChecklist={finalChecklist}
                  pilotTask={pilotTask}
                  pilotFlow={pilotFlow}
                />
                {/* Full Statistics Reporting Desk */}
                <ReportesEstadisticos 
                  tasks={tasks}
                  flows={flows}
                  weeklyChecklist={weeklyChecklist}
                  finalChecklist={finalChecklist}
                />
              </div>
            )
          )}

          {activeTab === 'priorizar' && (
            !hasAccess('priorizar') ? renderRestrictedView('Matriz de Priorización MAPA') : (
              <PriorizacionIA 
                tasks={tasks}
                onUpdateTask={handleUpdateTask}
                checklist={weeklyChecklist.week3}
                onUpdateChecklist={(key, val) => handleUpdateWeeklyChecklist('week3', key, val)}
                onSetPilotTask={handleSetPilot}
                pilotTaskId={pilotTaskId}
              />
            )
          )}

          {activeTab === 'automatizar' && (
            !hasAccess('automatizar') ? renderRestrictedView('Plan Piloto de 30 Días') : (
              <AutomatizarFlujo 
                pilotTask={pilotTask}
                pilotFlow={pilotFlow}
                onSavePilotFlow={handleSavePilotFlow}
                weeklyChecklist={weeklyChecklist}
                onUpdateChecklist={handleUpdateWeeklyChecklist}
                finalChecklist={finalChecklist}
                onUpdateFinalChecklist={handleUpdateFinalChecklist}
              />
            )
          )}

          {activeTab === 'catalogo' && (
            !hasAccess('catalogo') ? renderRestrictedView('Catálogo Ampliado') : (
              <CatalogoAutomatizaciones 
                onImportItem={handleImportCatalogItem}
                importedIds={tasks.map(t => t.name)} // using name as simplistic check
              />
            )
          )}

          {activeTab === 'usuarios' && (
            !hasAccess('usuarios') ? renderRestrictedView('Gestión de Usuarios y Permisos') : (
              <GestionUsuarios
                profiles={profiles}
                onUpdateProfileFeatures={handleUpdateProfileFeatures}
                users={users}
                onAddUser={handleAddUser}
                onUpdateUserRole={handleUpdateUserRole}
                onToggleUserStatus={handleToggleUserStatus}
                onDeleteUser={handleDeleteUser}
                simulatedRole={simulatedRole}
                onChangeSimulatedRole={setSimulatedRole}
                onExportJSON={handleExportJSON}
                onImportJSON={handleImportJSON}
                onResetData={handleResetData}
              />
            )
          )}

          {activeTab === 'manual' && (
            <ManualUsuario />
          )}
          </>
          )}
        </div>
      </main>

      {/* Footer System Credits */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 Mapa IA™ por Sergio Hansen - Basado en la Metodología M.A.P.A.™ oficial.</p>
          <p className="mt-1">Implementación Premium con trazabilidad analítica de 4 etapas y plan de acción de 30 días.</p>
        </div>
      </footer>
    </div>
  );
}
