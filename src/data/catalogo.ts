export interface CatalogItem {
  id: string;
  category: 'Marketing' | 'Ventas' | 'Atención al Cliente' | 'Administración' | 'Operaciones';
  name: string;
  problem: string;
  savingsHours: number;
  tool: string;
  difficulty: 'Baja' | 'Media' | 'Alta';
}

export interface ToolItem {
  category: 'Automatización' | 'Contenido' | 'Ventas' | 'Atención al cliente' | 'Productividad' | 'Agentes IA';
  name: string;
  description: string;
  useCase: string;
  complexity: 'Baja' | 'Media' | 'Alta';
}

export const CATALOGO_AUTOMATIZACIONES: CatalogItem[] = [
  // --- VENTAS ---
  {
    id: 'V-01',
    category: 'Ventas',
    name: 'Lead Generation Agent (n8n)',
    problem: 'Prospección manual lenta. Apify extrae datos de empresas, Gemini obtiene correos corporativos reales, ingresa a Google Sheets, OpenAI genera emails personalizados y envía por Gmail.',
    savingsHours: 3.5,
    tool: 'n8n, Gemini, Apify, OpenAI, Sheets, Gmail',
    difficulty: 'Media'
  },
  {
    id: 'V-02',
    category: 'Ventas',
    name: 'Campaña de emails con seguimiento y registro (n8n)',
    problem: 'Respuestas perdidas por falta de insistencia. Lee contactos de Google Sheets, envía correos personalizados programados y registra las respuestas automáticamente.',
    savingsHours: 2.0,
    tool: 'n8n, Google Sheets, Gmail, IA Generativa',
    difficulty: 'Baja'
  },
  {
    id: 'V-03',
    category: 'Ventas',
    name: 'Actualizar CRM de Notion desde Google Forms (n8n)',
    problem: 'Pérdida de datos de leads entrantes. Registra automáticamente el formulario en el espacio de trabajo de Notion y despacha un correo de confirmación de inmediato.',
    savingsHours: 3.0,
    tool: 'n8n, Google Sheets, Notion, Gmail, Forms',
    difficulty: 'Media'
  },
  {
    id: 'V-04',
    category: 'Ventas',
    name: 'Calificación de leads con GPT-4 (n8n)',
    problem: 'SDRs perdiendo tiempo con leads no calificados. Al detectar nuevas filas de registro, envía a OpenAI para clasificar el lead por facturación/cargo y actualiza la prioridad.',
    savingsHours: 3.0,
    tool: 'n8n, OpenAI/GPT, Google Sheets',
    difficulty: 'Media'
  },
  {
    id: 'V-05',
    category: 'Ventas',
    name: 'Preparación de reuniones con AI & Apify (n8n)',
    problem: 'Llegar a la llamada de ventas sin contexto del cliente. Revisa el calendario próximo, recopila el historial de emails y la actividad de LinkedIn para enviarte un resumen de preparación comercial por WhatsApp.',
    savingsHours: 3.0,
    tool: 'n8n, Apify, WhatsApp Business, LinkedIn, Gmail',
    difficulty: 'Alta'
  },
  {
    id: 'V-06',
    category: 'Ventas',
    name: 'Captura de Leads de LinkedIn a CRM (Make)',
    problem: 'Fuga de oportunidades de LinkedIn Lead Ads. Cuando un potencial cliente completa el banner Lead Gen, el flujo crea o actualiza al contacto en HubSpot o Pipedrive al instante.',
    savingsHours: 3.0,
    tool: 'Make, LinkedIn Lead Gen, HubSpot, Pipedrive, Gmail',
    difficulty: 'Media'
  },
  {
    id: 'V-07',
    category: 'Ventas',
    name: 'Solicitud de cotización a factura automática (Make)',
    problem: 'Demoras extremas redactando cotizaciones y facturas. Recibe solicitudes de Typeform, genera borradores comerciales en Google Docs y crea la factura en QuickBooks al ganar la oportunidad.',
    savingsHours: 4.0,
    tool: 'Make, Typeform, Google Docs, Gmail, QuickBooks',
    difficulty: 'Media'
  },
  {
    id: 'V-08',
    category: 'Ventas',
    name: 'Cambio de etapa en CRM -> alerta Slack y tarea (Make)',
    problem: 'Descoordinación táctica de entrega post-venta. Al marcar un lead como "Won" en HubSpot, alerta canales internos de Slack y crea en automático la tarea de onboarding en Asana.',
    savingsHours: 3.0,
    tool: 'Make, HubSpot, Slack, Asana, CRM',
    difficulty: 'Media'
  },
  {
    id: 'V-09',
    category: 'Ventas',
    name: 'Email hyper-personalizado con AI (Intuz)',
    problem: 'Correos genéricos con baja tasa de conversión. Extrae datos clave del prospecto desde formularios web y genera plantillas altamente personalizadas basadas en su dolor expresado.',
    savingsHours: 3.0,
    tool: 'Google Sheets, Gmail, Gemini, CRM',
    difficulty: 'Baja'
  },
  {
    id: 'V-10',
    category: 'Ventas',
    name: 'Generación de propuestas de Upwork con AI (Intuz)',
    problem: 'Perder propuestas por tardarse en postular. Raspa ofertas de trabajo en Upwork vía Apify, usa Gemini para redactar la carta de postulación adaptada y guarda borradores en Sheets.',
    savingsHours: 3.0,
    tool: 'Google Gemini, Apify, Google Sheets, API',
    difficulty: 'Media'
  },

  // --- ADMINISTRACIÓN Y FINANZAS ---
  {
    id: 'A-01',
    category: 'Administración',
    name: 'Reporte de gastos de Airtable a QuickBooks (Intuz)',
    problem: 'Ingreso contable manual duplicado. Traspasa automáticamente gastos corporativos previamente validados de Airtable a QuickBooks y adjunta el recibo del pago.',
    savingsHours: 4.0,
    tool: 'Airtable, QuickBooks, Make, IA',
    difficulty: 'Media'
  },
  {
    id: 'A-02',
    category: 'Administración',
    name: 'Alertas de facturas de QuickBooks en Slack (Intuz)',
    problem: 'Falta de visibilidad de cobros generados. Notifica a canales ejecutivos de Slack cada factura generada, agilizando el control de caja del equipo en tiempo real.',
    savingsHours: 3.5,
    tool: 'Slack, QuickBooks, Make',
    difficulty: 'Baja'
  },
  {
    id: 'A-03',
    category: 'Administración',
    name: 'Recibos de ventas Stripe a QuickBooks (Intuz)',
    problem: 'No registrar transacciones de e-commerce en contabilidad. Crea en automático recibos en QuickBooks por cada cargo exitoso en Stripe, registrando el cliente nuevo si no existe.',
    savingsHours: 4.0,
    tool: 'QuickBooks, Stripe, Zapier',
    difficulty: 'Media'
  },
  {
    id: 'A-04',
    category: 'Administración',
    name: 'Guardar PDFs de facturas en Google Drive (Intuz)',
    problem: 'Desorden y facturas traspapeladas en fiscalías. Descarga automáticamente las copias electrónicas de tus facturas y las organiza por Año/Mes/Proveedor en Google Drive.',
    savingsHours: 5.0,
    tool: 'QuickBooks, Google Drive, Make, PDF/OCR',
    difficulty: 'Alta'
  },
  {
    id: 'A-05',
    category: 'Administración',
    name: 'Procesamiento de facturas recibidas con IA (n8n)',
    problem: 'Ingreso manual de facturas de proveedores. Recibe PDF de facturas adjuntos por correo, extrae RUT, montos e ítems con Gemini AI, inserta registro contable y archiva el PDF.',
    savingsHours: 5.5,
    tool: 'n8n, QuickBooks, Google Drive, Gemini, Gmail',
    difficulty: 'Alta'
  },
  {
    id: 'A-06',
    category: 'Administración',
    name: 'Sincronización en tiempo real de facturas a Sheets (Intuz)',
    problem: 'Falta de reportabilidad instantánea de contabilidad. Refleja cada nueva venta o actualización de estado en QuickBooks directamente en tu dashboard corporativo de Google Sheets.',
    savingsHours: 4.0,
    tool: 'n8n, Make, Google Sheets, QuickBooks',
    difficulty: 'Media'
  },
  {
    id: 'A-07',
    category: 'Administración',
    name: 'Nuevo empleado onboarding automático (Make)',
    problem: 'Seteo manual administrativo de accesos. Un formulario de Google recopila los datos del nuevo empleado, crea la cuenta Workspace corporativa, asigna tareas en Notion y agenda su primera semana.',
    savingsHours: 3.0,
    tool: 'Make, Workspace Client, Notion, Google Calendar',
    difficulty: 'Baja'
  },
  {
    id: 'A-08',
    category: 'Administración',
    name: 'Proceso de aprobación de gastos en Slack (Make)',
    problem: 'Pérdidas por reembolsos no auditados. Un formulario registra reembolsos, activa una solicitud interactiva en Slack con botones "Aprobar/Rechazar". Al aprobarse, crea la factura.',
    savingsHours: 4.0,
    tool: 'Make, Slack, Google Forms, QuickBooks',
    difficulty: 'Media'
  },
  {
    id: 'A-09',
    category: 'Administración',
    name: 'Reconciliación de movimientos contables con QuickBooks',
    problem: 'Arqueo de caja doloroso a fin de mes. Compara movimientos de cartolas bancarias contra facturas cobradas de QuickBooks, asociando y marcando saldos resueltos automáticamente.',
    savingsHours: 5.0,
    tool: 'n8n, QuickBooks, Xero, API Banco',
    difficulty: 'Alta'
  },
  {
    id: 'A-10',
    category: 'Administración',
    name: 'Flujo de aprobaciones de vacaciones',
    problem: 'Planillas manuales de d&iacute;as de descanso. Solicitud en Google Forms activa canal de aprobación en Slack. Al aprobar, descuenta saldo y agenda en Google Calendar corporativo.',
    savingsHours: 3.0,
    tool: 'n8n o Make, Google Forms, Slack, Google Calendar',
    difficulty: 'Baja'
  },

  // --- MARKETING ---
  {
    id: 'M-01',
    category: 'Marketing',
    name: 'Publicación de Blog -> Redes Sociales (Make)',
    problem: 'Pérdida de alcance orgánico al no difundir. Al publicarse un nuevo artículo en WordPress, el flujo genera posts con hashtags adaptados y publica en LinkedIn, Buffer y X.',
    savingsHours: 2.0,
    tool: 'Make, WordPress, Buffer, LinkedIn, X/Twitter',
    difficulty: 'Media'
  },
  {
    id: 'M-02',
    category: 'Marketing',
    name: 'Monitor de precios de competidores (Make)',
    problem: 'Vender con precios desactualizados en el mercado. Un disparador diario ejecuta consultas web a la competencia, las registra en Google Sheets y alerta si detecta bajadas de precios.',
    savingsHours: 2.5,
    tool: 'Make, Google Sheets, Gmail, HTTP Scraper',
    difficulty: 'Baja'
  },
  {
    id: 'M-03',
    category: 'Marketing',
    name: 'Generación de posts LinkedIn con imágenes (Intuz)',
    problem: 'Falta de diseño y bloqueos de redacción. Combina Gemini para redactar carruseles informativos de valor y DALL-E para crear imágenes complementarias listas para agendar.',
    savingsHours: 2.0,
    tool: 'Gemini, DALL-E, LinkedIn API, Sheets',
    difficulty: 'Baja'
  },
  {
    id: 'M-04',
    category: 'Marketing',
    name: 'Calendario editorial automatizado con Notion (n8n)',
    problem: 'Publicaciones inconsistentes. Recoge ideas rápidas en Notion, les asigna fechas ordenadas en Google Calendar y crea las tareas operativas de redacción en Asana.',
    savingsHours: 2.0,
    tool: 'n8n, Notion, Asana, Google Calendar',
    difficulty: 'Baja'
  },
  {
    id: 'M-05',
    category: 'Marketing',
    name: 'Análisis de sentimiento de reseñas en Google My Business',
    problem: 'Reputación digital descuidada. Escucha las reseñas entrantes del negocio, clasifica con AI el sentimiento del usuario y responde automáticamente agradeciendo o escalando si es crítica.',
    savingsHours: 2.5,
    tool: 'n8n, Google My Business, OpenAI, Slack',
    difficulty: 'Media'
  },
  {
    id: 'M-06',
    category: 'Marketing',
    name: 'Generador de copies de anuncios A/B de Facebook',
    problem: 'Gasto de presupuesto con un solo anuncio soso. Dada una lista de ventajas del producto en Sheets, GPT-4 genera 5 variantes de gancho, copy emocional y CTA para importación masiva.',
    savingsHours: 2.0,
    tool: 'OpenAI, Google Sheets, Facebook Ads Manager',
    difficulty: 'Baja'
  },
  {
    id: 'M-07',
    category: 'Marketing',
    name: 'Reciclaje de Newsletter a posts semanales',
    problem: 'Escribir contenido nuevo para cada red social. Toma el newsletter del lunes, extrae 3 ideas clave independientes, les da formato corto y las agenda como hilos de Twitter y posts de LinkedIn.',
    savingsHours: 3.0,
    tool: 'ChatGPT, Mailchimp, Buffer, Zapier',
    difficulty: 'Baja'
  },
  {
    id: 'M-08',
    category: 'Marketing',
    name: 'Seguimiento de menciones de marca online',
    problem: 'Crisis de relaciones públicas sin detección. Monitorea menciones de tu negocio en blogs y Twitter mediante APIs, realiza análisis de sentimiento y reporta quejas a Slack.',
    savingsHours: 2.5,
    tool: 'n8n, X/Twitter API, DeepL, Google Sheets, Slack',
    difficulty: 'Media'
  },
  {
    id: 'M-09',
    category: 'Marketing',
    name: 'Clasificador de leads por canal de adquisición',
    problem: 'Atribuir conversiones de marketing a ojo. Segmenta leads entrantes analizando parámetros UTM y origen, calcula el costo por adquisición de cada grupo y actualiza la base de datos.',
    savingsHours: 3.0,
    tool: 'Make, Google Analytics, CRM, Sheets',
    difficulty: 'Media'
  },
  {
    id: 'M-10',
    category: 'Marketing',
    name: 'Boletín de novedades diarias automatizado',
    problem: 'Dedicarse horas a recopilar noticias de nicho. Escucha feeds RSS destacados de la industria, filtra con Gemini las 3 tendencias del día, redacta un boletín conciso y lo envía por correo.',
    savingsHours: 2.5,
    tool: 'n8n, Gemini, RSS, MailerLite, Google Sheets',
    difficulty: 'Baja'
  },

  // --- ATENCIÓN AL CLIENTE ---
  {
    id: 'C-01',
    category: 'Atención al Cliente',
    name: 'Suite de atención multicanal (n8n)',
    problem: 'Soporte fragmentado y clientes molestos. Centraliza tickets de email, formularios y chats de la web, clasifica la categoría con IA y delega de inmediato en Slack al encargado.',
    savingsHours: 4.5,
    tool: 'n8n, Slack, Gmail, OpenAI, Intercom',
    difficulty: 'Media'
  },
  {
    id: 'C-02',
    category: 'Atención al Cliente',
    name: 'Resolución de incidencias con clasificador JIRA (n8n)',
    problem: 'Lentitud analizando reportes complejos de bugs. Revisa boletos de JIRA diarios, analiza sentimiento y severidad del problema, extrae logs y escala según SLA corporativos.',
    savingsHours: 6.0,
    tool: 'n8n, Jira, IA clasificación, Slack',
    difficulty: 'Alta'
  },
  {
    id: 'C-03',
    category: 'Atención al Cliente',
    name: 'Agente de Soporte con base de conocimiento (n8n)',
    problem: 'Soporte cansador repitiendo lo mismo. Intercepta el boleto de contacto, busca respuestas en una base de datos de Notion con RAG y redacta un borrador de solución al cliente.',
    savingsHours: 4.5,
    tool: 'n8n, OpenAI/GPT, Notion, Pinecone Vector DB',
    difficulty: 'Media'
  },
  {
    id: 'C-04',
    category: 'Atención al Cliente',
    name: 'Auto-triage de urgencia de tickets y CRM',
    problem: 'Atender reclamos graves de forma tardía. Clasifica tickets de soporte con procesamiento de lenguaje, actualiza el nivel de cuenta del cliente en CRM para asignar SLA veloz.',
    savingsHours: 4.0,
    tool: 'n8n, HubSpot, Zendesk, CRM',
    difficulty: 'Alta'
  },
  {
    id: 'C-05',
    category: 'Atención al Cliente',
    name: 'Chatbot de soporte 24/7 en Telegram',
    problem: 'Clientes esperando atención los fines de semana. Sincroniza Telegram, asocia intenciones frecuentes y resuelve dudas de facturación o envíos desde la base de datos.',
    savingsHours: 4.0,
    tool: 'Telegram API, LLM, Google Sheets',
    difficulty: 'Baja'
  },
  {
    id: 'C-06',
    category: 'Atención al Cliente',
    name: 'Chatbot de WhatsApp para soporte pymes',
    problem: 'WhatsApp del negocio colapsado de chats. Integra el sandbox de WhatsApp Business para resolver las 10 preguntas más repetidas y proporcionar enlaces a manuales oficiales.',
    savingsHours: 4.5,
    tool: 'WhatsApp Business API, Notion database, Make',
    difficulty: 'Media'
  },
  {
    id: 'C-07',
    category: 'Atención al Cliente',
    name: 'Conversión de tickets de contacto en tareas de Asana',
    problem: 'Casos delicados olvidados por quedar en el correo. Transforma automáticamente solicitudes del formulario web en tareas con fecha de vencimiento asignadas al equipo de postventa en Asana.',
    savingsHours: 4.0,
    tool: 'Make, Asana, Typeform, Gmail',
    difficulty: 'Media'
  },
  {
    id: 'C-08',
    category: 'Atención al Cliente',
    name: 'Monitoreo de SLAs y alertas de prioridad',
    problem: 'Pasarse del plazo de respuesta prometido al cliente. Cronometra tiempos de respuesta en Freshdesk y despacha mensajes de alerta roja en Slack si un caso roza la expiración comprometida.',
    savingsHours: 4.0,
    tool: 'Freshdesk API, Slack, Make',
    difficulty: 'Baja'
  },
  {
    id: 'C-09',
    category: 'Atención al Cliente',
    name: 'Encuestas automáticas SAT post-ticket',
    problem: 'No medir la satisfacción de tus clientes. Al dar por cerrado un ticket comercial, envía una encuesta corta y tabula puntajes preocupantes alertando a supervisores.',
    savingsHours: 3.5,
    tool: 'Zendesk, Typeform, Google Sheets, Slack',
    difficulty: 'Baja'
  },
  {
    id: 'C-10',
    category: 'Atención al Cliente',
    name: 'Resumen de chats de soporte diario',
    problem: 'Directivos sin visión de los principales dolores de clientes. Extrae hilos de soporte cerrados en el día, los resume con GPT-4o para plasmar tópicos de quejas comunes en una planilla de gerencia.',
    savingsHours: 3.0,
    tool: 'OpenAI, CRM support logs, Sheets, Gmail',
    difficulty: 'Baja'
  },

  // --- OPERACIONES ---
  {
    id: 'O-01',
    category: 'Operaciones',
    name: 'Aprobación de compras extraordinarias en Slack',
    problem: 'Proyectos parados por firmas administrativas de caja. Solicitudes de compra en un formulario gatillan botones en Slack para aprobación del gerente. Al validarse, emite orden de compra.',
    savingsHours: 4.0,
    tool: 'Slack interactive components, Google Forms, QuickBooks',
    difficulty: 'Baja'
  },
  {
    id: 'O-02',
    category: 'Operaciones',
    name: 'Generador de reportes programados semanales',
    problem: 'Tardarse de 2 a 3 horas los viernes pegando gráficos. Extrae de forma automática métricas consolidadas de producción e inventario de Sheets y despacha el PDF por email al directorio.',
    savingsHours: 3.5,
    tool: 'n8n o Make, Google Sheets, Looker Studio, Gmail',
    difficulty: 'Media'
  },
  {
    id: 'O-03',
    category: 'Operaciones',
    name: 'Automatización del ciclo de facturación completa',
    problem: 'Tardanza en cobros por burocracia de facturas. Cuando un proyecto se marca finalizado, genera el borrador en QuickBooks, la orden en Stripe para pasarela Webpay y gatilla correos de cobros.',
    savingsHours: 4.0,
    tool: 'n8n o Make, Airtable, QuickBooks, Stripe',
    difficulty: 'Media'
  },
  {
    id: 'O-04',
    category: 'Operaciones',
    name: 'Sincronización de GitHub Pull Requests con Jira (n8n)',
    problem: 'Actualización y mapeo manual del estado de desarrollo. Revisa commits y ramas abiertas de programadores para actualizar el estado del ticket del proyecto de forma bidireccional en Jira.',
    savingsHours: 2.0,
    tool: 'n8n, Jira software, GitHub webhooks',
    difficulty: 'Media'
  },
  {
    id: 'O-05',
    category: 'Operaciones',
    name: 'Generación de notas de release semanales',
    problem: 'Saber qué cambios van a producción. Combina commits de las bases de código y los resume con Gemini para formar un correo de novedades técnicas comprensible para clientes.',
    savingsHours: 4.0,
    tool: 'Google Gemini, Jira development suite, GitHub',
    difficulty: 'Baja'
  },
  {
    id: 'O-06',
    category: 'Operaciones',
    name: 'Briefings y resúmenes ejecutivos pre-reuniones',
    problem: 'Llegar a la reunión del día sin agenda clara. Sincroniza correos no leídos e incidencias críticas del día anterior, preparándote un informe corporativo listo a las 8:00 AM en Slack.',
    savingsHours: 4.0,
    tool: 'Notion API, GitHub trackers, JIRA, Slack',
    difficulty: 'Media'
  },
  {
    id: 'O-07',
    category: 'Operaciones',
    name: 'Extracción inteligente de faxes o planillas adjuntas',
    problem: 'No-pymes traspapelando órdenes impresas recibidas. Utiliza Gemini Multimodal para leer PDFs escaneados adjuntos a correos rústicos, identificando ítems y volcándolos a planillas.',
    savingsHours: 3.5,
    tool: 'Gemini, OneDrive, Google Sheets, PDF parser',
    difficulty: 'Media'
  },
  {
    id: 'O-08',
    category: 'Operaciones',
    name: 'Monitoreo de caídas de servidores corporativos',
    problem: 'Sitios web comerciales caídos de noche sin enterarse. Revisa la latencia de servidores cada 5 minutos, despachando SMS automatizados y telefonazos Twilio automáticos ante incidencias.',
    savingsHours: 3.5,
    tool: 'Uptime robot API, Slack alert webhook, Twilio',
    difficulty: 'Baja'
  },
  {
    id: 'O-09',
    category: 'Operaciones',
    name: 'Sincronización automática de inventario e-commerce',
    problem: 'Fuga de confianza por vender stocks inexistentes de e-commerce. Actualiza el catálogo y existencias de bodegas físicas directamente en Shopify o WooCommerce cada hora.',
    savingsHours: 4.5,
    tool: 'n8n o Make, WooCommerce DB, Shopify, ERP',
    difficulty: 'Alta'
  },
  {
    id: 'O-10',
    category: 'Operaciones',
    name: 'Pipeline de onboarding de proveedores automatizado',
    problem: 'Validar documentos y certificados de proveedores manualmente. El formulario valida archivos tributarios con OCR de IA, ingresa datos al ERP al instante y crea la cuenta del portal.',
    savingsHours: 4.5,
    tool: 'OCR Cloud Vision, HubSpot CRM, Google Drive, Make',
    difficulty: 'Alta'
  }
];

export const DIRECTORIO_HERRAMIENTAS_2026: ToolItem[] = [
  // --- AUTOMATIZACIÓN ---
  { category: 'Automatización', name: 'Zapier', description: 'Conectar apps y disparar flujos simples sin escribir código.', useCase: 'Planillas integradas, follow-up automáticos de email, alertas inmediatas por leads.', complexity: 'Baja' },
  { category: 'Automatización', name: 'Make', description: 'Flujos de automatización visual muy flexibles basados en drag-and-drop con soporte multi-condición.', useCase: 'Procesos de aprobación complejos, guardado jerárquico de archivos en Drive.', complexity: 'Media' },
  { category: 'Automatización', name: 'n8n', description: 'Automatización avanzada, de código abierto, con excelente control técnico y auto-hospedaje.', useCase: 'Pulsar llamadas de API profundas, triggers avanzados de bases de datos, seguridad de datos corporativos.', complexity: 'Alta' },
  { category: 'Automatización', name: 'Power Automate', description: 'Automatización profunda integrada de forma nativa en el ecosistema Microsoft 365.', useCase: 'Flujos de firma, aprobaciones de Teams, resguardo contable en Azure.', complexity: 'Media' },

  // --- CONTENIDO ---
  { category: 'Contenido', name: 'ChatGPT', description: 'Modelo de ideación, redacción de textos rápidos, análisis y síntesis de documentos.', useCase: 'SOPs, redacción de posts para Linkedin, scripts promocionales.', complexity: 'Baja' },
  { category: 'Contenido', name: 'Claude', description: 'Modelo especializado en textos largos, análisis de contexto profundo, manuales de marca y archivos pesados.', useCase: 'Revisión y auditoría de contratos legales extensos, redactado de ebooks.', complexity: 'Baja' },
  { category: 'Contenido', name: 'Canva IA', description: 'Herramienta de diseño gráfico con capacidades directas de generación creativa por inteligencia artificial.', useCase: 'Presentaciones ejecutivas rápidas, posts ilustrados de redes sociales.', complexity: 'Baja' },
  { category: 'Contenido', name: 'Notion AI', description: 'Organizador documental enriquecido con un potente asistente de inteligencia artificial para organizar bases de datos físicas y textos.', useCase: 'Redacción de procesos corporativos (SOPs), resumen de notas empresariales.', complexity: 'Baja' },

  // --- VENTAS ---
  { category: 'Ventas', name: 'HubSpot', description: 'Plataforma líder de CRM que consolida el seguimiento, automatización de marketing y flujo de ventas.', useCase: 'Embudo de conversión comercial, automatización de disparadores de leads.', complexity: 'Media' },
  { category: 'Ventas', name: 'Pipedrive', description: 'CRM comercial veloz y visual centrado puramente en optimizar los pipelines de ventas del equipo.', useCase: 'Gestionar tareas urgentes asociadas a cotizaciones, control de embudo visual.', complexity: 'Baja' },
  { category: 'Ventas', name: 'Apollo', description: 'Plataforma de prospección comercial B2B con una masiva base de datos interna de correos verificados.', useCase: 'Campañas de email outreach frío hiper-segmentados, listados de tomadores de decisiones.', complexity: 'Media' },
  { category: 'Ventas', name: 'Calendly', description: 'Asistente de agendamiento de reuniones integrado a tus calendarios de forma visual.', useCase: 'Reservas automáticas con SDRs que acortan el roce comercial.', complexity: 'Baja' },

  // --- ATENCIÓN AL CLIENTE ---
  { category: 'Atención al cliente', name: 'Intercom', description: 'Plataforma avanzada de chat y soporte unificado con potentes bots guiados por inteligencia artificial.', useCase: 'Respuestas guiadas de FAQ instantáneas, onboarding interactivo de nuevos usuarios.', complexity: 'Media' },
  { category: 'Atención al cliente', name: 'Zendesk', description: 'Sistema de ticketing estructurado capaz de organizar grandes operaciones de helpdesk corporativo.', useCase: 'Medición de incidentes críticos, seguimiento rígido de nivel de servicio (SLA).', complexity: 'Media' },
  { category: 'Atención al cliente', name: 'Freshdesk', description: 'Soporte al cliente intuitivo, de rápido seteo y sumamente dinámico para escalar incidencias de email.', useCase: 'Centralización veloz de mails de soporte y enrutamiento a agentes.', complexity: 'Media' },
  { category: 'Atención al cliente', name: 'Tidio', description: 'Conversaciones en vivo inteligentes optimizadas para e-commerce con bots no-code integrados.', useCase: 'Chat de ventas en vivo para resolver dudas del stock de carritos.', complexity: 'Baja' },

  // --- PRODUCTIVIDAD ---
  { category: 'Productividad', name: 'Google Workspace', description: 'Conjunto de herramientas en la nube (Docs, Sheets, Drive) que cataliza el trabajo diario de la pyme.', useCase: 'Soporte y registro de matrices principales, almacenamiento y colaboración diaria.', complexity: 'Baja' },
  { category: 'Productividad', name: 'Microsoft 365', description: 'Software clásico documental y de planillas con fuerte soporte de almacenamiento híbrido empresarial.', useCase: 'Auditorías administrativas, control de archivos compartidos en Sharepoint.', complexity: 'Media' },
  { category: 'Productividad', name: 'Trello', description: 'Tablero Kanban ultra-visual excelente para flujos sencillos de priorización.', useCase: 'Coordinación táctica de tareas operativas diarias en equipos chicos.', complexity: 'Baja' },
  { category: 'Productividad', name: 'Asana', description: 'Gestor y planificador avanzado de proyectos idóneo para coordinar plazos cruzados entre áreas.', useCase: 'Hoja de ruta o cronograma de desarrollo tecnológico con dependencias.', complexity: 'Media' },

  // --- AGENTES IA ---
  { category: 'Agentes IA', name: 'OpenAI GPTs', description: 'Asistentes personalizados construidos con instrucciones previas para automatizar tareas cognitivas de un nicho.', useCase: 'Consultores de SOPs internos de la empresa, correctores de ortografía técnica.', complexity: 'Media' },
  { category: 'Agentes IA', name: 'Flowise', description: 'Herramienta no-code visual para orquestar agentes conversacionales enriquecidos con RAG y memoria.', useCase: 'Construir chatbots inteligentes alimentados con manuales técnicos complejos.', complexity: 'Alta' },
  { category: 'Agentes IA', name: 'Langflow', description: 'Entorno gráfico para arrastrar componentes, agentes y bases vectoriales permitiendo crear prototipos RAG.', useCase: 'Diseño clínico de flujos cognitivos de IA con varios modelos acoplados.', complexity: 'Alta' },
  { category: 'Agentes IA', name: 'Relevance AI', description: 'Plataforma líder para crear agentes autónomos de negocio con capacidades de investigación recurrente.', useCase: 'Prospección profunda automática en LinkedIn, scraping recurrente de prospección.', complexity: 'Media' }
];
