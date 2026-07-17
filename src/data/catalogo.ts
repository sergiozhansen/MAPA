export interface CatalogItem {
  id: string;
  category: 'Marketing' | 'Ventas' | 'Atención al Cliente' | 'Administración' | 'Operaciones' | 'Uso personal';
  name: string;
  problem: string;
  savingsHours: number;
  tool: string;
  difficulty: 'Baja' | 'Media' | 'Alta';
  templateUrl: string;
}

export interface ToolItem {
  category: 'Automatización' | 'Contenido' | 'Ventas' | 'Atención al cliente' | 'Productividad' | 'Agentes IA';
  name: string;
  description: string;
  useCase: string;
  complexity: 'Baja' | 'Media' | 'Alta';
}

export const CATALOGO_AUTOMATIZACIONES: CatalogItem[] = [
  {
    id: 'V-01',
    category: 'Ventas',
    name: 'Lead Generation Agent',
    problem: 'automatiza la generación de leads; usa Apify para extraer datos de empresas, Google\xa0Gemini para obtener correos, guarda leads en Google\xa0Sheets, genera correos personalizados con OpenAI y los envía por Gmail.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7423-lead-generation-agent/'
  },
  {
    id: 'V-02',
    category: 'Ventas',
    name: 'Campaña de emails con seguimiento y registro de respuestas',
    problem: 'lee contactos de Google\xa0Sheets mediante un disparador diario, envía correos personalizados y controles de seguimiento, actualiza la hoja y registra las respuestas.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7175-automated-email-blast-with-follow-ups-and-response-tracking/'
  },
  {
    id: 'V-03',
    category: 'Ventas',
    name: 'Actualizar CRM de Notion desde Google Forms',
    problem: 'nuevas filas en Google\xa0Sheets generan un registro en Notion y envían un correo de confirmación a través de Gmail.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/3985-auto-update-notion-crm-and-send-email-from-google-form-submissions/'
  },
  {
    id: 'V-04',
    category: 'Ventas',
    name: 'Calificación de leads con GPT‑4',
    problem: 'al detectar nuevas filas, envía datos a OpenAI para clasificarlos y actualiza la hoja con la calificación.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/2163-qualify-new-leads-in-google-sheets-via-openais-gpt-4/'
  },
  {
    id: 'V-05',
    category: 'Ventas',
    name: 'Preparación de reuniones de ventas con AI & Apify',
    problem: 'analiza reuniones próximas, recopila historial de emails y actividad de LinkedIn, genera un resumen con AI y lo envía por WhatsApp.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/2582-automate-sales-meeting-prep-with-ai-and-apify-sent-to-whatsapp/'
  },
  {
    id: 'V-06',
    category: 'Ventas',
    name: 'Automatización de cold calling con Apify y GPT‑4',
    problem: 'raspa prospectos con Apify, utiliza RAG para investigación y personalización, genera guiones de llamadas y mensajes de WhatsApp, realiza seguimiento y envía mensajes de seguimiento.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5449-automate-sales-cold-calling-pipeline-with-apify-gpt-4o-and-whatsapp/'
  },
  {
    id: 'V-07',
    category: 'Ventas',
    name: 'Captura y Enrutamiento de Leads',
    problem: 'califica leads capturados utilizando integraciones de enriquecimiento (Clearbit) y los enruta automáticamente a Trello y Mattermost.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/12751-score-and-route-leads-with-clearbit-mattermost-and-trello/'
  },
  {
    id: 'V-08',
    category: 'Ventas',
    name: 'Extracción de datos de facturas',
    problem: 'procesa PDFs entrantes y extrae datos de solicitudes/facturación hacia Google Sheets usando LlamaParse.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/2320-invoice-data-extraction-with-llamaparse-and-openai/'
  },
  {
    id: 'V-09',
    category: 'Ventas',
    name: 'Calificación de solicitudes de demo',
    problem: 'notifica automáticamente los cambios de etapa de leads calificados o solicitudes de demo usando Claude AI.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/6380-qualify-and-nurture-website-demo-requests-with-claude-ai-calcom-and-instantlyai/'
  },
  {
    id: 'V-10',
    category: 'Ventas',
    name: 'Seguimiento automático de correos (Recuperación)',
    problem: 'envía secuencias de recuperación o seguimiento si el cliente no responde a la propuesta inicial.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/2137-gmail-campaign-sender-bulk-send-emails-and-follow-up-automatically-if-no-reply/'
  },
  {
    id: 'V-11',
    category: 'Ventas',
    name: 'Agente de soporte RAG',
    problem: 'utiliza Gemini AI y sistemas RAG para gestionar la entrada de un ticket u oportunidad comercial generando una respuesta base.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/11580-automated-customer-support-system-with-gemini-ai-rag-and-security-guardrails/'
  },
  {
    id: 'V-12',
    category: 'Ventas',
    name: 'Email hyper-personalizado con AI',
    problem: 'automatiza correos de venta en frío hiper-personalizados extrayendo datos desde Google Sheets.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7163-automate-hyper-personalized-email-outreach-with-ai-gmail-and-google-sheets/'
  },
  {
    id: 'V-13',
    category: 'Ventas',
    name: 'Generación de propuestas de Upwork con AI',
    problem: 'extrae trabajos con Apify y crea borradores de propuestas automáticas usando Gemini.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/8015-automate-ai-upwork-proposal-generation-with-apify-google-gemini-and-sheets/'
  },
  {
    id: 'V-14',
    category: 'Ventas',
    name: 'Lead generation & email outreach',
    problem: 'flujo completo de prospección utilizando Apollo.io, Apify y GPT-4.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7684-automate-lead-gen-and-email-outreach-with-apify-apolloio-gpt-4-and-google-sheets/'
  },
  {
    id: 'V-15',
    category: 'Ventas',
    name: 'Creación de posts de LinkedIn con imágenes',
    problem: 'generación de contenido visual para ventas sociales usando DALL-E y Gemini.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5840-automate-linkedin-post-creation-with-image-using-google-gemini-and-dall-e/'
  },
  {
    id: 'V-16',
    category: 'Ventas',
    name: 'Cold emails personalizados con Gemini',
    problem: 'automatización pura de correos de ventas en frío conectados a Sheets.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/6089-automate-cold-outreach-with-email-personalization-using-gemini-and-google-sheets/'
  },
  {
    id: 'V-17',
    category: 'Ventas',
    name: 'Auto-posteo en Twitter con GPT-4',
    problem: 'calendarización y tracking de campañas de contenido en X/Twitter.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/8010-automate-twitter-posting-with-gpt-4-content-generation-and-google-sheets-tracking/'
  },
  {
    id: 'V-18',
    category: 'Ventas',
    name: 'Investigación de perfiles LinkedIn + outreach',
    problem: 'raspa perfiles usando Apify y redacta el mensaje de prospección B2B.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/8012-automate-linkedin-profile-research-and-email-outreach-with-apify-gemini-and-sheets/'
  },
  {
    id: 'V-19',
    category: 'Ventas',
    name: 'Generación de leads desde Google Search y Maps',
    problem: 'extracción directa de empresas y locaciones a una base de datos para atacarlas comercialmente.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/9449-automate-lead-generation-from-google-search-and-maps-to-google-sheets/'
  },
  {
    id: 'V-20',
    category: 'Ventas',
    name: 'Outreach personalizado a partir de señales de empleo',
    problem: 'identifica ofertas de trabajo como señales de compra para enviar propuestas comerciales con AI.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/9219-personalized-sales-outreach-from-linkedin-job-signals-with-apify-and-google-gemini/'
  },
  {
    id: 'A-01',
    category: 'Administración',
    name: 'Reporte de gastos de Airtable → QuickBooks',
    problem: 'sincroniza los gastos administrativos aprobados en Airtable hacia la contabilidad de QuickBooks.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7324-automate-expense-reporting-from-airtable-to-quickbooks/'
  },
  {
    id: 'A-02',
    category: 'Administración',
    name: 'Alertas de facturas de QuickBooks en Slack',
    problem: 'monitoriza la creación y pago de facturas para notificar al equipo en tiempo real.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7230-automate-real-time-quickbooks-invoice-alerts-in-slack/'
  },
  {
    id: 'A-03',
    category: 'Administración',
    name: 'Recibos de ventas de Stripe → QuickBooks',
    problem: 'consolida la creación de clientes y recibos tras un pago exitoso por pasarela.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/8403-automate-quickbooks-sales-receipts-and-customer-creation-from-stripe-payments/'
  },
  {
    id: 'A-04',
    category: 'Administración',
    name: 'Guardar PDFs de facturas en Google Drive',
    problem: 'archiva comprobantes contables en carpetas estructuradas de Drive.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7232-automatically-save-quickbooks-invoice-pdfs-to-google-drive/'
  },
  {
    id: 'A-05',
    category: 'Administración',
    name: 'Crear clientes y recibos desde Google Sheets',
    problem: 'automatiza la inserción de registros en QuickBooks basándose en planillas.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/6770-automate-quickbooks-customers-and-sales-receipts-generation-from-a-google-sheet/'
  },
  {
    id: 'A-06',
    category: 'Administración',
    name: 'Generar estimaciones de ventas desde Sheets',
    problem: 'crea pre-facturas y cotizaciones en el sistema financiero.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7273-automate-quickbooks-customer-and-estimate-creation-from-google-sheets/'
  },
  {
    id: 'A-07',
    category: 'Administración',
    name: 'Sincronización en tiempo real de facturas a Sheets',
    problem: 'extrae la data viva del ERP para dashboards en Sheets.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7229-automate-real-time-quickbooks-invoice-sync-to-google-sheets/'
  },
  {
    id: 'A-08',
    category: 'Administración',
    name: 'Automatización completa de facturación',
    problem: 'ciclo integral conectando Airtable, Stripe y Quickbooks.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7291-full-cycle-invoice-automation-airtable-quickbooks-and-stripe/'
  },
  {
    id: 'A-09',
    category: 'Administración',
    name: 'Creación de facturas y clientes desde pedidos',
    problem: 'flujo automatizado de facturación derivado de órdenes de Airtable.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/9218-automate-quickbooks-invoicing-and-customer-creation-from-airtable-sales-orders/'
  },
  {
    id: 'A-10',
    category: 'Administración',
    name: 'Nuevo empleado y seguimiento de fechas (Onboarding)',
    problem: 'control automatizado para Recursos Humanos de fechas clave y eventos de equipo.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5735-automate-employee-date-tracking-and-reminders-for-hr-with-javascript/'
  },
  {
    id: 'A-11',
    category: 'Administración',
    name: 'Registro y procesamiento de recibos vía Telegram',
    problem: 'envía fotos de gastos o recibos para que Gemini los inserte directamente en las hojas de control.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/16166-log-receipts-from-telegram-to-google-sheets-and-query-spending-with-gemini/'
  },
  {
    id: 'A-12',
    category: 'Administración',
    name: 'Generador de reportes programados',
    problem: 'analiza patrones de la semana (ej. calendarios) y envía un digesto resumen por correo.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/16230-analyze-google-calendar-patterns-with-openai-and-send-gmail-weekly-digest/'
  },
  {
    id: 'A-13',
    category: 'Administración',
    name: 'Procesamiento de facturas OCR con IA',
    problem: 'lee, extrae y valida montos de facturas en PDF usando Inteligencia Artificial y las deposita en Sheets.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/4247-invoice-processor-and-validator-with-ocr-ai-and-google-sheets/'
  },
  {
    id: 'A-14',
    category: 'Administración',
    name: 'Sincronización de contactos CRM',
    problem: 'mantiene unificados los contactos entre ERP, Mailchimp y el CRM (Pipedrive).',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/13225-sync-crm-contacts-with-mailchimp-and-pipedrive/'
  },
  {
    id: 'A-15',
    category: 'Administración',
    name: 'Flujo de aprobaciones de solicitudes de vacaciones',
    problem: 'un formulario de solicitud en Google\xa0Forms desencadena un flujo que envía la solicitud a un gerente en Slack o correo para su aprobación; si se aprueba, se actualiza el calendario y se notifica al empleado.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/12070-automate-employee-leave-approvals-with-gpt-gmail-and-calendar-integration/'
  },
  {
    id: 'A-16',
    category: 'Administración',
    name: 'Creación automática de órdenes de compra',
    problem: 'cuando se detecta un pedido en un formulario o CRM, el flujo genera una orden de compra en el ERP y envía copia al proveedor.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/10680-intelligent-purchase-order-generator-with-ai-supplier-selection/'
  },
  {
    id: 'A-17',
    category: 'Administración',
    name: 'Actualización de catálogos y productos',
    problem: 'flujo técnico para obtener, modificar y crear listados de artículos en WooCommerce.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/847-create-update-and-get-a-product-from-woocommerce/'
  },
  {
    id: 'A-18',
    category: 'Administración',
    name: 'Reconciliación de pagos',
    problem: 'compara movimientos bancarios con facturas en QuickBooks o Xero, marca facturas pagadas y envía un reporte de diferencias.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/12033-multi-platform-revenue-reconciliation-across-stripe-paypal-and-bank-with-tax-archive/'
  },
  {
    id: 'A-19',
    category: 'Administración',
    name: 'Gestión de contratos y renovaciones',
    problem: 'almacena fechas de expiración en Google\xa0Sheets o Airtable y envía recordatorios automáticos para renovar contratos a clientes y equipo legal.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/6935-automate-vendor-contract-renewals-and-reminders-with-gpt-41-mini-slack-and-gmail/'
  },
  {
    id: 'A-20',
    category: 'Administración',
    name: 'Procesamiento de documentos financieros',
    problem: 'extrae texto contable de archivos para procesar devoluciones o reembolsos.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/9054-automated-financial-document-processing-with-google-gemini-ocr/'
  },
  {
    id: 'M-01',
    category: 'Marketing',
    name: 'Generación de posts SEO y publicación de Blog',
    problem: 'crea artículos enteros con IA y notifica sobre su publicación para distribuirlos.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/16162-generate-seo-blog-posts-with-claude-google-docs-contentful-and-slack/'
  },
  {
    id: 'M-02',
    category: 'Marketing',
    name: 'Monitor de investigación web (competidores)',
    problem: 'utiliza SerpApi y Gemini para investigar constantemente temáticas, marcas o precios de mercado en la web.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/6274-automated-real-time-web-research-with-gemini-ai-and-serpapi-search/'
  },
  {
    id: 'M-03',
    category: 'Marketing',
    name: 'Agendamiento automático para demos/webinars',
    problem: 'enruta prospectos interesados y les envía la secuencia de agenda e inducción.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/6380-qualify-and-nurture-website-demo-requests-with-claude-ai-calcom-and-instantlyai/'
  },
  {
    id: 'M-04',
    category: 'Marketing',
    name: 'Análisis de métricas y Landing Pages',
    problem: 'IA revisa páginas y devuelve tips de optimización para aumentar conversión (CRO).',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/3100-analyze-landing-page-with-openai-and-get-optimization-tips/'
  },
  {
    id: 'M-05',
    category: 'Marketing',
    name: 'Análisis de sentimiento',
    problem: 'extrae contenido generado por usuarios/reseñas y cataloga su nivel de satisfacción.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/6468-analyze-customer-review-sentiment-automatically-with-google-sheets/'
  },
  {
    id: 'M-06',
    category: 'Marketing',
    name: 'Generación de posts de LinkedIn con imágenes',
    problem: 'alternativa que reemplaza la antigua dependencia de Intuz creando posts y arte para la red profesional.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5840-automate-linkedin-post-creation-with-image-using-google-gemini-and-dall-e/'
  },
  {
    id: 'M-07',
    category: 'Marketing',
    name: 'Auto-programación de tweets',
    problem: 'plantilla directa que planifica grillas sociales sobre Google Sheets conectadas a X.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/8010-automate-twitter-posting-with-gpt-4-content-generation-and-google-sheets-tracking/'
  },
  {
    id: 'M-08',
    category: 'Marketing',
    name: 'Análisis de sentimiento de Trustpilot',
    problem: 'automatiza el monitoreo de reputación de marca procesando datos extraídos.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5950-trustpilot-review-sentiment-analysis-with-openai-and-bright-data-to-google-sheets/'
  },
  {
    id: 'M-09',
    category: 'Marketing',
    name: 'Generador de copies para anuncios',
    problem: 'produce múltiples variaciones de copy y CTAs enfocados a publicidad y los aprueba vía Slack.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/4372-generate-product-ad-copy-and-ctas-with-gpt-4-for-slack-and-airtable/'
  },
  {
    id: 'M-10',
    category: 'Marketing',
    name: 'Calendario editorial automatizado',
    problem: 'crea una grilla social basada en tendencias de mercado estructurada en la suite de Google.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/11880-automate-social-media-content-planning-with-llama-33-ai-trending-topics-and-google-suite/'
  },
  {
    id: 'M-11',
    category: 'Marketing',
    name: 'Creación Multicanal de Contenido Social',
    problem: 'genera posteos distribuidos inteligentemente entre distintas redes sociales en un solo ciclo.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/3066-automate-multi-platform-social-media-content-creation-with-ai/'
  },
  {
    id: 'M-12',
    category: 'Marketing',
    name: 'Enrutamiento y segmentación de leads de marketing',
    problem: 'separa los leads entrantes por calidad para decidir a qué secuencia MQL derivarlos.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/12751-score-and-route-leads-with-clearbit-mattermost-and-trello/'
  },
  {
    id: 'M-13',
    category: 'Marketing',
    name: 'Generador de videos y publicación multi-plataforma',
    problem: 'renderiza elementos visuales en Creatomate y publica automáticamente.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/8404-automate-ai-video-creation-and-multi-platform-publishing-with-gemini-and-creatomate/'
  },
  {
    id: 'M-14',
    category: 'Marketing',
    name: 'Secuencia de bienvenida a newsletter',
    problem: 'valida correos entrantes y entrega los primeros mensajes a suscriptores verificados.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/10138-newsletter-signup-flow-with-email-verification-api-gmail-and-google-sheets-tracking/'
  },
  {
    id: 'M-15',
    category: 'Marketing',
    name: 'Encuesta post-evento y análisis AI',
    problem: 'recolecta el feedback de encuestas web, extrae métricas de satisfacción y reporta hallazgos.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/9809-analyze-customer-survey-feedback-with-ai-google-sheets-and-slack-reports/'
  },
  {
    id: 'M-16',
    category: 'Marketing',
    name: 'Curación de contenidos para newsletter',
    problem: 'combina RSS, filtra artículos con AI y genera boletines semanales personalizados (similar al newsletter diario personal).',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/10196-create-a-personalized-daily-newsletter-with-google-gemini-ai-and-rss-feeds/'
  },
  {
    id: 'M-17',
    category: 'Marketing',
    name: 'Gestión de leads de Instagram/Influencers',
    problem: 'localiza cuentas influyentes y extrae data de contacto usando Apify para armar bases de campañas.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/9885-automate-instagram-influencer-lead-collection-with-apify-gpt-and-postgresql/'
  },
  {
    id: 'M-18',
    category: 'Marketing',
    name: 'Chatbot de servicio al cliente y citas en WhatsApp',
    problem: 'bot inteligente para responder a prospectos sobre la API oficial de WhatsApp.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/2340-boost-your-customer-service-with-this-whatsapp-business-bot/'
  },
  {
    id: 'M-19',
    category: 'Marketing',
    name: 'Pipeline de automatización SEO de inicio a fin',
    problem: 'cubre la selección de keywords, escritura y publicación directa al gestor de contenidos.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/9120-automate-seo-blog-pipeline-from-keywords-to-wordpress-with-gpt-5-and-falai-images/'
  },
  {
    id: 'M-20',
    category: 'Marketing',
    name: 'Scrapeo y resumen de textos de páginas',
    problem: 'extrae información de sitios propios o ajenos y genera resúmenes para probar hipótesis A/B.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/1951-scrape-and-summarize-webpages-with-ai/'
  },
  {
    id: 'C-01',
    category: 'Atención al Cliente',
    name: 'Suite de atención multicanal',
    problem: 'unifica tickets de email, formularios y webhooks, categoriza y enruta automáticamente con IA, envía respuestas de cortesía, prioriza y notifica a equipos en Slack.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5135-multi-channel-customer-support-automation-suite/'
  },
  {
    id: 'C-02',
    category: 'Atención al Cliente',
    name: 'Resolución de incidencias con clasificador de texto AI',
    problem: 'programa revisiones diarias de tickets de JIRA; genera reportes, clasifica con AI, realiza análisis de sentimiento, cierra tickets o los escalará según reglas.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/2468-automate-customer-support-issue-resolution-using-ai-text-classifier/'
  },
  {
    id: 'C-03',
    category: 'Atención al Cliente',
    name: 'Agente de soporte AI con RAG y guardrails',
    problem: 'base conversacional segura para responder a clientes y escalar al equipo humano si la IA no está segura.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/11580-automated-customer-support-system-with-gemini-ai-rag-and-security-guardrails/'
  },
  {
    id: 'C-04',
    category: 'Atención al Cliente',
    name: 'Auto‑triage de tickets y actualización de CRM',
    problem: 'guía conceptual (requiere construcción manual o JSON importable no directo) para construir un flujo que clasifica tickets, detecta urgencia y sentimiento, actualiza el CRM y envía emails personalizados.',
    savingsHours: 3,
    tool: 'ThinkBot',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/'
  },
  {
    id: 'C-05',
    category: 'Atención al Cliente',
    name: 'Bot de soporte 24/7 en Telegram',
    problem: 'responde preguntas frecuentes a través de Telegram, utiliza AI para comprender la intención y deriva a un agente humano si se requiere.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5589-create-a-multi-modal-telegram-support-bot-with-gpt-4-and-supabase-rag/'
  },
  {
    id: 'C-06',
    category: 'Atención al Cliente',
    name: 'Chatbot de WhatsApp para soporte',
    problem: 'integra WhatsApp Business, procesa preguntas comunes, ofrece enlaces a la base de conocimientos y permite escalar casos críticos.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/2340-boost-your-customer-service-with-this-whatsapp-business-bot/'
  },
  {
    id: 'C-07',
    category: 'Atención al Cliente',
    name: 'Bot de conocimientos de TI',
    problem: 'consolida la recepción de requerimientos en Slack para ser procesados como tareas operativas.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/2397-it-ops-ai-slackbot-workflow-chat-with-your-knowledge-base/'
  },
  {
    id: 'C-08',
    category: 'Atención al Cliente',
    name: 'Seguimiento de SLA y recordatorios',
    problem: 'mide tiempos de respuesta y resolución, envía alertas cuando se acerca la expiración del SLA y genera informes semanales.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/9829-proactive-sla-monitoring-and-ticket-escalation-with-zendesk-slack-and-google-sheets/'
  },
  {
    id: 'C-09',
    category: 'Atención al Cliente',
    name: 'Encuesta de satisfacción post‑soporte',
    problem: 'después de cerrar un ticket, envía una encuesta de satisfacción; los resultados se analizan con AI para detectar oportunidades de mejora.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/4238-automate-csat-surveys-with-freshdesk-and-store-responses-in-google-sheets/'
  },
  {
    id: 'C-10',
    category: 'Atención al Cliente',
    name: 'Resumen de conversaciones y selección dinámica de modelos',
    problem: 'resume los hilos de soporte excesivamente largos y los dirige al departamento indicado para evitar demoras.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7851-cheaper-faster-accurate-answers-with-memory-summarization-and-dynamic-routing/'
  },
  {
    id: 'C-11',
    category: 'Atención al Cliente',
    name: 'Etiquetado de correos (Spam/ofensivo/urgente)',
    problem: 'clasifica la bandeja de entrada según el tono o intención del correo.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/2740-basic-automatic-gmail-email-labelling-with-openai-and-gmail-api/'
  },
  {
    id: 'C-12',
    category: 'Atención al Cliente',
    name: 'Integración de chat en vivo con CRM',
    problem: 'sincroniza conversaciones de chat en vivo con el CRM, asigna tickets a agentes y registra notas de la interacción.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5135-multi-channel-customer-support-automation-suite/'
  },
  {
    id: 'C-13',
    category: 'Atención al Cliente',
    name: 'Suite multicanal de asignación de soporte',
    problem: 'sistema centralizado que captura solicitudes de distintas redes y las categoriza.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5135-multi-channel-customer-support-automation-suite/'
  },
  {
    id: 'C-14',
    category: 'Atención al Cliente',
    name: 'Bot de soporte multi-modal en Telegram',
    problem: 'agente de servicio al cliente que recibe texto, imágenes o audios en aplicaciones de mensajería.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5589-create-a-multi-modal-telegram-support-bot-with-gpt-4-and-supabase-rag/'
  },
  {
    id: 'C-15',
    category: 'Atención al Cliente',
    name: 'Soporte proactivo y monitoreo de SLA',
    problem: 'escala tickets de soporte que están por violar los tiempos de respuesta preacordados.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/9829-proactive-sla-monitoring-and-ticket-escalation-with-zendesk-slack-and-google-sheets/'
  },
  {
    id: 'C-16',
    category: 'Atención al Cliente',
    name: 'Asistente de autoservicio con base de conocimientos',
    problem: 'responde preguntas usando un motor de búsqueda y proporciona enlaces a artículos relevantes.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5589-create-a-multi-modal-telegram-support-bot-with-gpt-4-and-supabase-rag/'
  },
  {
    id: 'C-17',
    category: 'Atención al Cliente',
    name: 'Detección de clientes VIP y priorización',
    problem: 'evalúa si un ticket corresponde a un cliente VIP y activa reglas de prioridad y notificación inmediata.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5135-multi-channel-customer-support-automation-suite/'
  },
  {
    id: 'C-18',
    category: 'Atención al Cliente',
    name: 'Gestión de renovaciones de clientes o proveedores',
    problem: 'lee fechas de expiración en bases de datos y manda correos preventivos pidiendo acción.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/6935-automate-vendor-contract-renewals-and-reminders-with-gpt-41-mini-slack-and-gmail/'
  },
  {
    id: 'C-19',
    category: 'Atención al Cliente',
    name: 'Chatbot RAG para resolver dudas con Drive',
    problem: 'agente que usa los documentos internos del negocio para dar soporte a preguntas frecuentes sin fallar.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/2753-rag-chatbot-for-company-documents-using-google-drive-and-gemini/'
  },
  {
    id: 'C-20',
    category: 'Atención al Cliente',
    name: 'Slack AI Chatbot para DMs (Atención interna/externa)',
    problem: 'responde consultas arrojando métricas o información del negocio a demanda.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5845-slack-ai-chatbot-context-aware-replies-to-mentions-and-also-dms/'
  },
  {
    id: 'O-01',
    category: 'Operaciones',
    name: 'Gestión de archivos entrantes y notificación',
    problem: 'alerta cuando se suben documentos nuevos y organiza el almacenamiento, clave en onboarding de empleados.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/13192-process-incoming-files-and-notify-via-email-with-github-storage/'
  },
  {
    id: 'O-02',
    category: 'Operaciones',
    name: 'Procesamiento de facturas con validación OCR',
    problem: 'extrae líneas de cobro y totales desde comprobantes de gastos operativos.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/4247-invoice-processor-and-validator-with-ocr-ai-and-google-sheets/'
  },
  {
    id: 'O-03',
    category: 'Operaciones',
    name: 'Conversión y tracking de proyectos desde repositorios',
    problem: 'enruta el trabajo técnico y lo sincroniza con JIRA de manera multi-repositorio.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7048-auto-create-github-prs-and-jira-updates-from-git-commit-commands-multi-repo/'
  },
  {
    id: 'O-04',
    category: 'Operaciones',
    name: 'Procesamiento Automático de Facturas con OCR',
    problem: 'flujo exacto que extrae detalles para facilitar la aprobación de gastos operacionales.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/4247-invoice-processor-and-validator-with-ocr-ai-and-google-sheets/'
  },
  {
    id: 'O-05',
    category: 'Operaciones',
    name: 'Extracción y descubrimiento de reportes web',
    problem: 'levanta datos operativos de páginas externas regularmente para armar métricas en Sheets.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/11232-automatically-discover-and-extract-reports-from-websites-using-gpt-and-google-sheets/'
  },
  {
    id: 'O-06',
    category: 'Operaciones',
    name: 'Automatización del ciclo de facturación completo',
    problem: 'plantilla directa de Intuz que abarca desde la cobranza hasta el registro ERP de la operación.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7291-full-cycle-invoice-automation-airtable-quickbooks-and-stripe/'
  },
  {
    id: 'O-07',
    category: 'Operaciones',
    name: 'Sincronización de GitHub PR y JIRA (multi-repo)',
    problem: 'puente exacto para mantener comunicación entre desarrolladores y gestores de proyecto.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7048-auto-create-github-prs-and-jira-updates-from-git-commit-commands-multi-repo/'
  },
  {
    id: 'O-08',
    category: 'Operaciones',
    name: 'Sincronización de JIRA desde commits (único repo)',
    problem: 'plantilla para equipos pequeños que ata control de versiones con sus tableros ágiles.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/6773-automate-github-prs-and-jira-updates-from-git-commit-commands-single-repo/'
  },
  {
    id: 'O-09',
    category: 'Operaciones',
    name: 'Notas de release con IA',
    problem: 'compila automáticamente los cambios del sistema en un documento comprensible para los usuarios.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/6129-automate-github-jira-release-notes-with-google-gemini-and-notification-over-email/'
  },
  {
    id: 'O-10',
    category: 'Operaciones',
    name: 'Briefings previos a reuniones',
    problem: 'envía a Slack el resumen de quién asiste, los tickets involucrados y la historia del participante.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/13224-send-pre-meeting-slack-briefings-using-google-calendar-notion-github-and-jira/'
  },
  {
    id: 'O-11',
    category: 'Operaciones',
    name: 'Extracción de datos de faxes y PDFs',
    problem: 'usa procesamiento de Gemini para limpiar formatos antiguos en datos estructurados.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/8939-automate-data-extraction-from-faxes-and-pdfs-using-google-gemini-and-google-sheets/'
  },
  {
    id: 'O-12',
    category: 'Operaciones',
    name: 'Reportes semanales de auditoría y seguridad',
    problem: 'examina los logs operativos buscando anomalías y las despacha por correo a jefaturas de TI.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/10112-automated-weekly-security-audit-reports-with-gmail-delivery/'
  },
  {
    id: 'O-13',
    category: 'Operaciones',
    name: 'Sincronización de inventario',
    problem: 'sincroniza niveles de inventario entre plataformas de e‑commerce (Shopify, WooCommerce) y ERP, actualizando automáticamente cantidades y reportando roturas de stock.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/12871-sync-inventory-updates-between-systems-via-webhook-and-google-sheets-logging/'
  },
  {
    id: 'O-14',
    category: 'Operaciones',
    name: 'Gestión de órdenes de compra',
    problem: 'genera órdenes de compra automáticamente al detectarse solicitudes o niveles bajos de inventario.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/10680-intelligent-purchase-order-generator-with-ai-supplier-selection/'
  },
  {
    id: 'O-15',
    category: 'Operaciones',
    name: 'Automatización de backups y archiving',
    problem: 'un proceso fundamental de operaciones para mantener los sistemas y flujos resguardados diariamente.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/3559-automated-n8n-workflow-backup-system-with-google-drive-and-archiving/'
  },
  {
    id: 'O-16',
    category: 'Operaciones',
    name: 'Escalado IT Ops mediante Chatbot de conocimiento',
    problem: 'IA que soluciona consultas nivel 1 o escala automáticamente incidentes mayores.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/2397-it-ops-ai-slackbot-workflow-chat-with-your-knowledge-base/'
  },
  {
    id: 'O-17',
    category: 'Operaciones',
    name: 'Tracking de fechas clave para planillas/turnos',
    problem: 'código que verifica disponibilidades o vencimientos y alerta a RR. HH. / Operaciones.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5735-automate-employee-date-tracking-and-reminders-for-hr-with-javascript/'
  },
  {
    id: 'O-18',
    category: 'Operaciones',
    name: 'Procesamiento automático de documentos financieros',
    problem: 'clasifica hojas de ruta, facturas o papeles logísticos extrayendo su contenido por reconocimiento óptico.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/9054-automated-financial-document-processing-with-google-gemini-ocr/'
  },
  {
    id: 'O-19',
    category: 'Operaciones',
    name: 'Sincronización de tiempos y control de proyectos',
    problem: 'empalma las horas reportadas en el gestor de tareas hacia los proyectos del CRM para el control de rentabilidad.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/6831-real-time-clickup-time-tracking-to-hubspot-project-sync/'
  },
  {
    id: 'O-20',
    category: 'Operaciones',
    name: 'Auditoría continua de seguridad en sistemas',
    problem: 'elabora el checklist de cumplimiento técnico del equipo enviándolo directamente a los encargados.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/10112-automated-weekly-security-audit-reports-with-gmail-delivery/'
  },
  {
    id: 'U-01',
    category: 'Uso personal',
    name: 'Aplicaciones de empleo y seguimiento de estado',
    problem: 'lee ofertas de una hoja de Google, aplica automáticamente a trabajos en LinkedIn/Indeed, actualiza estados y envía notificaciones.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5906-automated-job-applications-and-status-tracking-with-linkedin-indeed-and-google-sheets/'
  },
  {
    id: 'U-02',
    category: 'Uso personal',
    name: 'Administrador de vida personal con Telegram y voz',
    problem: 'un asistente llamado Jackie resume emails, consulta el calendario, gestiona tareas y responde por texto o voz; integra Gmail, Google\xa0Calendar y Google\xa0Tasks.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/8237-personal-life-manager-with-telegram-google-services-and-voice-enabled-ai/'
  },
  {
    id: 'U-03',
    category: 'Uso personal',
    name: 'Gestión de recordatorios en Telegram con Claude',
    problem: 'convierte Telegram en un gestor de tareas usando Anthropic Claude; crea, actualiza y borra tareas en tablas de n8n y envía resúmenes diarios.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/15933-manage-telegram-task-reminders-with-claude-and-n8n-data-tables/'
  },
  {
    id: 'U-04',
    category: 'Uso personal',
    name: 'Seguimiento y consulta de gastos por Telegram',
    problem: 'transcribe mensajes de voz, categoriza gastos con un agente GPT‑4.1, los guarda en Sheets y permite consultas como “¿Cuánto gasté en comida la semana pasada?”.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/10290-track-and-query-expenses-via-telegram-with-gpt-41-mini-and-google-sheets/'
  },
  {
    id: 'U-05',
    category: 'Uso personal',
    name: 'Boletín diario personalizado',
    problem: 'recupera artículos de RSS, usa Gemini para filtrar contenidos según intereses y envía un boletín HTML cada mañana.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/10196-create-a-personalized-daily-newsletter-with-google-gemini-ai-and-rss-feeds/'
  },
  {
    id: 'U-06',
    category: 'Uso personal',
    name: 'Coaching de confianza con AI para mujeres',
    problem: 'ofrece un coach personalizado que guía a las usuarias mediante chat, detecta su etapa profesional y su intención, guarda perfiles en Google\xa0Sheets y envía check‑ins semanales.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/14020-build-an-ai-confidence-coach-for-women-with-gpt-4o-google-sheets-and-gmail/'
  },
  {
    id: 'U-07',
    category: 'Uso personal',
    name: 'Asistente personal por email',
    problem: 'analiza correos entrantes, prioriza mensajes importantes, crea recordatorios y genera un resumen diario para el usuario.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/4723-ai-personal-assistant/'
  },
  {
    id: 'U-08',
    category: 'Uso personal',
    name: 'Recordatorios de tareas diarias e informes de actividad',
    problem: 'se encarga de alertar sobre hitos del día mediante Slack y Google Sheets.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7711-automated-task-reminders-and-daily-recaps-using-google-sheets-and-slack/'
  },
  {
    id: 'U-09',
    category: 'Uso personal',
    name: 'Administrador de finanzas personales con Google Sheets',
    problem: 'consolida ingresos y gastos de diferentes cuentas, crea gráficos y envía un reporte mensual por correo.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/7411-ai-powered-personal-finances-manager-with-gemini-telegram-and-google-sheets/'
  },
  {
    id: 'U-10',
    category: 'Uso personal',
    name: 'Lectura, sumario y análisis de sitios web',
    problem: 'absorbe artículos densos y genera síntesis directas para agilizar la lectura de productividad.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/1951-scrape-and-summarize-webpages-with-ai/'
  },
  {
    id: 'U-11',
    category: 'Uso personal',
    name: 'Conversor de voz a notas',
    problem: 'graba mensajes de voz en Telegram, los convierte en texto con servicios de transcripción y los guarda en Google\xa0Docs o Notion como notas.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/6013-create-personal-notes-with-voice-transcription-using-local-llama-and-telegram/'
  },
  {
    id: 'U-12',
    category: 'Uso personal',
    name: 'Agenda diaria automática',
    problem: 'recoge eventos del calendario, tareas y correos no leídos y envía un resumen diario al usuario por correo o Telegram (inspirado en herramientas de agenda diaria mencionadas en la comunidad de n8n).',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/4723-ai-personal-assistant/'
  },
  {
    id: 'U-13',
    category: 'Uso personal',
    name: 'Resúmenes de videos de YouTube vía Chat',
    problem: 'extrae transcripciones y condensa información extensa de estudio en puntos clave enviados por mensajería.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/3156-summarize-youtube-videos-and-chat-about-content-with-gpt-4o-mini-via-telegram/'
  },
  {
    id: 'U-14',
    category: 'Uso personal',
    name: 'Seguimiento de hábitos',
    problem: 'registra hábitos diarios mediante formularios o mensajes; genera estadísticas semanales y envía motivaciones o recordatorios.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/10688-daily-habit-rpg-gamified-gmail-reminders-with-quest-system-and-progress-tracking/'
  },
  {
    id: 'U-15',
    category: 'Uso personal',
    name: 'Autoguardado de información vital con etiquetado AI',
    problem: 'organiza el conocimiento de notas o mensajes importantes directamente en bases de Notion.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/4502-starred-slack-messages-to-notion-database-with-ai-auto-tagging/'
  },
  {
    id: 'U-16',
    category: 'Uso personal',
    name: 'Respaldos en la nube para proyectos personales',
    problem: 'rutina de exportación de archivos técnicos o flujos a Drive para prevenir pérdida de trabajo.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/3918-backup-automation-for-n8n-workflows-to-google-drive-daily-or-manual/'
  },
  {
    id: 'U-17',
    category: 'Uso personal',
    name: 'Creación automática de playlists',
    problem: 'usa datos de reproducción de Spotify para generar listas de reproducción semanales basadas en estados de ánimo o géneros.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5923-create-playlists-and-control-your-spotify-player-with-gpt-4/'
  },
  {
    id: 'U-18',
    category: 'Uso personal',
    name: 'Asistente personal para comandos de voz y búsquedas',
    problem: 'un asistente integral construido sobre Llama que responde a inputs del usuario realizando acciones web o resolviendo queries.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/5870-build-a-smart-personal-assistant-with-groq-llama-and-search-tools/'
  },
  {
    id: 'U-19',
    category: 'Uso personal',
    name: 'Gestión de recetas y lista de compras',
    problem: 'organiza recetas favoritas, crea menús semanales y genera listas de compras automáticas en Google\xa0Keep o Tasks.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/8241-weekly-meal-planner-ai-generated-grocery-lists-with-price-comparison-to-whatsapp/'
  },
  {
    id: 'U-20',
    category: 'Uso personal',
    name: 'Gamificación y seguimiento de hábitos y metas',
    problem: 'sistema de misiones y progreso estilo RPG que recompensa la constancia en el desarrollo personal.',
    savingsHours: 3,
    tool: 'n8n',
    difficulty: 'Media',
    templateUrl: 'https://n8n.io/workflows/10688-daily-habit-rpg-gamified-gmail-reminders-with-quest-system-and-progress-tracking/'
  },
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
