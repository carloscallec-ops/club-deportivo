import type { ContractModuleId, ContractRecord } from '../types/clm';

export interface SampleContractTemplate {
  moduleId: ContractModuleId;
  label: string;
  fileName: string;
  content: string;
}

export const SAMPLE_CONTRACTS_TO_CLASSIFY: SampleContractTemplate[] = [
  {
    moduleId: 'jugadores',
    label: 'Jugador — Contrato Deportivo Plantel',
    fileName: 'Contrato_Futbolista_Janner_Corozo_2026.txt',
    content: `CONTRATO DE TRABAJO DE FUTBOLISTA PROFESIONAL - PLANTEL PROFESIONAL 2026
Entre Barcelona Sporting Club, debidamente representado por su Gerencia General, y EL JUGADOR: Janner Hitcler Corozo Alman, con Cédula 0803456129.
PRIMERA: Objeto.- El futbolista se compromete a prestar sus servicios deportivos profesionales en el plantel profesional de Barcelona SC para las competencias de LigaPro y Copa CONMEBOL Libertadores durante la temporada 2026-2027.
SEGUNDA: Derechos Federativos y Derechos de Imagen.- El Club mantiene el registro de los derechos deportivos y federativos ante la FEF y FIFA.
TERCERA: Remuneración.- El salario mensual será de USD 28,500 más prima por rendimiento por goles y clasificación internacional.
CUARTA: Plazo.- Desde el 15/01/2026 hasta el 31/12/2027. Cláusula de rescisión unilateral fijada en USD 2,500,000.`,
  },
  {
    moduleId: 'auspicios',
    label: 'Auspicio — Patrocinio Camiseta y Estadio',
    fileName: 'Convenio_Auspicio_Cerveceria_Nacional_2026.txt',
    content: `CONTRATO DE AUSPICIO Y PATROCINIO COMERCIAL OFICIAL
Entre Barcelona Sporting Club y EL AUSPICIANTE: Cervecería Nacional CN S.A., RUC 0990018725001.
PRIMERA: Objeto.- El Patrocinador adquiere la categoría de Sponsor Oficial con presencia de marca en la camiseta oficial, vallas LED del Estadio Monumental Banco Pichincha y activaciones digitales en días de partido.
SEGUNDA: Exclusividad Comercial.- El Club garantiza exclusividad de categoría cervecera durante toda la vigencia del patrocinio.
TERCERA: Valor del Auspicio.- La contraprestación anual asciende a USD 850,000 pagaderos de forma trimestral desde 01/02/2026 hasta 31/01/2028.`,
  },
  {
    moduleId: 'administradores',
    label: 'Administrador — Dirección Técnica / Gerencia',
    fileName: 'Contrato_Director_Deportivo_Gestion_2026.txt',
    content: `CONTRATO DE SERVICIOS DIRECTIVOS Y ALTA ADMINISTRACIÓN
Entre Barcelona Sporting Club y EL ADMINISTRADOR: Matías Alejandro Oyola, Cédula 0954321987, en calidad de Director Deportivo del Club.
PRIMERA: Objeto.- El Administrador ejercerá funciones de alta dirección, planificación del área deportiva, coordinación con la Gerencia General y reporte directo al Directorio BSC.
SEGUNDA: Confidencialidad Ejecutiva y Representación.- El directivo asume obligación estricta de confidencialidad ejecutiva sobre presupuestos, negociaciones y poderes especiales otorgados.
TERCERA: Honorarios.- Honorario mensual de USD 14,000 desde 10/01/2026 hasta 10/01/2028.`,
  },
  {
    moduleId: 'creditos',
    label: 'Crédito — Línea Financiera Bancaria',
    fileName: 'Pagare_Linea_Credito_Banco_Guayaquil_2026.txt',
    content: `CONTRATO DE LÍNEA DE CRÉDITO Y MUTUO FINANCIERO CON GARANTÍA
Entre la INSTITUCIÓN FINANCIERA: Banco de Guayaquil S.A., RUC 0990049459001, y Barcelona Sporting Club.
PRIMERA: Desembolso.- El Banco otorga una línea de crédito rotativa por USD 1,200,000 destinada a capital de trabajo institucional.
SEGUNDA: Tasa de Interés y Pagaré.- El crédito devengará una tasa de interés anual del 9.45% reajustable, respaldado por pagaré a la orden y cesión de flujos en fideicomiso.
TERCERA: Covenants y Plazo.- Vigencia desde 01/03/2026 hasta 01/03/2029 con amortización de capital e intereses mensuales.`,
  },
  {
    moduleId: 'licencias',
    label: 'Licencia — Merchandising Oficial y Marca',
    fileName: 'Contrato_Licenciamiento_Marca_Merchandising_2026.txt',
    content: `CONTRATO DE LICENCIAMIENTO DE MARCA Y PROPIEDAD INTELECTUAL
Entre Barcelona Sporting Club (LICENCIANTE) y LICENCIATARIO: Textil Ecuatoriana Andina S.A., RUC 1791234567001.
PRIMERA: Uso de Marca.- El Licenciante concede autorización no exclusiva para el uso de marca, escudo oficial y signos distintivos registrados ante el SENADI para la fabricación de productos oficiales y merchandising oficial.
SEGUNDA: Regalías (Royalties).- El Licenciatario pagará regalías equivalentes al 12% sobre ventas netas, con mínimo garantizado anual de USD 95,000.
TERCERA: Vigencia.- Del 01/04/2026 al 31/03/2028.`,
  },
  {
    moduleId: 'acuerdos_pagos',
    label: 'Acuerdo de Pago — Convenio con Acreedor',
    fileName: 'Acuerdo_de_Pago_Reconocimiento_Deuda_2026.txt',
    content: `ACUERDO DE PAGO, RECONOCIMIENTO DE DEUDA Y CRONOGRAMA DE CUOTAS
Entre Barcelona Sporting Club y EL ACREEDOR: Club Atlético Torque SAD / Representante Legal.
PRIMERA: Antecedentes.- Las partes reconocen obligaciones pendientes por saldo insoluto de USD 180,000 correspondiente a cuotas vencidas de transferencia.
SEGUNDA: Tabla de Amortización.- El Club se obliga a cancelar la deuda en 12 cuotas mensuales de USD 15,000 según cronograma de pagos desde 05/02/2026 hasta 05/01/2027.
TERCERA: Levantamiento de Prohibición.- Con la firma del presente convenio de pago y pago de la primera cuota, el acreedor solicita ante FIFA el levantamiento de prohibición de fichar y declara finiquito al concluir la última cuota.`,
  },
  {
    moduleId: 'proveedores',
    label: 'Proveedor — Mantenimiento Estadio Monumental',
    fileName: 'Contrato_Proveedor_Cesped_Seguridad_Monumental.txt',
    content: `CONTRATO DE PRESTACIÓN DE SERVICIOS Y SUMINISTRO DE PROVEEDOR
Entre Barcelona Sporting Club y EL PROVEEDOR: AgroTurf & Estadios del Pacífico S.A., RUC 0992876543001.
PRIMERA: Objeto.- El Proveedor ejecutará el mantenimiento técnico integral del césped profesional del Estadio Monumental Banco Pichincha, suministro de insumos y fertilización conforme acuerdo de nivel de servicio (SLA).
SEGUNDA: Facturación Mensual.- El valor del contrato asciende a USD 6,800 mensuales más IVA, contra entrega de informes agronómicos y orden de compra.
TERCERA: Plazo.- Desde 01/01/2026 hasta 31/12/2026.`,
  },
];

export const INITIAL_CONTRACTS: ContractRecord[] = [
  {
    id: 'ctr-001',
    code: 'BSC-JUG-2026-001',
    title: 'Contrato Profesional — Octavio Rivero',
    moduleId: 'jugadores',
    counterparty: 'Raúl Octavio Rivero Falero',
    counterpartyId: 'PAS UY-884210',
    valueUSD: 420000,
    paymentFrequency: 'Mensual',
    startDate: '2025-07-01',
    endDate: '2027-06-30',
    stage: 'vigente',
    riskLevel: 'medio',
    owner: 'Abg. Andrés Cevallos',
    fileName: 'Contrato_Futbolista_Octavio_Rivero_2025_2027.pdf',
    fileType: 'application/pdf',
    fileSize: 482310,
    rawText:
      'Contrato de trabajo de futbolista profesional registrado ante FEF y LigaPro. Incluye derechos deportivos, derechos de imagen al 100% en competiciones oficiales, prima por clasificación a fase de grupos CONMEBOL Libertadores y cláusula de rescisión internacional.',
    extractedClauses: [
      'Cláusula de Rescisión / Terminación',
      'Propiedad Intelectual / Imagen',
      'Jurisdicción / Arbitraje / TAS-FIFA',
    ],
    classificationConfidence: 97,
    classificationReasons: ['Futbolista profesional', 'Derechos deportivos', 'LigaPro', 'FEF'],
    autoRenew: false,
    notes: 'Inscrito en sistema COMET FEF sin observaciones.',
    auditTrail: [
      {
        id: 'aud-1',
        date: '2025-06-28',
        actor: 'Abg. Andrés Cevallos',
        action: 'Contrato firmado y archivado',
        note: 'Validación FEF/LigaPro completada.',
        stage: 'vigente',
      },
    ],
    createdAt: '2025-06-25T10:00:00Z',
    updatedAt: '2025-06-28T16:30:00Z',
  },
  {
    id: 'ctr-002',
    code: 'BSC-JUG-2026-002',
    title: 'Renovación y Préstamo — Allen Obando',
    moduleId: 'jugadores',
    counterparty: 'Allen Aldair Obando Ayoví',
    counterpartyId: '0951283940',
    valueUSD: 195000,
    paymentFrequency: 'Mensual',
    startDate: '2026-02-01',
    endDate: '2026-12-31',
    stage: 'revision_legal',
    riskLevel: 'alto',
    owner: 'Abg. Andrés Cevallos',
    fileName: 'Adenda_Cesion_Derechos_Deportivos_Obando.docx',
    fileType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    fileSize: 184200,
    rawText:
      'Adenda de cesión temporal y ajuste de derechos federativos de futbolista profesional ante FIFA TMS. Incluye porcentaje de futura transferencia y cláusula de repesca.',
    extractedClauses: [
      'Cláusula de Rescisión / Terminación',
      'Jurisdicción / Arbitraje / TAS-FIFA',
      'Confidencialidad y Reserva',
    ],
    classificationConfidence: 95,
    classificationReasons: ['Derechos federativos', 'Cesión temporal', 'Normativa FIFA'],
    autoRenew: false,
    notes: 'Pendiente revisión de porcentaje de plusvalía por transferencia.',
    auditTrail: [
      {
        id: 'aud-2',
        date: '2026-11-28',
        actor: 'Secretaría Técnica',
        action: 'Carga inicial en repositorio',
        note: 'Clasificado automáticamente en Módulo Jugadores (95%).',
        stage: 'borrador',
      },
      {
        id: 'aud-3',
        date: '2026-12-01',
        actor: 'Abg. Andrés Cevallos',
        action: 'Enviado a Revisión Legal BSC',
        note: 'Verificando cláusula de retorno anticipado.',
        stage: 'revision_legal',
      },
    ],
    createdAt: '2026-11-28T11:20:00Z',
    updatedAt: '2026-12-01T09:15:00Z',
  },
  {
    id: 'ctr-003',
    code: 'BSC-AUS-2026-001',
    title: 'Main Sponsor — Banco Pichincha (Estadio & Camiseta)',
    moduleId: 'auspicios',
    counterparty: 'Banco Pichincha C.A.',
    counterpartyId: 'RUC 1790010937001',
    valueUSD: 1450000,
    paymentFrequency: 'Trimestral',
    startDate: '2026-01-01',
    endDate: '2028-12-31',
    stage: 'vigente',
    riskLevel: 'medio',
    owner: 'Abg. Carolina Mendoza',
    fileName: 'Contrato_Auspicio_Principal_Banco_Pichincha_2026.pdf',
    fileType: 'application/pdf',
    fileSize: 912400,
    rawText:
      'Contrato de auspicio y patrocinio principal que otorga naming del Estadio Monumental Banco Pichincha, presencia frontal en la camiseta oficial, vallas LED y exclusividad comercial en servicios financieros.',
    extractedClauses: [
      'Exclusividad Comercial o Deportiva',
      'Propiedad Intelectual / Imagen',
      'Renovación / Prórroga',
    ],
    classificationConfidence: 98,
    classificationReasons: ['Contrato de auspicio', 'Naming rights', 'Presencia en camiseta', 'Vallas publicitarias'],
    autoRenew: true,
    notes: 'Entregables de marketing verificados para la temporada 2026.',
    auditTrail: [
      {
        id: 'aud-4',
        date: '2026-01-05',
        actor: 'Presidencia BSC',
        action: 'Suscripción definitiva',
        note: 'Contrato maestro vigente hasta 2028.',
        stage: 'vigente',
      },
    ],
    createdAt: '2025-12-18T14:00:00Z',
    updatedAt: '2026-01-05T18:00:00Z',
  },
  {
    id: 'ctr-004',
    code: 'BSC-AUS-2026-002',
    title: 'Auspicio Indumentaria Oficial — Marathon Sports',
    moduleId: 'auspicios',
    counterparty: 'Marathon Sports S.A.',
    counterpartyId: 'RUC 1791285412001',
    valueUSD: 680000,
    paymentFrequency: 'Anual',
    startDate: '2024-01-01',
    endDate: '2026-12-31',
    stage: 'por_vencer',
    riskLevel: 'alto',
    owner: 'Abg. Carolina Mendoza',
    fileName: 'Convenio_Patrocinio_Indumentaria_Marathon.pdf',
    fileType: 'application/pdf',
    fileSize: 640120,
    rawText:
      'Convenio de patrocinio técnico e indumentaria oficial del primer plantel, formativas y equipo femenino. Incluye dotación anual, regalías por camiseta oficial y cláusula de derecho de tanteo para renovación.',
    extractedClauses: [
      'Exclusividad Comercial o Deportiva',
      'Renovación / Prórroga',
      'Penalidades y Mora',
    ],
    classificationConfidence: 94,
    classificationReasons: ['Patrocinio', 'Indumentaria oficial', 'Camiseta'],
    autoRenew: false,
    notes: 'Alerta: ventana de negociación de renovación vence este mes.',
    auditTrail: [
      {
        id: 'aud-5',
        date: '2026-11-20',
        actor: 'Sistema CLM BSC',
        action: 'Marcado Por Vencer (menos de 30 días)',
        note: 'Activar mesa comercial de renovación.',
        stage: 'por_vencer',
      },
    ],
    createdAt: '2024-01-03T09:00:00Z',
    updatedAt: '2026-11-20T08:00:00Z',
  },
  {
    id: 'ctr-005',
    code: 'BSC-ADM-2026-001',
    title: 'Contrato de Gerencia General — Dirección Ejecutiva',
    moduleId: 'administradores',
    counterparty: 'Ing. José Luis Nogales',
    counterpartyId: '0918273645',
    valueUSD: 144000,
    paymentFrequency: 'Mensual',
    startDate: '2026-01-15',
    endDate: '2027-12-31',
    stage: 'vigente',
    riskLevel: 'bajo',
    owner: 'Abg. Carolina Mendoza',
    fileName: 'Nombramiento_Gerente_General_BSC_2026.pdf',
    fileType: 'application/pdf',
    fileSize: 310000,
    rawText:
      'Contrato de servicios directivos y alta administración como Gerente General de Barcelona Sporting Club. Establece poderes especiales de representación legal conjunta, metas administrativas y confidencialidad ejecutiva.',
    extractedClauses: [
      'Confidencialidad y Reserva',
      'Cláusula de Rescisión / Terminación',
    ],
    classificationConfidence: 96,
    classificationReasons: ['Gerente General', 'Alta Dirección', 'Representación legal', 'Confidencialidad ejecutiva'],
    autoRenew: false,
    notes: 'Poder inscrito en el Registro Mercantil de Guayaquil.',
    auditTrail: [
      {
        id: 'aud-6',
        date: '2026-01-15',
        actor: 'Directorio BSC',
        action: 'Aprobación y firma',
        note: 'Nombramiento vigente.',
        stage: 'vigente',
      },
    ],
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-15T15:00:00Z',
  },
  {
    id: 'ctr-006',
    code: 'BSC-CRE-2026-001',
    title: 'Línea de Crédito Rotativa — Banco Bolivariano',
    moduleId: 'creditos',
    counterparty: 'Banco Bolivariano C.A.',
    counterpartyId: 'RUC 0990379017001',
    valueUSD: 950000,
    paymentFrequency: 'Mensual',
    startDate: '2026-03-01',
    endDate: '2028-03-01',
    stage: 'aprobacion_financiera',
    riskLevel: 'alto',
    owner: 'Abg. Roberto Zambrano',
    fileName: 'Pagare_Mutuo_Banco_Bolivariano_2026.pdf',
    fileType: 'application/pdf',
    fileSize: 750400,
    rawText:
      'Contrato de mutuo y línea de crédito bancaria con pagaré a la orden, tasa de interés reajustable del 9.2%, covenants financieros trimestrales y garantía sobre flujos de taquilla mediante fideicomiso.',
    extractedClauses: [
      'Garantías y Pólizas',
      'Penalidades y Mora',
      'Jurisdicción / Arbitraje / TAS-FIFA',
    ],
    classificationConfidence: 98,
    classificationReasons: ['Línea de crédito', 'Contrato de mutuo', 'Pagaré a la orden', 'Fideicomiso financiero'],
    autoRenew: false,
    notes: 'En revisión de tasa efectiva y condiciones de prepago por Tesorería.',
    auditTrail: [
      {
        id: 'aud-7',
        date: '2026-11-18',
        actor: 'Abg. Roberto Zambrano',
        action: 'Validación legal completada',
        note: 'Remitido a Dirección Financiera para visto bueno.',
        stage: 'aprobacion_financiera',
      },
    ],
    createdAt: '2026-11-12T09:30:00Z',
    updatedAt: '2026-11-18T17:10:00Z',
  },
  {
    id: 'ctr-007',
    code: 'BSC-LIC-2026-001',
    title: 'Licenciamiento de Marca y Merchandising Oficial — BSC Store',
    moduleId: 'licencias',
    counterparty: 'Ídolo Retail Ecuador S.A.',
    counterpartyId: 'RUC 0993104821001',
    valueUSD: 160000,
    paymentFrequency: 'Trimestral',
    startDate: '2026-01-01',
    endDate: '2027-12-31',
    stage: 'vigente',
    riskLevel: 'bajo',
    owner: 'Abg. Valeria Paredes',
    fileName: 'Licencia_Uso_Marca_Escudo_BSC_Merchandising.pdf',
    fileType: 'application/pdf',
    fileSize: 412000,
    rawText:
      'Contrato de licenciamiento de propiedad intelectual para uso de marca, escudo oficial registrado ante el SENADI y comercialización de merchandising oficial con pago de regalías trimestrales del 14%.',
    extractedClauses: [
      'Propiedad Intelectual / Imagen',
      'Exclusividad Comercial o Deportiva',
      'Confidencialidad y Reserva',
    ],
    classificationConfidence: 97,
    classificationReasons: ['Licenciamiento', 'Uso de marca BSC', 'Merchandising oficial', 'Registro SENADI'],
    autoRenew: true,
    notes: 'Control de calidad de hologramas oficiales aprobado.',
    auditTrail: [
      {
        id: 'aud-8',
        date: '2026-01-04',
        actor: 'Abg. Valeria Paredes',
        action: 'Contrato vigente',
        note: 'Registrado en inventario de propiedad intelectual.',
        stage: 'vigente',
      },
    ],
    createdAt: '2025-12-22T12:00:00Z',
    updatedAt: '2026-01-04T11:45:00Z',
  },
  {
    id: 'ctr-008',
    code: 'BSC-ACP-2026-001',
    title: 'Convenio de Pago y Finiquito — Acreedor Deportivo',
    moduleId: 'acuerdos_pagos',
    counterparty: 'Representaciones Deportivas del Sur S.A.',
    counterpartyId: 'RUC 0992441109001',
    valueUSD: 125000,
    paymentFrequency: 'Cuotas',
    startDate: '2026-04-01',
    endDate: '2027-03-31',
    stage: 'firma_directiva',
    riskLevel: 'alto',
    owner: 'Abg. Roberto Zambrano',
    fileName: 'Acuerdo_de_Pago_Obligaciones_Pendientes_2026.docx',
    fileType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    fileSize: 158900,
    rawText:
      'Acuerdo de pago y reconocimiento de deuda sobre obligaciones pendientes. Establece tabla de amortización en 12 cuotas iguales y levantamiento inmediato de reclamación administrativa ante FEF.',
    extractedClauses: [
      'Penalidades y Mora',
      'Jurisdicción / Arbitraje / TAS-FIFA',
      'Cláusula de Rescisión / Terminación',
    ],
    classificationConfidence: 98,
    classificationReasons: ['Acuerdo de pago', 'Reconocimiento de deuda', 'Tabla de amortización', 'Obligaciones pendientes'],
    autoRenew: false,
    notes: 'Listo para firma de Presidencia y representante del acreedor.',
    auditTrail: [
      {
        id: 'aud-9',
        date: '2026-12-02',
        actor: 'Dirección Financiera',
        action: 'Aprobación de flujo de cuotas',
        note: 'Validado presupuesto mensual de cuotas.',
        stage: 'firma_directiva',
      },
    ],
    createdAt: '2026-11-29T16:10:00Z',
    updatedAt: '2026-12-02T14:20:00Z',
  },
  {
    id: 'ctr-009',
    code: 'BSC-PRO-2026-001',
    title: 'Seguridad Privada y Control de Accesos — Estadio Monumental',
    moduleId: 'proveedores',
    counterparty: 'GuayasSeguridad Integral Cía. Ltda.',
    counterpartyId: 'RUC 0991458732001',
    valueUSD: 216000,
    paymentFrequency: 'Mensual',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    stage: 'por_vencer',
    riskLevel: 'medio',
    owner: 'Abg. Valeria Paredes',
    fileName: 'Contrato_Proveedor_Seguridad_Estadio_Monumental.pdf',
    fileType: 'application/pdf',
    fileSize: 520300,
    rawText:
      'Contrato de prestación de servicios de proveedor para seguridad privada, monitoreo CCTV y control de boletería en el Estadio Monumental Banco Pichincha, sujeto a acuerdos de nivel de servicio (SLA) y póliza de responsabilidad civil.',
    extractedClauses: [
      'Garantías y Pólizas',
      'Penalidades y Mora',
      'Renovación / Prórroga',
    ],
    classificationConfidence: 96,
    classificationReasons: ['Contrato de proveedor', 'Prestación de servicios', 'Seguridad y vigilancia', 'Acuerdo SLA'],
    autoRenew: true,
    notes: 'Solicitar actualización de póliza de fiel cumplimiento para renovación 2027.',
    auditTrail: [
      {
        id: 'aud-10',
        date: '2026-11-25',
        actor: 'Sistema CLM BSC',
        action: 'Alerta de vencimiento próximo',
        note: 'Vence el 31/12/2026.',
        stage: 'por_vencer',
      },
    ],
    createdAt: '2025-12-29T10:00:00Z',
    updatedAt: '2026-11-25T09:00:00Z',
  },
];
