import React, { useState } from 'react';
import { UserRole, UserProfileConfig, ManagedUser } from '../types';
import { 
  Users, 
  Shield, 
  User, 
  Settings, 
  Plus, 
  CheckCircle2, 
  XCircle, 
  Trash2, 
  Search, 
  Sparkles, 
  Lock, 
  ChevronRight, 
  Check, 
  Eye, 
  HelpCircle,
  LayoutDashboard,
  ListOrdered,
  Map,
  Zap,
  GitCommit,
  ShieldCheck,
  UserCheck,
  Clock,
  History,
  Download,
  Upload,
  RotateCcw
} from 'lucide-react';

interface GestionUsuariosProps {
  // Configs
  profiles: UserProfileConfig[];
  onUpdateProfileFeatures: (role: UserRole, features: UserProfileConfig['features']) => void;
  // Users
  users: ManagedUser[];
  onAddUser: (user: Omit<ManagedUser, 'id' | 'createdAt'>) => void;
  onUpdateUserRole: (id: string, role: UserRole) => void;
  onToggleUserStatus: (id: string) => void;
  onDeleteUser: (id: string) => void;
  // Simulation role
  simulatedRole: UserRole;
  onChangeSimulatedRole: (role: UserRole) => void;
  
  // Backup-Restore handlers
  onExportJSON?: () => void;
  onImportJSON?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onResetData?: () => void;
}

export default function GestionUsuarios({
  profiles,
  onUpdateProfileFeatures,
  users,
  onAddUser,
  onUpdateUserRole,
  onToggleUserStatus,
  onDeleteUser,
  simulatedRole,
  onChangeSimulatedRole,
  onExportJSON,
  onImportJSON,
  onResetData
}: GestionUsuariosProps) {
  // Local states
  const [activeSubTab, setActiveSubTab] = useState<'perfiles' | 'usuarios'>('perfiles');
  const [selectedProfileIndex, setSelectedProfileIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedUserId, setExpandedUserId] = useState<string | null>(null);
  
  // Add User form state
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('Colaborador');
  const [showAddForm, setShowAddForm] = useState(false);
  const [formError, setFormError] = useState('');

  const currentProfile = profiles[selectedProfileIndex];

  // Feature definitions for listing in configuration
  const featureDefinitions = [
    {
      key: 'dashboard' as const,
      name: 'Reportes y ROI (Dashboard)',
      description: 'Acceso a tableros de resumen, horas semanales recuperadas y estadísticas financieras.',
      icon: LayoutDashboard,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-100'
    },
    {
      key: 'mapear' as const,
      name: 'Registrar e Inventariar Tareas',
      description: 'Cargar el catálogo de auditoría manual indicando frecuencia, duración, nivel de dolor y responsable.',
      icon: ListOrdered,
      color: 'text-amber-600 bg-amber-50 border-amber-100'
    },
    {
      key: 'analizar' as const,
      name: 'Mapa de Procesos',
      description: 'Ver y estructurar diagramas detallados en Entrada, Proceso, Decisión, Salida y Seguimiento.',
      icon: Map,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100'
    },
    {
      key: 'priorizar' as const,
      name: 'Matriz de Priorización MAPA IA',
      description: 'Visualizar la matriz 2x2 Impacto/Facilidad y recibir diagnóstico inteligente de la IA de Google.',
      icon: Zap,
      color: 'text-blue-600 bg-blue-50 border-blue-100'
    },
    {
      key: 'automatizar' as const,
      name: 'Plan Piloto de 30 Días',
      description: 'Configurar especificaciones técnicas de la automatización ganadora e implementar un plan por semanas.',
      icon: GitCommit,
      color: 'text-rose-600 bg-rose-50 border-rose-100'
    },
    {
      key: 'catalogo' as const,
      name: 'Catálogo de Automatizaciones',
      description: 'Explorar la biblioteca de 120+ automatizaciones sugeridas por industrias basadas en n8n, Make y Zapier.',
      icon: Sparkles,
      color: 'text-purple-600 bg-purple-50 border-purple-100'
    },
    {
      key: 'configurarUsuarios' as const,
      name: 'Administración de Usuarios y Permisos',
      description: 'Configurar accesos de Administrador, Cliente y Colaborador, modificar permisos y añadir personal.',
      icon: Settings,
      color: 'text-slate-700 bg-slate-50 border-slate-200'
    }
  ];

  const handleToggleFeature = (featureKey: keyof UserProfileConfig['features']) => {
    // Administrador retains configuring capability unless overwritten, but let's allow custom toggles
    const updatedFeatures = {
      ...currentProfile.features,
      [featureKey]: !currentProfile.features[featureKey]
    };
    onUpdateProfileFeatures(currentProfile.name, updatedFeatures);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!newName.trim() || !newEmail.trim()) {
      setFormError('Por favor, proporciona nombre y correo electrónico.');
      return;
    }

    if (!newEmail.includes('@') || !newEmail.includes('.')) {
      setFormError('El correo electrónico no es válido.');
      return;
    }

    onAddUser({
      name: newName.trim(),
      email: newEmail.trim().toLowerCase(),
      role: newRole,
      active: true
    });

    setNewName('');
    setNewEmail('');
    setNewRole('Colaborador');
    setShowAddForm(false);
  };

  const filteredUsers = users.filter(user => {
    const query = searchQuery.toLowerCase();
    return (
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-6 animate-fade-in" id="gestion-usuarios-section">
      
      {/* Banner / Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
        
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="bg-blue-500/20 text-blue-300 font-bold text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-blue-500/30">
              Módulo Administrativo MAPA IA™
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold font-sans tracking-tight">
              Gestión de Usuarios y Perfiles
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-normal">
              Organiza tu equipo de trabajo controlando los perfiles de acceso. Define qué funcionalidades del método MAPA IA están disponibles para Administradores, Clientes y Colaboradores.
            </p>
          </div>

          {/* Quick profile simulator panel */}
          <div className="bg-slate-800/80 backdrop-blur border border-slate-700 p-4 rounded-2xl md:w-80 shrink-0 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Eye className="w-4 h-4 text-emerald-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                Simulador de Rol Activo
              </h3>
            </div>
            <p className="text-[10px] text-slate-400 mb-3 leading-normal">
              Ajusta este selector para simular cómo se reestructura la navegación y los accesos en base a tu configuración.
            </p>
            <div className="grid grid-cols-3 gap-1">
              {(['Administrador', 'Colaborador', 'Cliente'] as UserRole[]).map((role) => (
                <button
                  key={role}
                  onClick={() => onChangeSimulatedRole(role)}
                  className={`text-[10px] font-semibold py-1.5 px-2 rounded-lg transition-all cursor-pointer text-center truncate ${
                    simulatedRole === role
                      ? 'bg-blue-600 text-white shadow font-bold'
                      : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-900/90'
                  }`}
                  title={`Simular interfaz como ${role}`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Administrador Control Bar */}
      {simulatedRole === 'Administrador' && (
        <div className="bg-amber-50/55 border border-amber-200/75 p-5 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-in shadow-sm">
          <div className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-700 font-bold shrink-0 text-sm">
              👑
            </span>
            <div className="text-left">
              <h4 className="text-xs font-black text-amber-900 uppercase tracking-widest font-mono">Herramientas de Respaldo e Integridad (Administrador)</h4>
              <p className="text-[11px] text-amber-700/80 leading-relaxed mt-1">
                Como <strong className="font-bold text-amber-900">Administrador</strong>, tienes privilegios exclusivos del módulo de permisos para salvaguardar la instantánea de datos del tenant actual, restaurar copias de seguridad anteriores, o reiniciar la simulación a los valores de fábrica.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onExportJSON && (
              <button
                onClick={onExportJSON}
                className="p-2 px-3.5 text-[11px] font-black uppercase tracking-wider text-slate-700 bg-white rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer shadow-sm font-mono"
                title="Descargar copia de resguardo (JSON)"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                <span>Respaldar BD</span>
              </button>
            )}
            {onImportJSON && (
              <label className="p-2 px-3.5 text-[11px] font-black uppercase tracking-wider text-slate-700 bg-white rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer relative shadow-sm font-mono">
                <Upload className="w-3.5 h-3.5 text-slate-500" />
                <span>Restaurar Copia</span>
                <input type="file" onChange={onImportJSON} accept=".json" className="hidden" />
              </label>
            )}
            {onResetData && (
              <button
                onClick={onResetData}
                className="p-2 px-3.5 text-[11px] font-black uppercase tracking-wider text-rose-700 bg-rose-50 rounded-xl border border-rose-100 hover:bg-rose-100 hover:border-rose-200 active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer shadow-sm font-mono"
                title="Borrar todo y recargar plantilla de ejemplo"
              >
                <RotateCcw className="w-3.5 h-3.5 text-rose-500" />
                <span>Reiniciar Demo</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Navigation Sub-Tabs */}
      <div className="flex justify-between items-center bg-white border border-slate-200 p-1.5 rounded-2xl shadow-sm">
        <div className="flex gap-1">
          <button
            onClick={() => setActiveSubTab('perfiles')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
              activeSubTab === 'perfiles'
                ? 'bg-slate-100 text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            <Shield className="w-4 h-4 text-slate-505" />
            Configurar Perfiles
          </button>
          <button
            onClick={() => setActiveSubTab('usuarios')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
              activeSubTab === 'usuarios'
                ? 'bg-slate-100 text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            <Users className="w-4 h-4 text-slate-505" />
            Control de Miembros ({users.length})
          </button>
        </div>
        
        <div className="text-[10.5px] text-slate-400 px-3 hidden sm:flex items-center gap-1.5 bg-slate-50 py-1 rounded-lg border border-slate-150">
          <UserCheck className="w-3.5 h-3.5 text-blue-500" />
          <span>Viendo como: <b className="text-slate-700 font-bold">{simulatedRole}</b></span>
        </div>
      </div>

      {/* Sub-Tab 1: Configure Profile Features */}
      {activeSubTab === 'perfiles' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Profile selector side column */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-white border border-slate-200 p-4 rounded-3xl shadow-sm space-y-4">
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  1. Seleccionar Perfil
                </h3>
                <p className="text-[11px] text-slate-500">
                  Elige un perfil para listar y alternar el catálogo de sus funcionalidades.
                </p>
              </div>

              <div className="space-y-2">
                {profiles.map((prof, idx) => {
                  const isSelected = selectedProfileIndex === idx;
                  const activeFeaturesCount = Object.values(prof.features).filter(Boolean).length;
                  
                  return (
                    <button
                      key={prof.id}
                      onClick={() => setSelectedProfileIndex(idx)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-br from-blue-50 to-indigo-50/55 border-blue-200 shadow-sm ring-1 ring-blue-100'
                          : 'bg-white border-slate-150 hover:border-slate-300 hover:bg-slate-50/50'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          {idx === 0 ? (
                            <ShieldCheck className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`} />
                          ) : (
                            <User className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`} />
                          )}
                          <h4 className={`text-xs font-bold uppercase tracking-wider ${isSelected ? 'text-blue-900' : 'text-slate-800'}`}>
                            {prof.name}
                          </h4>
                        </div>
                        <p className="text-[10.5px] text-slate-500 line-clamp-1 max-w-[200px]">
                          {prof.description}
                        </p>
                      </div>

                      <div className="flex flex-col items-end shrink-0 pl-2">
                        <span className={`text-[10.5px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          isSelected ? 'bg-blue-200 text-blue-800' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {activeFeaturesCount} / 7
                        </span>
                        <span className="text-[9px] text-slate-400 mt-1 uppercase tracking-widest font-semibold">
                          Módulos
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Security Hint */}
              <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100 text-[11px] text-slate-600 leading-normal space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-amber-800 text-xs">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Seguridad de Accesos</span>
                </div>
                <p>
                  Cualquier desactivación surte efecto inmediato. Te sugerimos mantener siempre activo el acceso a <b>Reportes (Dashboard)</b> y al módulo de <b>Mapear</b> para el Colaborador.
                </p>
              </div>
            </div>
          </div>

          {/* Features configuration list */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
              
              {/* Profile details header */}
              <div className="border-b border-slate-100 pb-4 space-y-1">
                <span className="text-[9.5px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                  Perfil bajo edición
                </span>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                  <h2 className="text-xl font-bold font-sans tracking-tight text-slate-900 flex items-center gap-2">
                    {currentProfile.name}
                    <span className="text-xs font-mono font-normal text-slate-450 bg-slate-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {currentProfile.id}
                    </span>
                  </h2>
                  <span className="text-slate-400 text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Cambios autoguardados en la nube
                  </span>
                </div>
                <p className="text-xs text-slate-500 pt-0.5 leading-relaxed">
                  {currentProfile.description}
                </p>
              </div>

              {/* Grid of features */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  2. Lista de Funcionalidades y Accesos
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {featureDefinitions.map((feat) => {
                    const isEnabled = currentProfile.features[feat.key];
                    const IconComp = feat.icon;
                    
                    return (
                      <div
                        key={feat.key}
                        onClick={() => handleToggleFeature(feat.key)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between text-left select-none relative group ${
                          isEnabled
                            ? 'bg-slate-50/50 border-slate-200 shadow-sm ring-1 ring-slate-100'
                            : 'bg-slate-50/20 border-slate-150 opacity-65 hover:opacity-100 hover:border-slate-200'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div className={`p-2.5 rounded-xl border ${feat.color}`}>
                              <IconComp className="w-4 h-4" />
                            </div>
                            
                            {/* Toggle Switch */}
                            <div className={`w-8.5 h-5 rounded-full transition-colors relative flex items-center p-0.5 ${
                              isEnabled ? 'bg-emerald-500' : 'bg-slate-250'
                            }`}>
                              <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
                                isEnabled ? 'translate-x-3.5' : 'translate-x-0'
                              }`}></div>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <h4 className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                              {feat.name}
                            </h4>
                            <p className="text-[10.5px] text-slate-500 leading-normal">
                              {feat.description}
                            </p>
                          </div>
                        </div>

                        {/* Allowed badge label */}
                        <div className={`mt-3.5 pt-2 border-t text-[9.5px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                          isEnabled ? 'text-emerald-600 border-slate-100' : 'text-slate-400 border-slate-100/50'
                        }`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${isEnabled ? 'bg-emerald-500' : 'bg-slate-350'}`}></div>
                          <span>{isEnabled ? 'Acceso Autorizado' : 'Inhabilitado'}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Simulation note */}
              <div className="bg-blue-50/60 p-4 rounded-2xl border border-blue-100 space-y-1.5 text-xs text-blue-900 leading-normal">
                <div className="flex items-center gap-1.5 font-bold">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span>Sugerencia del Método MAPA™:</span>
                </div>
                <p>
                  El rol <b>Cliente</b> suele restringirse al Dashboard y el Catálogo para que exploren soluciones pre-establecidas sin intervenir en el inventario o matriz estratégica de tu equipo interno. Activa o desactiva estas casillas y verifícalo al instante usando el simulador arriba.
                </p>
              </div>

            </div>
          </div>

        </div>
      )}

      {/* Sub-Tab 2: Control of Members/Users */}
      {activeSubTab === 'usuarios' && (
        <div className="space-y-6">
          
          {/* Header controls for users */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-4 rounded-3xl shadow-sm">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por nombre, correo o perfil asignado..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-550 rounded-xl text-slate-800 text-xs focus:outline-none transition-all"
              />
            </div>
            
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
            >
              {showAddForm ? <XCircle className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {showAddForm ? 'Cerrar Registro' : 'Añadir Miembro'}
            </button>
          </div>

          {/* Add user form */}
          {showAddForm && (
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 shadow-inner space-y-4 animate-fade-in">
              <div className="border-b border-slate-200 pb-2 flex justify-between items-center">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="text-blue-500 w-4 h-4" />
                  Formulario de Nuevo Miembro de Equipo / Cliente
                </h3>
                <span className="text-[10px] text-slate-400">Todos los campos obligatorios</span>
              </div>

              {formError && (
                <div className="p-3 bg-rose-50 text-rose-800 text-xs font-medium rounded-xl border border-rose-100 flex items-center gap-2">
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleCreateUser} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ej. Martín Santillán"
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 text-xs focus:outline-none focus:border-blue-550 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="Ej. martin@empresa.com"
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 text-xs focus:outline-none focus:border-blue-550 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Perfil Asignado
                  </label>
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as UserRole)}
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 text-xs focus:outline-none focus:border-blue-550 transition-all cursor-pointer"
                  >
                    <option value="Administrador">Administrador</option>
                    <option value="Colaborador">Colaborador</option>
                    <option value="Cliente">Cliente</option>
                  </select>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 h-9"
                  >
                    <Check className="w-4 h-4" />
                    Registrar Miembro
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Members Table */}
          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400 font-bold text-left">
                    <th className="py-4 px-5">Miembro</th>
                    <th className="py-4 px-5">Correo</th>
                    <th className="py-4 px-5">Perfil (Rol)</th>
                    <th className="py-4 px-5 text-center">Estado de Entrada</th>
                    <th className="py-4 px-5 text-center">Fecha Registro</th>
                    <th className="py-4 px-5">Cambios / Auditoría</th>
                    <th className="py-4 px-5 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-400 text-xs">
                        No se encontraron miembros registrados que coincidan con la búsqueda.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((user) => {
                      const initials = user.name
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')
                        .toUpperCase();
                        
                      return (
                        <React.Fragment key={user.id}>
                          <tr className="hover:bg-slate-50/40 text-xs transition-colors group">
                            
                            {/* Name and avatar */}
                            <td className="py-3.5 px-5 font-medium text-slate-800">
                              <div className="flex items-center gap-3">
                                <div className="w-8.5 h-8.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-bold font-mono text-slate-600 flex items-center justify-center shrink-0">
                                  {initials || 'US'}
                                </div>
                                <div>
                                  <span className="font-bold block text-slate-800 text-[12.5px]">{user.name}</span>
                                  <span className="text-[9.5px] text-slate-400 font-mono">ID: {user.id}</span>
                                </div>
                              </div>
                            </td>

                            {/* Email */}
                            <td className="py-3.5 px-5 text-slate-600 font-mono">
                              {user.email}
                            </td>

                            {/* Profile Dropdown */}
                            <td className="py-3.5 px-5">
                              <div className="relative rounded-lg max-w-[150px]">
                                <select
                                  value={user.role}
                                  onChange={(e) => onUpdateUserRole(user.id, e.target.value as UserRole)}
                                  className="bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 text-[11px] py-1 px-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-250 cursor-pointer font-bold w-full transition-all"
                                >
                                  <option value="Administrador">👑 Administrador</option>
                                  <option value="Colaborador">💼 Colaborador</option>
                                  <option value="Cliente">👤 Cliente</option>
                                </select>
                              </div>
                            </td>

                            {/* Status */}
                            <td className="py-3.5 px-5 text-center">
                              <button
                                onClick={() => onToggleUserStatus(user.id)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all border ${
                                  user.active
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100/60'
                                    : 'bg-rose-50 text-rose-700 border-rose-100 hover:bg-rose-100/60'
                                }`}
                              >
                                {user.active ? (
                                  <>
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Activo
                                  </>
                                ) : (
                                  <>
                                    <XCircle className="w-3.5 h-3.5" />
                                    Inactivo
                                  </>
                                )}
                              </button>
                            </td>

                            {/* Registered at */}
                            <td className="py-3.5 px-5 text-center font-mono text-slate-400">
                              {new Date(user.createdAt).toLocaleDateString()}
                            </td>

                            {/* Audit / Last Changes Column */}
                            <td className="py-3.5 px-5">
                              <div className="flex flex-col gap-1">
                                <span className="text-[10.5px] text-slate-700 font-semibold truncate max-w-[170px] block" title={user.permissionLogs && user.permissionLogs.length > 0 ? user.permissionLogs[0].details : 'Sin cambios registrados'}>
                                  {user.permissionLogs && user.permissionLogs.length > 0 
                                    ? user.permissionLogs[0].details 
                                    : 'Sin cambios registrados'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setExpandedUserId(expandedUserId === user.id ? null : user.id)}
                                  className="text-[9.5px] font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wider flex items-center gap-1 cursor-pointer select-none self-start"
                                >
                                  <Clock className="w-3 h-3 text-blue-500" />
                                  <span>{expandedUserId === user.id ? 'Ocultar' : `Cambios (${user.permissionLogs?.length || 0})`}</span>
                                </button>
                              </div>
                            </td>

                            {/* Actions */}
                            <td className="py-3.5 px-5 text-center">
                              {user.email !== 'sergiozhansen@gmail.com' ? (
                                <button
                                  onClick={() => {
                                    if (confirm(`¿Estás seguro de que deseas eliminar a ${user.name}?`)) {
                                      onDeleteUser(user.id);
                                    }
                                  }}
                                  className="p-1 px-2 text-rose-500 hover:bg-rose-50 hover:text-rose-700 rounded-lg group-hover:opacity-100 opacity-80 transition-all cursor-pointer inline-flex items-center gap-0.5"
                                  title="Eliminar miembro"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span className="text-[9.5px] font-semibold invisible group-hover:visible">Quitar</span>
                                </button>
                              ) : (
                                <span className="text-[10px] text-slate-400 font-medium italic">Owner Principal</span>
                              )}
                            </td>

                          </tr>

                          {/* Collapsible logs list block */}
                          {expandedUserId === user.id && (
                            <tr className="bg-slate-50/30">
                              <td colSpan={7} className="p-4 bg-slate-50/50 border-b border-slate-150">
                                <div className="bg-white border border-slate-250 rounded-2xl p-4 shadow-sm space-y-3 max-w-4xl max-h-72 overflow-y-auto animate-fade-in">
                                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                                    <h4 className="text-xs font-bold text-slate-750 uppercase tracking-wider flex items-center gap-1.5 font-sans">
                                      <History className="w-3.5 h-3.5 text-blue-600" />
                                      Historial de Permisos para <span className="text-blue-700 font-extrabold">{user.name}</span>
                                    </h4>
                                    <span className="text-[9px] text-slate-400 bg-slate-100/70 border border-slate-200 px-2 py-0.5 rounded-md font-bold uppercase tracking-wide">Últimas 5 modificaciones</span>
                                  </div>
                                  
                                  {(!user.permissionLogs || user.permissionLogs.length === 0) ? (
                                    <p className="text-xs text-slate-450 italic py-2 pl-2">No se registran modificaciones de permisos para este usuario.</p>
                                  ) : (
                                    <div className="relative border-l border-slate-150 ml-3.5 pl-5 py-1 space-y-3.5">
                                      {user.permissionLogs.slice(0, 5).map((log) => (
                                        <div key={log.id} className="relative text-[11px] leading-relaxed">
                                          {/* Timeline Bullet marker */}
                                          <div className="absolute -left-[25.5px] top-1.5 w-2 h-2 rounded-full bg-blue-500 border-2 border-white ring-4 ring-blue-50"></div>
                                          
                                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-slate-600">
                                            <span className="font-bold text-slate-800">{log.details}</span>
                                            <span className="text-[10px] text-slate-400 font-mono bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded">
                                              {new Date(log.timestamp).toLocaleString('es-ES', {
                                                year: 'numeric',
                                                month: '2-digit',
                                                day: '2-digit',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                                second: '2-digit'
                                              })}
                                            </span>
                                          </div>
                                          
                                          <div className="text-[9.5px] text-slate-400 mt-1 flex items-center gap-1">
                                            <span>Modificación realizada por:</span>
                                            <span className="font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded font-mono border border-slate-150">{log.modifiedBy}</span>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
