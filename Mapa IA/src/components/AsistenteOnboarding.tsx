import React, { useState } from 'react';
import {
  Check,
  AlertCircle,
  Building2,
  User,
  Globe,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  Database,
  Lock,
  ArrowRight,
  ArrowLeft,
  Copy,
  Plus,
  RefreshCw,
  CheckCircle2,
  Server
} from 'lucide-react';
import { ClientInstance, UserRole } from '../types';

interface AsistenteOnboardingProps {
  onInstanceCreated: (instance: ClientInstance) => void;
  activeInstance: ClientInstance | null;
  onSelectInstance: (instance: ClientInstance | null) => void;
  savedInstances: ClientInstance[];
}

const PRESET_COUNTRIES = [
  { code: 'CL', name: 'Chile', prefix: '+56', docName: 'RUT' },
  { code: 'AR', name: 'Argentina', prefix: '+54', docName: 'DNI' },
  { code: 'MX', name: 'México', prefix: '+52', docName: 'RFC' },
  { code: 'CO', name: 'Colombia', prefix: '+57', docName: 'NIT / CC' },
  { code: 'ES', name: 'España', prefix: '+34', docName: 'NIF / DNI' },
  { code: 'OTHER', name: 'Otro país', prefix: '+1', docName: 'Doc. Identidad' }
];

export default function AsistenteOnboarding({
  onInstanceCreated,
  activeInstance,
  onSelectInstance,
  savedInstances
}: AsistenteOnboardingProps) {
  // Wizard steps: 'tipo' | 'pais' | 'documentos' | 'datos_fiscales' | 'complementarios' | 'confirmar' | 'exito'
  const [step, setStep] = useState<'tipo' | 'pais' | 'documentos' | 'complementarios' | 'confirmar' | 'exito'>('tipo');
  
  // Selection and form data
  const [tipoCliente, setTipoCliente] = useState<'individual' | 'empresa'>('individual');
  const [selectedCountry, setSelectedCountry] = useState<typeof PRESET_COUNTRIES[0]>(PRESET_COUNTRIES[0]);
  const [customCountryName, setCustomCountryName] = useState('');
  const [customCountryPrefix, setCustomCountryPrefix] = useState('');
  const [customDocLabel, setCustomDocLabel] = useState('NIE / Pasaporte');
  
  // Document inputs
  const [docPersonal, setDocPersonal] = useState('');
  const [docEmpresa, setDocEmpresa] = useState('');
  
  // Complementary inputs
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [direccion, setDireccion] = useState('');
  const [emailAdmin, setEmailAdmin] = useState('');
  const [telefonoNumero, setTelefonoNumero] = useState('');
  
  // Validation feedback state
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Created output
  const [lastCreatedInstance, setLastCreatedInstance] = useState<ClientInstance | null>(null);
  const [copiedText, setCopiedText] = useState(false);

  // Modulo 11 Chile Validator
  const validateChileRut = (rut: string): { isValid: boolean; cleaned: string; error?: string } => {
    const cleaned = rut.replace(/\./g, '').replace(/ /g, '').trim();
    if (!/^[0-9]+-[0-9kK]$/.test(cleaned)) {
      return { 
        isValid: false, 
        cleaned, 
        error: 'Formato incorrecto para Chile. Debe ser xxxxxxxx-x (sin puntos y con guion, ej: 12345678-K).' 
      };
    }
    
    const parts = cleaned.split('-');
    const numStr = parts[0];
    const dvInput = parts[1].toUpperCase();
    
    if (numStr.length < 7 || numStr.length > 8) {
      return { 
        isValid: false, 
        cleaned, 
        error: 'El cuerpo numérico del RUT debe tener entre 7 y 8 dígitos.' 
      };
    }
    
    // Checksum calculation (modulo 11)
    let sum = 0;
    let multiplier = 2;
    for (let i = numStr.length - 1; i >= 0; i--) {
      sum += parseInt(numStr.charAt(i), 10) * multiplier;
      multiplier = multiplier === 7 ? 2 : multiplier + 1;
    }
    const expectedDvNum = 11 - (sum % 11);
    let expectedDv = '';
    if (expectedDvNum === 11) expectedDv = '0';
    else if (expectedDvNum === 10) expectedDv = 'K';
    else expectedDv = expectedDvNum.toString();
    
    if (dvInput !== expectedDv) {
      return { 
        isValid: false, 
        cleaned, 
        error: `RUT inválido según el Algoritmo Módulo 11. El dígito verificador esperado para el número '${numStr}' es '${expectedDv}', pero ingresaste '${dvInput}'.` 
      };
    }
    
    return { isValid: true, cleaned };
  };

  // Argentina DNI Validator
  const validateArgentinaDniNum = (num: string): { isValid: boolean; cleaned: string; error?: string } => {
    const cleaned = num.replace(/\./g, '').replace(/ /g, '').trim();
    if (!/^[0-9]{7,8}$/.test(cleaned)) {
      return {
        isValid: false,
        cleaned,
        error: 'El DNI de Argentina debe constar exclusivamente de 7 u 8 dígitos (ej: 34567890).'
      };
    }
    return { isValid: true, cleaned };
  };

  // Generic Val
  const validateGenericDoc = (text: string, label: string): { isValid: boolean; cleaned: string; error?: string } => {
    const trimmed = text.trim();
    if (trimmed.length < 5) {
      return {
        isValid: false,
        cleaned: trimmed,
        error: `El documento (${label}) debe tener al menos 5 caracteres válidos.`
      };
    }
    return { isValid: true, cleaned: trimmed };
  };

  // Navigation handlers with validations
  const validateCurrentStep = (): boolean => {
    const newErrors: Record<string, string> = {};
    const countryName = selectedCountry.code === 'OTHER' ? customCountryName : selectedCountry.name;
    const countryPrefix = selectedCountry.code === 'OTHER' ? customCountryPrefix : selectedCountry.prefix;

    if (step === 'pais') {
      if (selectedCountry.code === 'OTHER') {
        if (!customCountryName.trim()) {
          newErrors.customCountry = 'Debes especificar el nombre del país.';
        }
        if (!customCountryPrefix.trim() || !/^\+[0-9]+$/.test(customCountryPrefix.trim())) {
          newErrors.customPrefix = 'Ingresa un código internacional válido (ej: +34).';
        }
      }
    }

    if (step === 'documentos') {
      const docLabel = selectedCountry.code === 'OTHER' ? customDocLabel : selectedCountry.docName;
      
      // Personal representative / professional doc
      if (selectedCountry.code === 'CL') {
        const check = validateChileRut(docPersonal);
        if (!check.isValid) {
          newErrors.docPersonal = check.error || '';
        }
      } else if (selectedCountry.code === 'AR') {
        const check = validateArgentinaDniNum(docPersonal);
        if (!check.isValid) {
          newErrors.docPersonal = check.error || '';
        }
      } else {
        const check = validateGenericDoc(docPersonal, docLabel);
        if (!check.isValid) {
          newErrors.docPersonal = check.error || '';
        }
      }

      // Enterprise doc if enterprise selected
      if (tipoCliente === 'empresa') {
        const entLabel = selectedCountry.code === 'CL' ? 'RUT de Empresa' : selectedCountry.code === 'AR' ? 'CUIT / Registro' : 'Identificación Fiscal de Empresa';
        if (selectedCountry.code === 'CL') {
          const check = validateChileRut(docEmpresa);
          if (!check.isValid) {
            newErrors.docEmpresa = `RUT Empresa: ${check.error}`;
          }
        } else if (selectedCountry.code === 'AR') {
          // CUIT handles 11 numeric digits normally, but user requested registration number is OK too. Let's do simple check.
          const cleaned = docEmpresa.replace(/-/g, '').replace(/ /g, '').trim();
          if (cleaned.length < 8 || !/^[0-9]+$/.test(cleaned)) {
            newErrors.docEmpresa = 'Para Argentina, el CUIT / Registro debe constar de números únicamente (mínimo 8 dígitos).';
          }
        } else {
          const check = validateGenericDoc(docEmpresa, entLabel);
          if (!check.isValid) {
            newErrors.docEmpresa = check.error || '';
          }
        }
      }
    }

    if (step === 'complementarios') {
      if (!nombreCompleto.trim()) {
        newErrors.nombreCompleto = tipoCliente === 'empresa' ? 'Código de Razón Social es requerido.' : 'El Nombre completo es requerido.';
      }
      if (!direccion.trim()) {
        newErrors.direccion = 'La dirección física / comercial es requerida.';
      }
      if (!emailAdmin.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAdmin.trim())) {
        newErrors.emailAdmin = 'Ingresa un correo electrónico del administrador válido.';
      }
      if (!telefonoNumero.trim() || !/^[0-9]+$/.test(telefonoNumero.replace(/[- ]/g, ''))) {
        newErrors.telefonoNumero = 'Ingresa un número telefónico válido (solo dígitos y espacios/guion).';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateCurrentStep()) {
      if (step === 'tipo') setStep('pais');
      else if (step === 'pais') setStep('documentos');
      else if (step === 'documentos') setStep('complementarios');
      else if (step === 'complementarios') setStep('confirmar');
    }
  };

  const prevStep = () => {
    if (step === 'pais') setStep('tipo');
    else if (step === 'documentos') setStep('pais');
    else if (step === 'complementarios') setStep('documentos');
    else if (step === 'confirmar') setStep('complementarios');
  };

  const getStepHeadline = () => {
    if (step === 'tipo') return 'Tipo de Organización';
    if (step === 'pais') return 'País e Internacion.';
    if (step === 'documentos') return 'Identificaciones';
    if (step === 'complementarios') return 'Datos Generales';
    if (step === 'confirmar') return 'Resumen y Contrato';
    return '¡Instancia Creada!';
  };

  const handleCreateInstance = () => {
    const finalCountry = selectedCountry.code === 'OTHER' ? customCountryName : selectedCountry.name;
    const finalPrefix = selectedCountry.code === 'OTHER' ? customCountryPrefix : selectedCountry.prefix;
    const finalDocLabel = selectedCountry.code === 'OTHER' ? customDocLabel : selectedCountry.docName;
    
    const cleanPhone = `${finalPrefix} ${telefonoNumero.trim()}`;
    const generatedSchemaId = `db-inst-${finalCountry.toLowerCase().replace(/[^a-z]/g, '')}-${nombreCompleto.toLowerCase().slice(0,6).replace(/[^a-z]/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
    
    const newInstance: ClientInstance = {
      id: `CLI-${Math.floor(100 + Math.random() * 900)}`,
      tipoCliente,
      pais: finalCountry,
      codigoTelefono: finalPrefix,
      tipoDocumentoLabel: finalDocLabel,
      documentoIdentidad: docPersonal.trim(),
      documentoEmpresa: tipoCliente === 'empresa' ? docEmpresa.trim() : undefined,
      nombreCliente: nombreCompleto.trim(),
      direccion: direccion.trim(),
      emailAdmin: emailAdmin.trim(),
      telefono: cleanPhone,
      createdAt: new Date().toISOString(),
      databaseSchemaId: generatedSchemaId
    };

    setLastCreatedInstance(newInstance);
    onInstanceCreated(newInstance);
    setStep('exito');
  };

  const handleCopySchema = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const resetAssistantForm = () => {
    setStep('tipo');
    setTipoCliente('individual');
    setSelectedCountry(PRESET_COUNTRIES[0]);
    setCustomCountryName('');
    setCustomCountryPrefix('');
    setCustomDocLabel('NIE / Pasaporte');
    setDocPersonal('');
    setDocEmpresa('');
    setNombreCompleto('');
    setDireccion('');
    setEmailAdmin('');
    setTelefonoNumero('');
    setErrors({});
  };

  return (
    <div id="asistente-onboarding-section" className="bg-white border border-slate-200 rounded-3xl shadow-lg hover:shadow-xl transition-all overflow-hidden flex flex-col">
      {/* Top Gradient Header */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-indigo-800 p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="bg-indigo-600/60 text-white text-[9.5px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-widest border border-indigo-400/30">
            METODOLOGÍA MAPA IA™ 2026
          </span>
          <h2 className="text-xl font-black tracking-tight flex items-center gap-2">
            <Sparkles className="w-5.5 h-5.5 text-blue-300" />
            Asistente Inteligente de Onboarding
          </h2>
          <p className="text-xs text-indigo-150 max-w-xl">
            SOP de incorporación virtual automatizado para aprovisionar instancias aisladas con autenticación propietaria y seguridad fiscal de grado multinacional.
          </p>
        </div>

        {/* Existing instances pills selection */}
        {savedInstances.length > 0 && (
          <div className="bg-black/20 p-2.5 rounded-2xl border border-white/10 space-y-1 shrink-0">
            <span className="text-[10px] text-indigo-200 font-bold uppercase tracking-wider block">Región de Instancias Activas</span>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => onSelectInstance(null)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all border cursor-pointer ${
                  activeInstance === null
                    ? 'bg-blue-500 text-white border-blue-400'
                    : 'bg-white/10 text-slate-100 hover:bg-white/15 border-transparent'
                }`}
              >
                🌍 Demo Sandbox
              </button>
              {savedInstances.map(inst => (
                <button
                  key={inst.id}
                  onClick={() => onSelectInstance(inst)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all border flex items-center gap-1 cursor-pointer ${
                    activeInstance?.id === inst.id
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : 'bg-white/10 text-slate-100 hover:bg-white/15 border-transparent'
                  }`}
                >
                  <Server className="w-2.5 h-2.5 shrink-0" />
                  <span className="max-w-[120px] truncate">{inst.nombreCliente}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 p-6 md:p-8 flex flex-col md:flex-row gap-8">
        
        {/* Step Guide List */}
        <div className="w-full md:w-64 bg-slate-50 rounded-2xl p-4 border border-slate-150 shrink-0 space-y-4">
          <div className="space-y-1">
            <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest font-mono">Flujo del onboarding</span>
            <h4 className="text-xs font-black text-slate-800 uppercase">Estado: {getStepHeadline()}</h4>
          </div>
          
          <div className="space-y-1">
            {[
              { id: 'tipo', num: '1', label: 'Estructura Organizacional' },
              { id: 'pais', num: '2', label: 'Origen Territorial' },
              { id: 'documentos', num: '3', label: 'Validación Fiscal' },
              { id: 'complementarios', num: '4', label: 'Datos de Contacto' },
              { id: 'confirmar', num: '5', label: 'Aprovisionamiento' }
            ].map((s, idx) => {
              const order = ['tipo', 'pais', 'documentos', 'complementarios', 'confirmar', 'exito'];
              const currentIdx = order.indexOf(step);
              const thisIdx = order.indexOf(s.id);
              const isPast = thisIdx < currentIdx;
              const isCurrent = thisIdx === currentIdx;

              return (
                <div key={s.id} className="flex items-center gap-3 py-2 pr-1.5 transition-all">
                  <span className={`w-6 h-6 rounded-full text-[10.5px] font-extrabold flex items-center justify-center border font-mono transition-all ${
                    isPast 
                      ? 'bg-emerald-600 border-emerald-500 text-white' 
                      : isCurrent 
                        ? 'bg-blue-600 border-blue-500 text-white shadow-sm scale-110' 
                        : 'bg-white border-slate-200 text-slate-400'
                  }`}>
                    {isPast ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : s.num}
                  </span>
                  <div className="text-left">
                    <p className={`text-[11.5px] font-bold transition-all ${
                      isCurrent ? 'text-blue-700' : isPast ? 'text-slate-700 font-semibold' : 'text-slate-400'
                    }`}>
                      {s.label}
                    </p>
                    {isCurrent && (
                      <span className="text-[8.5px] text-blue-500 bg-blue-50 px-1 border border-blue-100 rounded font-bold uppercase tracking-wider block mt-0.5 max-w-max">
                        En curso
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-slate-200/80 pt-4 mt-2 space-y-2">
            <div className="text-[10px] text-slate-500 flex items-start gap-1.5 leading-relaxed bg-blue-50/50 p-2.5 rounded-xl border border-blue-100/50">
              <Lock className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
              <span>
                Esta información servirá para crear una base de datos segura y aislada físicamente para cada cliente (Instancia Multitenant).
              </span>
            </div>
          </div>
        </div>

        {/* Form Body Context */}
        <div className="flex-1 min-h-[380px] flex flex-col justify-between">
          
          {/* STEP 1: TipoCliente */}
          {step === 'tipo' && (
            <div className="space-y-6 animate-fade-in text-left">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest font-mono">Paso 1 de 5</span>
                <h3 className="text-lg font-black text-slate-900 leading-tight">¿Qué estructura de negocio deseas diagnosticar?</h3>
                <p className="text-xs text-slate-500 max-w-xl">
                  Selecciona la categoría operativa correspondiente. Esto definirá el tipo de cuestionario y los formularios fiscales vinculados al plan de automatización de 30 días.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setTipoCliente('individual');
                    nextStep();
                  }}
                  className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-4 group hover:scale-[1.01] ${
                    tipoCliente === 'individual'
                      ? 'border-blue-500 bg-blue-50/40 ring-1 ring-blue-400'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/30'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="p-3 bg-blue-100/60 rounded-xl group-hover:bg-blue-100 transition-all">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    {tipoCliente === 'individual' && (
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-850">Profesional Independiente</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Freelancers, consultores, médicos, abogados o creadores que manejan su propia operación personal día a día.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setTipoCliente('empresa');
                    nextStep();
                  }}
                  className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-4 group hover:scale-[1.01] ${
                    tipoCliente === 'empresa'
                      ? 'border-blue-500 bg-blue-50/40 ring-1 ring-blue-400'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/30'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="p-3 bg-indigo-100/60 rounded-xl group-hover:bg-indigo-100 transition-all">
                      <Building2 className="w-6 h-6 text-indigo-600" />
                    </div>
                    {tipoCliente === 'empresa' && (
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-850">Empresa Consolidada</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Organizaciones con equipos de trabajo, áreas operativas separadas de marketing/ventas, con roles distribuidos.
                    </p>
                  </div>
                </button>
              </div>

              <div className="mt-2 bg-slate-50 rounded-2xl p-4 border border-slate-150 flex items-start gap-3">
                <span className="p-1.5 bg-blue-100 text-blue-600 rounded-lg text-xs font-bold leading-none font-mono">¡Tip!</span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Para el modelo de <strong>Profesional Independiente</strong>, solo requeriremos tus datos personales de identificación; mientras que para una <strong>Empresa</strong>, solicitaremos el RUT Empresa/CUIT tributario correspondiente.
                </p>
              </div>
            </div>
          )}

          {/* STEP 2: Origen Territorial / País */}
          {step === 'pais' && (
            <div className="space-y-6 animate-fade-in text-left">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest font-mono">Paso 2 de 5</span>
                <h3 className="text-lg font-black text-slate-900 leading-tight">Origen Territorial y Red Telefónica</h3>
                <p className="text-xs text-slate-500 max-w-xl">
                  Selecciona el país de residencia fiscal de tu actividad. El país de origen determina dinámicamente las reglas estrictas de validación de identidad e impuestos.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PRESET_COUNTRIES.map((ct) => (
                  <button
                    key={ct.code}
                    type="button"
                    onClick={() => {
                      setSelectedCountry(ct);
                      if (ct.code !== 'OTHER') {
                        setErrors({});
                      }
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                      selectedCountry.code === ct.code
                        ? 'border-blue-500 bg-blue-50/40 ring-1 ring-blue-400 font-bold'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-800">{ct.name}</span>
                      <span className="text-[10px] text-slate-400 font-mono font-bold bg-slate-100 px-1 rounded">{ct.prefix}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 block uppercase tracking-wider font-semibold font-mono">
                      Formato {ct.docName}
                    </span>
                  </button>
                ))}
              </div>

              {/* Other option fields input */}
              {selectedCountry.code === 'OTHER' && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4 animate-fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide block">Nombre del País</label>
                      <input
                        type="text"
                        placeholder="Ej: España, Colombia..."
                        value={customCountryName}
                        onChange={(e) => setCustomCountryName(e.target.value)}
                        className="bg-white border border-slate-300 rounded-lg text-xs py-2 px-3 w-full focus:outline-none focus:ring-1 focus:ring-blue-300 font-medium"
                      />
                      {errors.customCountry && <p className="text-[10px] text-rose-600 font-semibold">{errors.customCountry}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide block">Código Telefónico</label>
                      <input
                        type="text"
                        placeholder="Ej: +34, +57"
                        value={customCountryPrefix}
                        onChange={(e) => setCustomCountryPrefix(e.target.value)}
                        className="bg-white border border-slate-300 rounded-lg text-xs py-2 px-3 w-full focus:outline-none focus:ring-1 focus:ring-blue-300 font-mono font-bold text-slate-700"
                      />
                      {errors.customPrefix && <p className="text-[10px] text-rose-600 font-semibold">{errors.customPrefix}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide block">Etiq. del Documento</label>
                      <input
                        type="text"
                        placeholder="Ej: NIE, NIF, Pasaporte"
                        value={customDocLabel}
                        onChange={(e) => setCustomDocLabel(e.target.value)}
                        className="bg-white border border-slate-300 rounded-lg text-xs py-2 px-3 w-full focus:outline-none focus:ring-1 focus:ring-blue-300 font-medium"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center pt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Regresar
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-sm shadow-blue-100"
                >
                  Siguiente
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Documentación y Validación de Identidad */}
          {step === 'documentos' && (
            <div className="space-y-5 animate-fade-in text-left">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest font-mono">Paso 3 de 5</span>
                <h3 className="text-lg font-black text-slate-900 leading-tight">Validación y Registro de Identidad Fiscal</h3>
                <p className="text-xs text-slate-500 max-w-xl">
                  Por favor proporciona tu documentación según la legislación de tu país de origen. Nuestro motor realizará la validación correspondiente para resguardar la identidad de tu instancia física.
                </p>
              </div>

              {/* Informative block depending on country */}
              {selectedCountry.code === 'CL' && (
                <div className="bg-blue-50/80 border border-blue-150 p-4 rounded-xl space-y-1.5">
                  <span className="text-[10px] font-bold text-blue-800 uppercase tracking-wider block font-sans">
                    🇨🇱 Regla Especial: Chile (Algoritmo Módulo 11)
                  </span>
                  <p className="text-xs text-blue-700 leading-relaxed">
                    El RUT (Rol Único Tributario) es el identificador fiscal único en Chile. Consta exclusivamente de un cuerpo numérico seguido de un guion y un dígito verificador calculado matemáticamente (Algoritmo Módulo 11). El formato válido requerido por este onboarding es <strong>xxxxxxxx-x</strong> (ej: <code>12345678-K</code>) sin puntos de miles.
                  </p>
                </div>
              )}

              {selectedCountry.code === 'AR' && (
                <div className="bg-amber-50/80 border border-amber-150 p-4 rounded-xl space-y-1.5">
                  <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block font-sans">
                    🇦🇷 Regla Especial: Argentina (DNI 8 dígitos)
                  </span>
                  <p className="text-xs text-amber-700 leading-relaxed">
                    El Documento Nacional de Identidad (DNI) consta de un cuerpo exclusivo de 7 u 8 dígitos. Se puede ingresar con o sin puntos de miles y carece de dígito verificador.
                  </p>
                </div>
              )}

              {selectedCountry.code !== 'CL' && selectedCountry.code !== 'AR' && (
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider block font-sans">
                    🌍 Regla General: {selectedCountry.code === 'OTHER' ? customCountryName : selectedCountry.name}
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Proporciona el formato estándar de documento local para {selectedCountry.docName || customDocLabel}. No se exige un dígito verificador para el registro de tu región territorial.
                  </p>
                </div>
              )}

              <div className="space-y-4 bg-slate-50/40 border border-slate-200/60 p-5 rounded-2xl">
                
                {/* REPRESENTATIVE PERSONAL DOCUMENT */}
                <div className="space-y-1.5">
                  <label className="text-[11.5px] font-bold text-slate-750 flex items-center justify-between">
                    <span>
                      {selectedCountry.code === 'AR' 
                        ? 'DNI Personal (Representante / Profesional)' 
                        : selectedCountry.code === 'CL' 
                          ? 'RUT Personal (Representante / Profesional)' 
                          : `${selectedCountry.docName || customDocLabel} Personal`} <span className="text-rose-500">*</span>
                    </span>
                    <span className="text-[10px] text-slate-450 font-mono font-medium font-bold">Requerido</span>
                  </label>
                  <input
                    type="text"
                    value={docPersonal}
                    onChange={(e) => setDocPersonal(e.target.value)}
                    placeholder={
                      selectedCountry.code === 'CL' 
                        ? 'Ej: 12345678-K' 
                        : selectedCountry.code === 'AR' 
                          ? 'Ej: 34567890 (DNI de 8 dígitos)' 
                          : `Ingresa número de ${selectedCountry.docName || customDocLabel}`
                    }
                    className="bg-white border border-slate-300 rounded-xl text-xs py-2.5 px-3.5 w-full focus:outline-none focus:ring-1 focus:ring-blue-300 font-mono font-bold"
                  />
                  {errors.docPersonal ? (
                    <div className="text-[10.5px] text-rose-600 font-bold flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.docPersonal}</span>
                    </div>
                  ) : (
                    <span className="text-[9.5px] text-slate-400 block font-sans">
                      {selectedCountry.code === 'CL' ? 'Ingresa sin puntos, con guion y dígito verificador en mayúsculas o minúsculas.' : 'Ingresa sin guiones ni caracteres raros.'}
                    </span>
                  )}
                </div>

                {/* ENTERPRISE FISCAL DOCUMENT (Tax identification) if enterprise */}
                {tipoCliente === 'empresa' && (
                  <div className="space-y-1.5 border-t border-slate-100 pt-4 mt-4 animate-fade-in">
                    <label className="text-[11.5px] font-bold text-slate-750 flex items-center justify-between">
                      <span>
                        {selectedCountry.code === 'CL' 
                          ? 'RUT de la Empresa (Persona Jurídica)' 
                          : selectedCountry.code === 'AR' 
                            ? 'CUIT / Número Registro Empresaria (Empresa)' 
                            : `Identidad Fiscal de la Empresa (${selectedCountry.docName || customDocLabel})`} <span className="text-rose-500">*</span>
                      </span>
                      <span className="bg-emerald-100 text-emerald-800 text-[8.5px] font-extrabold uppercase px-1.5 rounded tracking-wide leading-none py-0.5">Empresa Obligatorio</span>
                    </label>
                    <input
                      type="text"
                      value={docEmpresa}
                      onChange={(e) => setDocEmpresa(e.target.value)}
                      placeholder={
                        selectedCountry.code === 'CL' 
                          ? 'Ej: 76543210-K' 
                          : selectedCountry.code === 'AR' 
                            ? 'Ej: 30-76543210-9 o CUIT' 
                            : 'Identificador fiscal comercial'
                      }
                      className="bg-white border border-slate-300 rounded-xl text-xs py-2.5 px-3.5 w-full focus:outline-none focus:ring-1 focus:ring-blue-300 font-mono font-bold"
                    />
                    {errors.docEmpresa && (
                      <div className="text-[10.5px] text-rose-600 font-bold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.docEmpresa}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center pt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Regresar
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-sm shadow-blue-100"
                >
                  Siguiente
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Información Complementaria */}
          {step === 'complementarios' && (
            <div className="space-y-4 animate-fade-in text-left">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest font-mono">Paso 4 de 5</span>
                <h3 className="text-lg font-black text-slate-900 leading-tight">Información Complementaria de Contacto</h3>
                <p className="text-xs text-slate-500">
                  Completa los campos de contacto del administrador oficial de la cuenta corporativa.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50/40 border border-slate-200/60 p-5 rounded-2xl">
                
                {/* Business name / Full name */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide block">
                    {tipoCliente === 'empresa' ? 'Nombre o Razón Social de la Empresa' : 'Nombre Completo del Profesional'} <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={nombreCompleto}
                      onChange={(e) => setNombreCompleto(e.target.value)}
                      placeholder={tipoCliente === 'empresa' ? 'Ej: Hansen Automatizaciones S.A.' : 'Ej: Sergio Hansen'}
                      className="bg-white border border-slate-300 rounded-xl text-xs py-2.5 pl-10 pr-4 w-full focus:outline-none focus:ring-1 focus:ring-blue-300 font-semibold"
                    />
                  </div>
                  {errors.nombreCompleto && <p className="text-[10px] text-rose-600 font-semibold">{errors.nombreCompleto}</p>}
                </div>

                {/* Email address */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide block">Correo del Administrador <span className="text-rose-500">*</span></label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      value={emailAdmin}
                      onChange={(e) => setEmailAdmin(e.target.value)}
                      placeholder="Ej: admin_onboarding@hansen.com"
                      className="bg-white border border-slate-300 rounded-xl text-xs py-2.5 pl-10 pr-4 w-full focus:outline-none focus:ring-1 focus:ring-blue-300 font-medium"
                    />
                  </div>
                  {errors.emailAdmin && <p className="text-[10px] text-rose-600 font-semibold">{errors.emailAdmin}</p>}
                </div>

                {/* Telephone */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide block">Teléfono de Enlace <span className="text-rose-500">*</span></label>
                  <div className="flex border border-slate-300 rounded-xl bg-white overflow-hidden">
                    <span className="bg-slate-100 px-3 py-2.5 text-xs font-mono font-bold text-slate-500 border-r border-slate-200 select-none flex items-center shrink-0">
                      {selectedCountry.code === 'OTHER' ? customCountryPrefix : selectedCountry.prefix}
                    </span>
                    <input
                      type="text"
                      value={telefonoNumero}
                      onChange={(e) => setTelefonoNumero(e.target.value)}
                      placeholder="987654321"
                      className="bg-transparent text-xs py-2.5 px-3 w-full focus:outline-none font-mono font-bold"
                    />
                  </div>
                  {errors.telefonoNumero && <p className="text-[10px] text-rose-600 font-semibold">{errors.telefonoNumero}</p>}
                </div>

                {/* Physical address */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide block">Dirección Física o Comercial <span className="text-rose-500">*</span></label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={direccion}
                      onChange={(e) => setDireccion(e.target.value)}
                      placeholder="Calle Principal #123, Ciudad"
                      className="bg-white border border-slate-300 rounded-xl text-xs py-2.5 pl-10 pr-4 w-full focus:outline-none focus:ring-1 focus:ring-blue-300 font-medium"
                    />
                  </div>
                  {errors.direccion && <p className="text-[10px] text-rose-600 font-semibold">{errors.direccion}</p>}
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Regresar
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-sm shadow-blue-100"
                >
                  Siguiente
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Confirmar Resumen */}
          {step === 'confirmar' && (
            <div className="space-y-5 animate-fade-in text-left">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest font-mono">Paso 5 de 5</span>
                <h3 className="text-lg font-black text-slate-900 leading-tight">Aprovisionamiento Dinámico de Instancia</h3>
                <p className="text-xs text-slate-500">
                  Por favor, revisa detalladamente que tu información fiscal sea verídica. Al confirmar, nuestro backend creará una base de datos físicamente aislada e independiente con un esquema de seguridad restringido.
                </p>
              </div>

              <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono">Tipo de Organización</span>
                    <span className="font-extrabold text-slate-800 text-sm mt-0.5 flex items-center gap-1.5">
                      {tipoCliente === 'empresa' ? (
                        <>
                          <Building2 className="w-4 h-4 text-indigo-600" />
                          Empresa Consolidada
                        </>
                      ) : (
                        <>
                          <User className="w-4 h-4 text-blue-600" />
                          Profesional Independiente
                        </>
                      )}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono">País Tributario</span>
                    <span className="font-extrabold text-slate-800 text-sm mt-0.5 flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-blue-600" />
                      {selectedCountry.code === 'OTHER' ? customCountryName : selectedCountry.name} ({selectedCountry.code === 'OTHER' ? customCountryPrefix : selectedCountry.prefix})
                    </span>
                  </div>

                  <div className="border-t border-slate-200/50 pt-3">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono">Documento Identidad (Personal)</span>
                    <span className="font-mono font-bold text-slate-800 text-sm block mt-0.5">
                      {docPersonal}
                    </span>
                    <span className="text-[9px] text-blue-600 font-bold block uppercase tracking-wider mt-0.5">
                      {selectedCountry.code === 'OTHER' ? customDocLabel : selectedCountry.docName} Validado
                    </span>
                  </div>

                  {tipoCliente === 'empresa' && (
                    <div className="border-t border-slate-200/50 pt-3">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono">Estructura Fiscal (Empresa)</span>
                      <span className="font-mono font-bold text-slate-800 text-sm block mt-0.5">
                        {docEmpresa}
                      </span>
                      <span className="text-[9px] text-emerald-600 font-bold block uppercase tracking-wider mt-0.5">
                        RUT Empresa / CUIT Registrado
                      </span>
                    </div>
                  )}

                  <div className="border-t border-slate-200/50 pt-3 sm:col-span-2">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono">Contacto y Razón Social</span>
                    <p className="font-extrabold text-slate-800 text-sm mt-0.5">{nombreCompleto}</p>
                    <p className="text-slate-550 text-[11px] mt-0.5 font-mono">{emailAdmin} | Tel: {selectedCountry.code === 'OTHER' ? customCountryPrefix : selectedCountry.prefix} {telefonoNumero}</p>
                    <p className="text-slate-450 text-[10px] mt-0.5 italic">{direccion}</p>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-3.5 space-y-2">
                  <div className="flex items-center gap-2 text-[10.5px] font-bold text-emerald-850 bg-emerald-50 border border-emerald-100 p-2.5 rounded-xl">
                    <Database className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      Infraestructura Aislada Lista: Se creará el ID de esquema de tenant privado bajo arquitectura multitenant para {nombreCompleto}.
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Corregir Datos
                </button>
                <button
                  type="button"
                  onClick={handleCreateInstance}
                  className="px-6 py-2.5 bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-black rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-indigo-100 animate-pulse hover:animate-none"
                >
                  <Server className="w-4 h-4 text-indigo-200" />
                  Aprovisionar Mi Instancia Aislada
                </button>
              </div>
            </div>
          )}

          {/* SUCCESS BANNER */}
          {step === 'exito' && lastCreatedInstance && (
            <div className="space-y-6 animate-fade-in text-left">
              <div className="bg-emerald-50 border border-emerald-250 p-6 rounded-3xl text-left space-y-4 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center shrink-0 border border-emerald-200">
                    <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                  </div>
                  <div className="space-y-1">
                    <span className="bg-emerald-600 text-white text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Éxito de Aprovisionamiento
                    </span>
                    <h3 className="text-lg font-black text-slate-900 leading-tight">Instancia Validada y Creada con Éxito</h3>
                    <p className="text-xs text-slate-600">
                      El asistente ha validado la documentación tributaria y ha creado la base de datos asociada de manera independiente.
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-4.5 space-y-3.5">
                  <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                    <Database className="w-4 h-4 text-blue-600" />
                    Parámetros del Entorno de Ejecución Aislado
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11.5px] leading-normal font-mono">
                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150">
                      <span className="text-[9.5px] text-slate-400 font-bold block uppercase tracking-wider font-sans">ID Interno de Instancia</span>
                      <span className="font-bold text-slate-800 font-mono text-xs">{lastCreatedInstance.id}</span>
                    </div>

                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150 relative group">
                      <span className="text-[9.5px] text-slate-400 font-bold block uppercase tracking-wider font-sans">Schema de Base de Datos</span>
                      <span className="font-bold text-indigo-700 font-mono text-xs truncate block pr-6" title={lastCreatedInstance.databaseSchemaId}>
                        {lastCreatedInstance.databaseSchemaId}
                      </span>
                      <button
                        onClick={() => handleCopySchema(lastCreatedInstance.databaseSchemaId)}
                        className="absolute right-2 top-4.5 p-1 text-slate-400 hover:text-blue-600 cursor-pointer"
                        title="Copiar Schema ID"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150 sm:col-span-2">
                      <span className="text-[9.5px] text-slate-400 font-bold block uppercase tracking-wider font-sans">Permisos del Sistema</span>
                      <span className="text-xs font-sans text-slate-750 block mt-0.5 leading-normal">
                        La cuenta de correo <strong className="text-slate-800 font-bold font-mono">{lastCreatedInstance.emailAdmin}</strong> ha sido aprovisionada con el rol de <strong className="text-blue-700 font-bold uppercase tracking-wide">Administrador Dueño de Instancia</strong>. Todos los accesos posteriores a esta base de datos se restringirán exclusivamente a esta instancia aislada.
                      </span>
                    </div>
                  </div>

                  {copiedText && (
                    <p className="text-[10px] text-emerald-600 font-bold text-center mt-1 animate-pulse">
                      ✓ ¡Esquema ID copiado al portapapeles!
                    </p>
                  )}
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    onClick={() => {
                      // Set as active selected instance right away
                      onSelectInstance(lastCreatedInstance);
                    }}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    Conectarse a esta Instancia Activa
                  </button>
                  <button
                    onClick={resetAssistantForm}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Registrar Otra Instancia
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
