import React, { useMemo, useState } from 'react';
import JSZip from 'jszip';

const workers = [
  {
    id: 1,
    name: 'Brayan Azcarate',
    fullName: 'Brayan Alexis Azcarate Prato',
    personalInfo: {
      fullName: 'Brayan Alexis Azcarate Prato',
      firstName: 'Brayan',
      secondName: 'Alexis',
      firstLastName: 'Azcarate',
      secondLastName: 'Prato',
      documentType: 'Cédula de ciudadanía',
      documentNumber: '1032456789',
      gender: 'Masculino',
      rh: 'O+',
      birthDate: '1998-04-12',
      contractType: 'Obra o labor',
      eps: 'Sura',
      arl: 'Sura',
      afp: 'Porvenir',
      cellphone: '3001234567',
      email: 'brayan.azcarate@empresa.com',
      startDate: '2024-01-15',
      endDate: '-',
      status: 'ACTIVO',
      role: 'Técnico electricista',
      address: 'Cra 25 # 45-18',
    },
    role: 'Técnico electricista',
    compliance: 85,
    habilitations: ['Alturas', 'Riesgo eléctrico', 'Espacios confinados'],
    folders: [
      {
        name: 'Documentos base',
        docs: [
          { name: 'Cédula', status: 'Vigente', expiry: '2030-01-15', category: 'Base' },
          { name: 'ARL', status: 'Vigente', expiry: '2026-12-15', category: 'Base' },
          { name: 'Hoja de vida', status: 'Vigente', expiry: '-', category: 'Base' },
        ],
      },
      {
        name: 'Alturas',
        docs: [{ name: 'Certificado trabajo en alturas', status: 'Vigente', expiry: '2026-06-20', category: 'Habilitación' }],
      },
      {
        name: 'Riesgo eléctrico',
        docs: [{ name: 'Certificado riesgo eléctrico', status: 'Vigente', expiry: '2026-08-15', category: 'Habilitación' }],
      },
      {
        name: 'Espacios confinados',
        docs: [{ name: 'Certificado espacios confinados', status: 'Por vencer', expiry: '2026-03-30', category: 'Habilitación' }],
      },
      {
        name: 'Exámenes médicos',
        docs: [{ name: 'Examen médico ocupacional', status: 'Vigente', expiry: '2026-07-18', category: 'Salud' }],
      },
    ],
  },
  {
    id: 2,
    name: 'Carlos Ruiz',
    fullName: 'Carlos Andrés Ruiz Gómez',
    personalInfo: {
      fullName: 'Carlos Andrés Ruiz Gómez',
      firstName: 'Carlos',
      secondName: 'Andrés',
      firstLastName: 'Ruiz',
      secondLastName: 'Gómez',
      documentType: 'Cédula de ciudadanía',
      documentNumber: '80234567',
      gender: 'Masculino',
      rh: 'A+',
      birthDate: '1989-09-08',
      contractType: 'Término indefinido',
      eps: 'Nueva EPS',
      arl: 'Bolívar',
      afp: 'Protección',
      cellphone: '3119876543',
      email: 'carlos.ruiz@empresa.com',
      startDate: '2023-05-20',
      endDate: '-',
      status: 'ACTIVO',
      role: 'Supervisor HSE',
      address: 'Calle 80 # 12-34',
    },
    role: 'Supervisor HSE',
    compliance: 68,
    habilitations: ['Alturas'],
    folders: [
      {
        name: 'Documentos base',
        docs: [
          { name: 'Cédula', status: 'Vigente', expiry: '2031-02-10', category: 'Base' },
          { name: 'ARL', status: 'Vigente', expiry: '2026-11-02', category: 'Base' },
          { name: 'Hoja de vida', status: 'Vigente', expiry: '-', category: 'Base' },
        ],
      },
      {
        name: 'Alturas',
        docs: [{ name: 'Certificado trabajo en alturas', status: 'Vencido', expiry: '2026-02-12', category: 'Habilitación' }],
      },
      {
        name: 'Exámenes médicos',
        docs: [{ name: 'Examen médico ocupacional', status: 'Vigente', expiry: '2026-07-18', category: 'Salud' }],
      },
    ],
  },
];

const substations = [
  {
    name: 'SIEMENS S.A.S',
    template: 'NumeroDocumento-PrimerNombre-PrimerApellido',
    email: 'ingresos.siemens@cliente.com',
    structureKey: 'siemens-sas',
    numberingStyle: 'numeric',
  },
  {
    name: 'SIEMENS ENERGY',
    template: 'Empresa-Apellido-Nombre-TipoDocumento',
    email: 'documental.energy@cliente.com',
    structureKey: 'siemens-energy',
    numberingStyle: 'numeric',
  },
];

const roleRequirements = {
  'Técnico conexionista': [
    ['Hoja de vida', null],
    ['Cédula', null],
    ['Vacunas', null],
    ['Afiliaciones', null],
    ['Examen médico ocupacional', 12],
    ['Certificado de idoneidad', 12],
    ['Póliza', 12],
    ['Actas de EPP y dotación', 4],
    ['Inducción SIM', 12],
    ['Inducción ISA', 12],
    ['Inducción de riesgo eléctrico', 12],
    ['Curso de 40 horas de riesgo eléctrico por la 5018', 12],
    ['Recomendaciones médicas', 12],
    ['Antecedentes', 12],
    ['Diplomas', null],
    ['Tarjeta Conte/Tarjeta profesional', null],
  ],
  'Técnico electricista': [
    ['Hoja de vida', null],
    ['Cédula', null],
    ['Vacunas', null],
    ['Afiliaciones', null],
    ['Examen médico ocupacional', 12],
    ['Certificado de idoneidad', 12],
    ['Póliza', 12],
    ['Actas de EPP y dotación', 4],
    ['Inducción SIM', 12],
    ['Inducción ISA', 12],
    ['Inducción de riesgo eléctrico', 12],
    ['Curso de 40 horas de riesgo eléctrico por la 5018', 12],
    ['Recomendaciones médicas', 12],
    ['Antecedentes', 12],
    ['Diplomas', null],
    ['Tarjeta Conte/Tarjeta profesional', null],
  ],
  'Supervisor de proyectos': [
    ['Hoja de vida', null],
    ['Cédula', null],
    ['Vacunas', null],
    ['Afiliaciones', null],
    ['Examen médico ocupacional', 12],
    ['Certificado de idoneidad', 12],
    ['Póliza', 12],
    ['Actas de EPP y dotación', 4],
    ['Inducción SIM', 12],
    ['Inducción ISA', 12],
    ['Inducción de riesgo eléctrico', 12],
    ['Curso de 40 horas de riesgo eléctrico por la 5018', 12],
    ['Recomendaciones médicas', 12],
    ['Antecedentes', 12],
    ['Diplomas', null],
    ['Tarjeta Conte/Tarjeta profesional', null],
  ],
  'Ingeniero residente': [
    ['Hoja de vida', null],
    ['Cédula', null],
    ['Vacunas', null],
    ['Afiliaciones', null],
    ['Examen médico ocupacional', 12],
    ['Certificado de idoneidad', 12],
    ['Póliza', 12],
    ['Actas de EPP y dotación', 4],
    ['Inducción SIM', 12],
    ['Inducción ISA', 12],
    ['Inducción de riesgo eléctrico', 12],
    ['Curso de 40 horas de riesgo eléctrico por la 5018', 12],
    ['Recomendaciones médicas', 12],
    ['Antecedentes', 12],
    ['Diplomas', null],
    ['Tarjeta Conte/Tarjeta profesional', null],
  ],
  'Ayudante electromecánico': [
    ['Hoja de vida', null],
    ['Cédula', null],
    ['Vacunas', null],
    ['Afiliaciones', null],
    ['Examen médico ocupacional', 12],
    ['Certificado de idoneidad', 12],
    ['Póliza', 12],
    ['Actas de EPP y dotación', 4],
    ['Inducción SIM', 12],
    ['Inducción ISA', 12],
    ['Inducción de riesgo eléctrico', 12],
    ['Curso de 40 horas de riesgo eléctrico por la 5018', 12],
    ['Recomendaciones médicas', 12],
    ['Antecedentes', 12],
    ['Diplomas', null],
  ],
  'Supervisor HSE': [
    ['Hoja de vida', null],
    ['Cédula', null],
    ['Vacunas', null],
    ['Afiliaciones', null],
    ['Examen médico ocupacional', 12],
    ['Certificado de idoneidad', 12],
    ['Póliza', 12],
    ['Actas de EPP y dotación', 4],
    ['Inducción SIM', 12],
    ['Inducción ISA', 12],
    ['Inducción de riesgo eléctrico', 12],
    ['Curso de 40 horas de riesgo eléctrico por la 5018', 12],
    ['Recomendaciones médicas', 12],
    ['Antecedentes', 12],
    ['Diplomas', null],
    ['Licencia de SST', null],
    ['Curso 50 Horas SG SST', 32],
  ],
};

const habilitationCatalog = {
  'Habilitado para conducir': [
    ['Prueba psicosensométrica', 12],
    ['Licencia de conducción', null],
    ['Curso de manejo defensivo', 12],
  ],
  'Habilitado para alturas': [
    ['Curso de 32 o 40 horas de trabajador autorizado en alturas', 18],
  ],
  'Habilitado para trabajos con tensión': [
    ['Tarjeta Conte/Tarjeta profesional', null],
    ['Curso de 40 horas de riesgo eléctrico por la 5018', 12],
    ['Certificado de idoneidad', 12],
    ['Competencia laboral del SENA', 32],
  ],
};

const roleOptions = Object.keys(roleRequirements);
const genderOptions = ['Masculino', 'Femenino', 'Otro'];
const rhOptions = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
const statusOptions = ['ACTIVO', 'INACTIVO'];
const epsOptions = ['SALUD TOTAL', 'NUEVA EPS', 'COOSALUD', 'SANITAS', 'SURA', 'MUTUAL SER', 'COMPENSAR', 'CAFAM'];
const afpOptions = ['Porvenir', 'Protección', 'Colpensiones'];
const profileDateFields = new Set(['birthDate', 'startDate', 'endDate']);

const profileFields = [
  { key: 'fullName', label: 'Nombres y apellidos', placeholder: 'Ej. Brayan Alexis Azcarate Prato' },
  { key: 'documentType', label: 'Tipo documento', placeholder: 'Ej. Cédula de ciudadanía' },
  { key: 'documentNumber', label: 'Número de documento', placeholder: 'Ej. 1032456789' },
  { key: 'gender', label: 'Género', placeholder: 'Seleccione' },
  { key: 'rh', label: 'RH', placeholder: 'Seleccione' },
  { key: 'birthDate', label: 'Fecha nacimiento', placeholder: 'AAAA-MM-DD' },
  { key: 'contractType', label: 'Tipo contrato', placeholder: 'Ej. Obra o labor' },
  { key: 'eps', label: 'EPS', placeholder: 'Seleccione' },
  { key: 'arl', label: 'ARL', placeholder: 'Seleccione' },
  { key: 'afp', label: 'AFP', placeholder: 'Seleccione' },
  { key: 'cellphone', label: 'Número celular', placeholder: 'Ej. 3001234567' },
  { key: 'email', label: 'Email', placeholder: 'Ej. nombre@empresa.com' },
  { key: 'startDate', label: 'Fecha de inicio', placeholder: 'AAAA-MM-DD' },
  { key: 'endDate', label: 'Fecha de retiro', placeholder: 'AAAA-MM-DD o vacío' },
  { key: 'status', label: 'Estado', placeholder: 'Seleccione' },
  { key: 'role', label: 'Cargo', placeholder: 'Ej. Técnico electricista' },
  { key: 'address', label: 'Dirección', placeholder: 'Ej. Cra 25 # 45-18' },
];

function getBadgeClass(status) {
  if (status === 'No aplica') return 'badge badgeBlue';
  if (status === 'Vigente') return 'badge badgeGreen';
  if (status === 'Por vencer' || status === 'Pendiente') return 'badge badgeAmber';
  return 'badge badgeRed';
}

function complianceBarClass(value) {
  if (value >= 90) return 'progressFill progressGreen';
  if (value >= 75) return 'progressFill progressAmber';
  return 'progressFill progressRed';
}

const documentValidityMonths = {
  'Hoja de vida': null,
  'Cédula': null,
  'Vacunas': null,
  'Afiliaciones': null,
  'Certificado de idoneidad': 12,
  'Póliza': 12,
  'Actas de EPP y dotación': 4,
  'Inducción SIM': 12,
  'Inducción ISA': 12,
  'Inducción de riesgo eléctrico': 12,
  'Curso de 40 horas de riesgo eléctrico por la 5018': 12,
  'Recomendaciones médicas': 12,
  'Antecedentes': 12,
  'Diplomas': null,
  'Tarjeta Conte/Tarjeta profesional': null,
  'Licencia de SST': null,
  'Curso 50 Horas SG SST': 32,
  'Prueba psicosensométrica': 12,
  'Licencia de conducción': null,
  'Curso de manejo defensivo': 12,
  'Curso de 32 o 40 horas de trabajador autorizado en alturas': 18,
  'Reentrenamiento de TSA': 18,
  'Competencia laboral del SENA': 32,
  'ARL': null,
  'Examen médico ocupacional': 12,
};

function addMonthsToDate(issueDate, months) {
  const baseDate = new Date(`${issueDate}T00:00:00`);
  if (Number.isNaN(baseDate.getTime())) return null;
  const nextDate = new Date(baseDate);
  nextDate.setMonth(nextDate.getMonth() + months);
  return nextDate.toISOString().slice(0, 10);
}

function getStatusFromExpiry(expiry, fallbackStatus = 'Pendiente') {
  if (!expiry || expiry === '-') return fallbackStatus;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiryDate = new Date(`${expiry}T00:00:00`);
  if (Number.isNaN(expiryDate.getTime())) return fallbackStatus;

  const diffInDays = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));

  if (diffInDays < 0) return 'Vencido';
  if (diffInDays <= 30) return 'Por vencer';
  return 'Vigente';
}

function buildZipName(workerName, substationName) {
  return `${workerName.replace(/\s+/g, '_')}_${substationName.replace(/\s+/g, '_')}.zip`;
}

function escapeCsvValue(value) {
  const safeValue = String(value ?? '');
  return `"${safeValue.replace(/"/g, '""')}"`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getGenderShortValue(gender) {
  if (gender === 'Masculino') return 'M';
  if (gender === 'Femenino') return 'F';
  return gender || '';
}

function sanitizeFileSegment(value) {
  return String(value || 'archivo')
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function getFileExtension(fileName) {
  const match = String(fileName || '').match(/(\.[a-zA-Z0-9]+)$/);
  return match ? match[1] : '.pdf';
}

function enrichDoc(doc) {
  const validityMonths = Object.prototype.hasOwnProperty.call(documentValidityMonths, doc.name)
    ? documentValidityMonths[doc.name]
    : 12;
  const issueDate = doc.issueDate || '';
  const uploadedFileName = doc.uploadedFileName || '';

  if (validityMonths === null) {
    return {
      ...doc,
      uploadedFileName,
      issueDate: '',
      expiry: 'No aplica',
      status: uploadedFileName ? 'No aplica' : 'Pendiente',
      validityMonths: null,
    };
  }

  if (!uploadedFileName) {
    return {
      ...doc,
      uploadedFileName: '',
      issueDate: '',
      expiry: '-',
      status: 'Pendiente',
      validityMonths,
    };
  }

  const expiry = issueDate ? addMonthsToDate(issueDate, validityMonths) || '-' : (doc.expiry || '-');
  const computedStatus = getStatusFromExpiry(expiry, doc.status || 'Pendiente');

  if (
    doc.name === 'Curso de 32 o 40 horas de trabajador autorizado en alturas'
    && issueDate
    && computedStatus === 'Vencido'
  ) {
    return {
      ...doc,
      uploadedFileName,
      issueDate,
      expiry: 'No aplica',
      status: 'No aplica',
      validityMonths,
    };
  }

  return {
    ...doc,
    uploadedFileName,
    issueDate,
    expiry,
    status: computedStatus,
    validityMonths,
  };
}

function getReentrenamientoRequirement(existingDocs) {
  const heightDoc = existingDocs.find((doc) => doc.name === 'Curso de 32 o 40 horas de trabajador autorizado en alturas');
  if (!heightDoc?.issueDate) return [];
  const expiry = addMonthsToDate(heightDoc.issueDate, 18);
  if (!expiry) return [];
  return getStatusFromExpiry(expiry) === 'Vencido' ? [['Reentrenamiento de TSA', 18]] : [];
}

function createEmptyProfile() {
  return {
    fullName: '',
    documentType: 'Cédula de ciudadanía',
    documentNumber: '',
    gender: '',
    rh: '',
    birthDate: '',
    contractType: '',
    eps: '',
    arl: '',
    afp: '',
    cellphone: '',
    email: '',
    startDate: '',
    endDate: '',
    status: 'ACTIVO',
    role: roleOptions[0],
    address: '',
  };
}

function createEmptyAdditionalRequirement() {
  return {
    name: '',
    validityType: 'months',
    validityMonths: '12',
  };
}

function buildFoldersFromProfile(role, selectedHabilitations, existingFolders = [], customRequirements = []) {
  const existingDocs = existingFolders.flatMap((folder) => folder.docs);
  const existingDocsByName = new Map(existingDocs.map((doc) => [doc.name, doc]));
  const usedNames = new Set();

  const buildDoc = (name, validityMonths, category) => {
    const current = existingDocsByName.get(name) || {};
    return enrichDoc({
      name,
      category,
      status: current.status || 'Pendiente',
      issueDate: current.issueDate || '',
      uploadedFileName: current.uploadedFileName || '',
      previewUrl: current.previewUrl || '',
      fileBlob: current.fileBlob || null,
      validityMonths: typeof current.validityMonths === 'number' || current.validityMonths === null ? current.validityMonths : validityMonths,
      expiry: current.expiry || '-',
    });
  };

  const roleFolder = {
    name: 'Requisitos por cargo',
    docs: (roleRequirements[role] || []).reduce((docs, [name, validityMonths]) => {
      if (usedNames.has(name)) return docs;
      usedNames.add(name);
      docs.push(buildDoc(name, validityMonths, 'Cargo'));
      return docs;
    }, []),
  };

  const habilitationFolders = selectedHabilitations.map((habilitation) => {
    let requirements = [...(habilitationCatalog[habilitation] || [])];
    if (habilitation === 'Habilitado para alturas') {
      requirements = [...requirements, ...getReentrenamientoRequirement(existingDocs)];
    }

    return {
      name: habilitation,
      docs: requirements.reduce((docs, [name, validityMonths]) => {
        if (usedNames.has(name)) return docs;
        usedNames.add(name);
        docs.push(buildDoc(name, validityMonths, 'Habilitación'));
        return docs;
      }, []),
    };
  }).filter((folder) => folder.docs.length > 0);

  const customFolder = {
    name: 'Requisitos adicionales',
    docs: customRequirements.reduce((docs, requirement) => {
      if (!requirement?.name || usedNames.has(requirement.name)) return docs;
      usedNames.add(requirement.name);
      const validityMonths = requirement.validityType === 'none' ? null : Number(requirement.validityMonths || 0);
      docs.push(buildDoc(requirement.name, validityMonths, 'Adicional'));
      return docs;
    }, []),
  };

  return [roleFolder, ...habilitationFolders, ...(customFolder.docs.length ? [customFolder] : [])];
}

function getWorkerDocByAliases(worker, aliases) {
  const docs = worker.folders.flatMap((folder) => folder.docs);
  return docs.find((doc) => aliases.includes(doc.name));
}

function buildAutomationDoc(worker, label, aliases) {
  const found = getWorkerDocByAliases(worker, aliases);
  if (found) {
    return {
      name: label,
      status: found.status,
      uploadedFileName: found.uploadedFileName || '',
      previewUrl: found.previewUrl || '',
      fileBlob: found.fileBlob || null,
    };
  }

  return {
    name: label,
    status: 'Faltante',
    uploadedFileName: '',
    previewUrl: '',
    fileBlob: null,
  };
}

function createCustomStructureForm() {
  return {
    editingName: '',
    name: '',
    template: '',
    email: '',
    numberingStyle: 'numeric',
    selectedExistingDoc: '',
    additionalRequirement: '',
    items: [],
  };
}

function formatNumbering(index, style) {
  const position = index + 1;
  if (style === 'zero-padded') return `${String(position).padStart(2, '0')}.`;
  if (style === 'letters') return `${String.fromCharCode(64 + position)}.`;
  return `${position}.`;
}

function isDrivingWorker(worker) {
  return worker.habilitations.includes('Habilitado para conducir')
    || worker.role.toLowerCase().includes('conductor');
}

function isElectricalWorker(worker) {
  return worker.role !== 'Supervisor HSE';
}

function buildSubstationStructure(worker, substation) {
  if (substation.structureKey === 'custom') {
    return (substation.items || []).map((item) => {
      const aliases = item.aliases?.length ? item.aliases : [item.label];
      return buildAutomationDoc(worker, item.label, aliases);
    });
  }

  if (substation.structureKey === 'siemens-sas') {
    const docs = [
      buildAutomationDoc(worker, 'Cédula de ciudadanía', ['Cédula']),
      buildAutomationDoc(worker, 'Seguridad social / Afiliaciones en EPS, ARL, CCF, AFP', ['Afiliaciones']),
      buildAutomationDoc(worker, 'Examen médico ocupacional', ['Examen médico ocupacional']),
      ...(
        worker.role === 'Ayudante electromecánico'
          ? []
          : [buildAutomationDoc(worker, 'Tarjeta Conte o Tarjeta profesional', ['Tarjeta Conte/Tarjeta profesional'])]
      ),
      buildAutomationDoc(worker, 'Curso de 40 horas de riesgo eléctrico por la 5018', ['Curso de 40 horas de riesgo eléctrico por la 5018']),
      buildAutomationDoc(worker, 'Inducción de riesgo eléctrico', ['Inducción de riesgo eléctrico']),
      buildAutomationDoc(worker, 'Certificado de competencia por el SENA', ['Competencia laboral del SENA', 'Certificado de competencia por el SENA']),
      buildAutomationDoc(worker, 'Certificado de idoneidad', ['Certificado de idoneidad']),
      buildAutomationDoc(worker, 'Inducción SIM', ['Inducción SIM']),
      buildAutomationDoc(worker, 'Inducción ISA', ['Inducción ISA']),
      buildAutomationDoc(worker, 'Inducción SIEMENS', ['Inducción SIEMENS']),
      buildAutomationDoc(worker, 'Actas de EPP y dotación', ['Actas de EPP y dotación']),
      buildAutomationDoc(worker, 'Vacunas', ['Vacunas']),
      buildAutomationDoc(worker, 'Hoja de vida', ['Hoja de vida']),
    ];

    if (isDrivingWorker(worker)) {
      docs.push(
        buildAutomationDoc(worker, 'Licencia de conducción', ['Licencia de conducción']),
        buildAutomationDoc(worker, 'Manejo defensivo', ['Curso de manejo defensivo']),
        buildAutomationDoc(worker, 'Prueba psicosensométrica', ['Prueba psicosensométrica'])
      );
    }

    return docs;
  }

  const docs = [
    buildAutomationDoc(worker, 'Registro de inducción y/o capacitación - riesgo eléctrico', ['Inducción de riesgo eléctrico']),
    buildAutomationDoc(worker, 'Pago de seguridad social vigente y/o planillas de afiliación (ARL, EPS, AFP, CCF)', ['Afiliaciones']),
    buildAutomationDoc(worker, 'Certificado de aptitud médica para el cargo', ['Examen médico ocupacional']),
    buildAutomationDoc(worker, 'Registro de inducción HSE de ISA INTERCOLOMBIA y propia empresa contratista', ['Inducción ISA']),
    buildAutomationDoc(worker, 'Registro entrega EPP y dotación', ['Actas de EPP y dotación']),
    buildAutomationDoc(worker, 'Cédula de ciudadanía', ['Cédula']),
    buildAutomationDoc(worker, 'Contrato de trabajo', ['Contrato de trabajo']),
    buildAutomationDoc(worker, 'Hoja de vida', ['Hoja de vida']),
    buildAutomationDoc(worker, 'Carnets de vacunación (tétano, fiebre amarilla, covid)', ['Vacunas']),
    buildAutomationDoc(worker, 'Carta de recomendaciones o remisiones médicas', ['Recomendaciones médicas']),
  ];

  if (isElectricalWorker(worker)) {
    docs.push(
      buildAutomationDoc(worker, 'Carta empresa habilitación trabajo riesgo eléctrico', ['Carta empresa habilitación trabajo riesgo eléctrico']),
      buildAutomationDoc(worker, 'Matrícula profesional o CONTE', ['Tarjeta Conte/Tarjeta profesional'])
    );
  }

  if (isDrivingWorker(worker)) {
    docs.push(
      buildAutomationDoc(worker, 'Licencia de conducción', ['Licencia de conducción']),
      buildAutomationDoc(worker, 'Curso manejo defensivo', ['Curso de manejo defensivo']),
      buildAutomationDoc(worker, 'Examen ocupacional (psicosensométrico)', ['Prueba psicosensométrica'])
    );
  }

  if (worker.habilitations.includes('Habilitado para alturas')) {
    docs.push(
      buildAutomationDoc(worker, 'Certificado de trabajo en alturas avanzado (40 horas)', ['Curso de 32 o 40 horas de trabajador autorizado en alturas']),
      buildAutomationDoc(worker, 'Certificado de trabajo en alturas reentrenamiento', ['Reentrenamiento de TSA'])
    );
  }

  return docs;
}

function calculateWorkerCompliance(worker) {
  const allDocs = worker.folders.flatMap((folder) => folder.docs);
  if (!allDocs.length) return 0;

  const uploadedCount = allDocs.filter((doc) => Boolean(doc.uploadedFileName)).length;
  return Math.round((uploadedCount / allDocs.length) * 100);
}

function runDemoAssertions() {
  const sampleProfile = createEmptyProfile();
  const builtFolders = buildFoldersFromProfile('Supervisor HSE', ['Habilitado para trabajos con tensión']);
  const checks = [
    ['green threshold', complianceBarClass(95).includes('progressGreen')],
    ['amber threshold', complianceBarClass(80).includes('progressAmber')],
    ['red threshold', complianceBarClass(60).includes('progressRed')],
    ['zip naming', buildZipName('Laura Gómez', 'Subestación Norte 115kV') === 'Laura_Gómez_Subestación_Norte_115kV.zip'],
    ['faltante badge', getBadgeClass('Faltante').includes('badgeRed')],
    ['folder builder', builtFolders.some((folder) => folder.name === 'Habilitado para trabajos con tensión')],
    ['profile docs include role folder', buildFoldersFromProfile('Técnico electricista', ['Habilitado para alturas']).some((folder) => folder.name === 'Requisitos por cargo')],
    ['empty profile status', sampleProfile.status === 'ACTIVO'],
    ['empty profile eps field', Object.prototype.hasOwnProperty.call(sampleProfile, 'eps')],
    ['worker compliance range', calculateWorkerCompliance({
      folders: builtFolders,
    }) >= 0],
  ];

  return checks.map(([name, passed]) => ({ name, passed }));
}

export default function THSEPlatformDemo() {
  const [workerList, setWorkerList] = useState(
    workers.map((worker) => ({
      ...worker,
      habilitations: worker.habilitations.map((habilitation) =>
        habilitation === 'Alturas' ? 'Habilitado para alturas'
          : habilitation === 'Riesgo eléctrico' ? 'Habilitado para trabajos con tensión'
            : habilitation
      ),
      folders: buildFoldersFromProfile(
        worker.personalInfo.role,
        worker.habilitations.map((habilitation) =>
          habilitation === 'Alturas' ? 'Habilitado para alturas'
            : habilitation === 'Riesgo eléctrico' ? 'Habilitado para trabajos con tensión'
              : habilitation
        ),
        worker.folders
      ),
      compliance: calculateWorkerCompliance({
        ...worker,
        folders: buildFoldersFromProfile(
          worker.personalInfo.role,
          worker.habilitations.map((habilitation) =>
            habilitation === 'Alturas' ? 'Habilitado para alturas'
              : habilitation === 'Riesgo eléctrico' ? 'Habilitado para trabajos con tensión'
                : habilitation
          ),
          worker.folders
        ),
      }),
    }))
  );
  const [selectedWorkerId, setSelectedWorkerId] = useState(workers[0].id);
  const [selectedSubstation, setSelectedSubstation] = useState(substations[0]);
  const [generated, setGenerated] = useState(false);
  const [actionType, setActionType] = useState('ZIP');
  const [isProfileFormOpen, setIsProfileFormOpen] = useState(false);
  const [isStructureFormOpen, setIsStructureFormOpen] = useState(false);
  const [formMode, setFormMode] = useState('create');
  const [editingWorkerId, setEditingWorkerId] = useState(null);
  const [newProfileData, setNewProfileData] = useState(createEmptyProfile());
  const [selectedHabilitationsForNewProfile, setSelectedHabilitationsForNewProfile] = useState(['Habilitado para alturas']);
  const [customRequirementsForProfile, setCustomRequirementsForProfile] = useState([]);
  const [newAdditionalRequirement, setNewAdditionalRequirement] = useState(createEmptyAdditionalRequirement());
  const [uploadVersion, setUploadVersion] = useState(0);
  const [substationList, setSubstationList] = useState(substations);
  const [structureForm, setStructureForm] = useState(createCustomStructureForm());
  const [isDatabaseViewOpen, setIsDatabaseViewOpen] = useState(false);
  const [isGeneratingZip, setIsGeneratingZip] = useState(false);

  const allSubstations = useMemo(() => substationList, [substationList]);
  const availableAutomationDocs = useMemo(() => {
    const seen = new Set();
    const docs = [];

    Object.values(roleRequirements).flat().forEach(([name]) => {
      if (!seen.has(name)) {
        seen.add(name);
        docs.push(name);
      }
    });

    Object.values(habilitationCatalog).flat().forEach(([name]) => {
      if (!seen.has(name)) {
        seen.add(name);
        docs.push(name);
      }
    });

    workerList.flatMap((worker) => worker.folders.flatMap((folder) => folder.docs)).forEach((doc) => {
      if (!seen.has(doc.name)) {
        seen.add(doc.name);
        docs.push(doc.name);
      }
    });

    return docs.sort((a, b) => a.localeCompare(b));
  }, [workerList]);

  const selectedWorker = useMemo(() => workerList.find((worker) => worker.id === selectedWorkerId) || workerList[0], [workerList, selectedWorkerId]);
  const workerDatabaseColumns = [
    'ESTADO',
    'Número documento',
    'NOMBRE',
    'GENERO',
    'DIRECCION',
    'CIUDAD',
    'Número celular',
    'SEXO',
    'FEC. NACIMIENTO',
    'EMAIL',
    'TIPO DE CONTRATO',
    'FECHA INGRESO',
    'FECHA RETIRO',
    'CARGO',
    'EPS',
    'AFP',
    'CCF',
  ];
  const workerDatabaseRows = useMemo(
    () => workerList.map((worker) => ([
      worker.personalInfo.status || '',
      worker.personalInfo.documentNumber || '',
      worker.fullName || worker.name || '',
      worker.personalInfo.gender || '',
      worker.personalInfo.address || '',
      worker.personalInfo.city || '',
      worker.personalInfo.cellphone || '',
      getGenderShortValue(worker.personalInfo.gender),
      worker.personalInfo.birthDate || '',
      worker.personalInfo.email || '',
      worker.personalInfo.contractType || '',
      worker.personalInfo.startDate || '',
      worker.personalInfo.endDate || '',
      worker.personalInfo.role || worker.role || '',
      worker.personalInfo.eps || '',
      worker.personalInfo.afp || '',
      worker.personalInfo.ccf || '',
    ])),
    [workerList]
  );

  const requiredDocs = useMemo(
    () => buildSubstationStructure(selectedWorker, selectedSubstation),
    [selectedSubstation, selectedWorker]
  );

  const complianceForSubstation = useMemo(() => {
    if (!requiredDocs.length) return 0;
    const uploadedCount = requiredDocs.filter((doc) => Boolean(doc.uploadedFileName)).length;
    return Math.round((uploadedCount / requiredDocs.length) * 100);
  }, [requiredDocs]);

  const hasBlockingIssues = requiredDocs.some((doc) => doc.status === 'Pendiente' || doc.status === 'Vencido');
  const demoAssertions = useMemo(() => runDemoAssertions(), []);
  const allChecksPassed = demoAssertions.every((item) => item.passed);
  const previewFolders = useMemo(
    () => buildFoldersFromProfile(newProfileData.role, selectedHabilitationsForNewProfile, [], customRequirementsForProfile),
    [newProfileData.role, selectedHabilitationsForNewProfile, customRequirementsForProfile]
  );
  const previewFullName = newProfileData.fullName || 'Nuevo trabajador';
  const previewRole = newProfileData.role || 'Cargo por definir';
  const zipName = buildZipName(selectedWorker.name, selectedSubstation.name);
  const emailSubject = `Solicitud de ingreso personal SIM_S/E ${selectedSubstation.name}`;
  const totalCompliance = useMemo(() => {
    if (!workerList.length) return 0;
    return Math.round(workerList.reduce((sum, worker) => sum + worker.compliance, 0) / workerList.length);
  }, [workerList]);
  const activeAlerts = useMemo(
    () => workerList.flatMap((worker) => worker.folders.flatMap((folder) => folder.docs))
      .filter((doc) => doc.status === 'Pendiente' || doc.status === 'Por vencer' || doc.status === 'Vencido').length,
    [workerList]
  );

  const handleWorkerSelect = (worker) => {
    setSelectedWorkerId(worker.id);
    setGenerated(false);
    setIsDatabaseViewOpen(false);
  };

  const handleExportWorkerDatabase = () => {
    if (!workerList.length) return;

    const tableHeader = workerDatabaseColumns
      .map((column) => `<th>${escapeHtml(column)}</th>`)
      .join('');
    const tableBody = workerDatabaseRows
      .map((row) => `<tr>${row.map((value) => `<td>${escapeHtml(value || 'Sin dato')}</td>`).join('')}</tr>`)
      .join('');

    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
        <head>
          <meta charset="UTF-8" />
          <meta name="ProgId" content="Excel.Sheet" />
          <meta name="Generator" content="THSE Demo" />
          <style>
            body { font-family: Calibri, Arial, sans-serif; }
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #b8c4d9; padding: 6px 8px; font-size: 11pt; white-space: nowrap; }
            th {
              background: #0b2e6b;
              color: #ffffff;
              font-weight: 700;
              text-transform: uppercase;
              text-align: center;
            }
            td { background: #ffffff; color: #111827; }
            tr:nth-child(even) td { background: #f8fafc; }
          </style>
        </head>
        <body>
          <table>
            <thead>
              <tr>${tableHeader}</tr>
            </thead>
            <tbody>
              ${tableBody}
            </tbody>
          </table>
        </body>
      </html>
    `;

    const blob = new Blob([`\uFEFF${excelContent}`], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const fileName = 'base_datos_perfiles.xls';
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSubstationChange = (event) => {
    const station = allSubstations.find((item) => item.name === event.target.value) || allSubstations[0];
    setSelectedSubstation(station);
    setGenerated(false);
    setWorkerList((current) => current.map((worker) => ({ ...worker, compliance: calculateWorkerCompliance(worker) })));
  };

  const openMailDraft = () => {
    const workerName = selectedWorker.fullName || selectedWorker.name;
    const workerDocument = selectedWorker.personalInfo.documentNumber || '';
    const workerRole = selectedWorker.personalInfo.role || selectedWorker.role || '';
    const bodyLines = [
      'Cordial saludo,',
      '',
      'Espero que se encuentren muy bien.',
      '',
      `Por medio de la presente, me permito solicitar la habilitación del siguiente personal para su ingreso al proyecto ${selectedSubstation.name}.`,
      '',
      'PERSONAL\tCEDULA\tCARGO',
      `${workerName}\t${workerDocument}\t${workerRole}`,
      '',
      'Quedo atenta a cualquier comentario o requerimiento adicional.',
      '',
      '',
      'Cordialmente,',
    ];
    const mailtoUrl = `mailto:${encodeURIComponent(selectedSubstation.email)}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailtoUrl;
  };

  const buildZipSummary = (entries, missingEntries, forced) => {
    const lines = [
      'Resumen de paquete documental THSE',
      `Trabajador: ${selectedWorker.fullName || selectedWorker.name}`,
      `Subestación / cliente: ${selectedSubstation.name}`,
      `Fecha de generación: ${new Date().toLocaleString('es-CO')}`,
      `Modo forzado: ${forced ? 'Sí' : 'No'}`,
      '',
      'Documentos incluidos:',
      ...(entries.length ? entries.map((entry) => `- ${entry.name}`) : ['- No se encontraron PDFs cargados para incluir']),
      '',
      'Documentos pendientes o no incluidos:',
      ...(missingEntries.length ? missingEntries.map((entry) => `- ${entry.name} (${entry.status})`) : ['- Ninguno']),
    ];

    return lines.join('\n');
  };

  const createZipPackage = async (force = false) => {
    const zip = new JSZip();
    const packageFolder = zip.folder(sanitizeFileSegment(`${selectedWorker.fullName || selectedWorker.name}_${selectedSubstation.name}`));
    const numberingStyle = selectedSubstation.numberingStyle || 'numeric';
    const includedEntries = [];
    const missingEntries = [];

    for (const [index, doc] of requiredDocs.entries()) {
      if (!doc.uploadedFileName || (!doc.fileBlob && !doc.previewUrl)) {
        missingEntries.push(doc);
        continue;
      }

      try {
        const blob = doc.fileBlob || await fetch(doc.previewUrl).then((response) => response.blob());
        const prefix = sanitizeFileSegment(formatNumbering(index, numberingStyle).replace(/\s+/g, ''));
        const fileName = `${prefix} ${sanitizeFileSegment(doc.name)}${getFileExtension(doc.uploadedFileName)}`;
        packageFolder.file(fileName, blob);
        includedEntries.push(doc);
      } catch (error) {
        missingEntries.push({ ...doc, status: 'Error al leer archivo' });
      }
    }

    packageFolder.file('resumen.txt', buildZipSummary(includedEntries, missingEntries, force));

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const downloadUrl = URL.createObjectURL(zipBlob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = zipName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(downloadUrl);
  };

  const handleGenerate = async (type, force = false) => {
    setActionType(type);
    if (type === 'correo') {
      openMailDraft();
      setGenerated(force || !hasBlockingIssues);
      return;
    }

    if (type !== 'ZIP') {
      setGenerated(force || !hasBlockingIssues);
      return;
    }

    if (!force && hasBlockingIssues) {
      setGenerated(false);
      return;
    }

    try {
      setIsGeneratingZip(true);
      await createZipPackage(force);
      setGenerated(true);
    } catch (error) {
      setGenerated(false);
      window.alert('No fue posible generar el ZIP con la documentación cargada.');
    } finally {
      setIsGeneratingZip(false);
    }
  };

  const handleDocumentIssueDateChange = (workerId, folderName, docName, issueDate) => {
    setWorkerList((current) =>
      current.map((worker) => {
        if (worker.id !== workerId) return worker;

        const updatedFolders = worker.folders.map((folder) => {
          if (folder.name !== folderName) return folder;

          return {
            ...folder,
            docs: folder.docs.map((doc) => {
              if (doc.name !== docName) return doc;
              return enrichDoc({
                ...doc,
                issueDate,
              });
            }),
          };
        });

        const rebuiltFolders = buildFoldersFromProfile(worker.personalInfo.role, worker.habilitations, updatedFolders, worker.additionalRequirements || []);
        const updatedWorker = {
          ...worker,
          folders: rebuiltFolders,
        };

        return {
          ...updatedWorker,
          compliance: calculateWorkerCompliance(updatedWorker),
        };
      })
    );
    setGenerated(false);
  };

  const handleDocumentUpload = (workerId, folderName, docName, file) => {
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);

    setWorkerList((current) =>
      current.map((worker) => {
        if (worker.id !== workerId) return worker;

        const updatedFolders = worker.folders.map((folder) => {
          if (folder.name !== folderName) return folder;

          return {
            ...folder,
            docs: folder.docs.map((doc) => {
              if (doc.name !== docName) return doc;
              return enrichDoc({
                ...doc,
                uploadedFileName: file.name,
                previewUrl,
                fileBlob: file,
                issueDate: doc.validityMonths === null ? '' : doc.issueDate,
              });
            }),
          };
        });

        const rebuiltFolders = buildFoldersFromProfile(worker.personalInfo.role, worker.habilitations, updatedFolders, worker.additionalRequirements || []);
        const updatedWorker = { ...worker, folders: rebuiltFolders };
        return { ...updatedWorker, compliance: calculateWorkerCompliance(updatedWorker) };
      })
    );

    setUploadVersion((current) => current + 1);
    setGenerated(false);
  };

  const handleDeleteProfile = () => {
    if (editingWorkerId === null) return;
    const confirmed = window.confirm('¿Quieres eliminar este perfil? Esta acción solo afecta el demo actual.');
    if (!confirmed) return;

    setWorkerList((current) => {
      const nextList = current.filter((worker) => worker.id !== editingWorkerId);
      const nextSelected = nextList[0]?.id || null;
      setSelectedWorkerId(nextSelected);
      return nextList;
    });

    setGenerated(false);
    setIsProfileFormOpen(false);
    setEditingWorkerId(null);
  };

  const openStructureForm = () => {
    setStructureForm(createCustomStructureForm());
    setIsStructureFormOpen(true);
  };

  const openStructureSettings = () => {
    setStructureForm({
      editingName: selectedSubstation.name,
      name: selectedSubstation.name,
      template: selectedSubstation.template || '',
      email: selectedSubstation.email || '',
      numberingStyle: selectedSubstation.numberingStyle || 'numeric',
      selectedExistingDoc: '',
      additionalRequirement: '',
      items: [...(selectedSubstation.items || [])],
    });
    setIsStructureFormOpen(true);
  };

  const handleStructureFieldChange = (key, value) => {
    setStructureForm((current) => ({ ...current, [key]: value }));
  };

  const handleAddExistingDocToStructure = () => {
    if (!structureForm.selectedExistingDoc) return;
    setStructureForm((current) => {
      if (current.items.some((item) => item.label === current.selectedExistingDoc)) return current;
      return {
        ...current,
        selectedExistingDoc: '',
        items: [
          ...current.items,
          {
            id: `doc-${Date.now()}-${current.items.length}`,
            label: current.selectedExistingDoc,
            aliases: [current.selectedExistingDoc],
            source: 'existing',
          },
        ],
      };
    });
  };

  const handleAddAdditionalRequirement = () => {
    const label = structureForm.additionalRequirement.trim();
    if (!label) return;
    setStructureForm((current) => ({
      ...current,
      additionalRequirement: '',
      items: [
        ...current.items,
        {
          id: `extra-${Date.now()}-${current.items.length}`,
          label,
          aliases: [label],
          source: 'additional',
        },
      ],
    }));
  };

  const moveStructureItem = (itemId, direction) => {
    setStructureForm((current) => {
      const index = current.items.findIndex((item) => item.id === itemId);
      if (index < 0) return current;
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= current.items.length) return current;
      const items = [...current.items];
      [items[index], items[targetIndex]] = [items[targetIndex], items[index]];
      return { ...current, items };
    });
  };

  const removeStructureItem = (itemId) => {
    setStructureForm((current) => ({
      ...current,
      items: current.items.filter((item) => item.id !== itemId),
    }));
  };

  const handleSaveStructure = () => {
    if (!structureForm.name.trim() || !structureForm.items.length) return;
    const existingStructure = allSubstations.find((structure) => structure.name === structureForm.editingName);
    const newStructure = {
      name: structureForm.name.trim(),
      template: structureForm.template.trim() || 'Cliente-Apellido-Nombre-Documento',
      email: structureForm.email.trim() || 'pendiente@cliente.com',
      structureKey: existingStructure?.structureKey || 'custom',
      numberingStyle: structureForm.numberingStyle,
      items: structureForm.items,
    };

    setSubstationList((current) => {
      if (!structureForm.editingName) return [...current, newStructure];
      return current.map((structure) => (
        structure.name === structureForm.editingName ? newStructure : structure
      ));
    });
    setSelectedSubstation(newStructure);
    setIsStructureFormOpen(false);
    setGenerated(false);
  };

  const handleDeleteStructure = () => {
    if (!structureForm.editingName) return;
    const confirmed = window.confirm('¿Quieres eliminar esta estructura?');
    if (!confirmed) return;

    setSubstationList((current) => {
      const nextList = current.filter((structure) => structure.name !== structureForm.editingName);
      setSelectedSubstation(nextList[0] || substations[0]);
      return nextList;
    });
    setStructureForm(createCustomStructureForm());
    setIsStructureFormOpen(false);
    setGenerated(false);
  };

  const toggleNewProfileHabilitation = (habilitation) => {
    setSelectedHabilitationsForNewProfile((current) => current.includes(habilitation) ? current.filter((item) => item !== habilitation) : [...current, habilitation]);
  };

  const handleAdditionalRequirementFieldChange = (key, value) => {
    setNewAdditionalRequirement((current) => ({ ...current, [key]: value }));
  };

  const handleAddAdditionalRequirementToProfile = () => {
    const name = newAdditionalRequirement.name.trim();
    if (!name) return;

    setCustomRequirementsForProfile((current) => {
      if (current.some((item) => item.name.toLowerCase() === name.toLowerCase())) return current;
      return [
        ...current,
        {
          name,
          validityType: newAdditionalRequirement.validityType,
          validityMonths: newAdditionalRequirement.validityType === 'none' ? '' : newAdditionalRequirement.validityMonths || '12',
        },
      ];
    });

    setNewAdditionalRequirement(createEmptyAdditionalRequirement());
  };

  const handleRemoveAdditionalRequirementFromProfile = (name) => {
    setCustomRequirementsForProfile((current) => current.filter((item) => item.name !== name));
  };

  const handleProfileFieldChange = (key, value) => {
    setNewProfileData((current) => ({ ...current, [key]: value }));
  };

  const openCreateProfile = () => {
    setFormMode('create');
    setEditingWorkerId(null);
    setNewProfileData(createEmptyProfile());
    setSelectedHabilitationsForNewProfile(['Habilitado para alturas']);
    setCustomRequirementsForProfile([]);
    setNewAdditionalRequirement(createEmptyAdditionalRequirement());
    setIsProfileFormOpen(true);
  };

  const openEditProfile = (worker) => {
    setFormMode('edit');
    setEditingWorkerId(worker.id);
    setNewProfileData({ ...worker.personalInfo, fullName: worker.fullName || worker.name });
    setSelectedHabilitationsForNewProfile(worker.habilitations || []);
    setCustomRequirementsForProfile(worker.additionalRequirements || []);
    setNewAdditionalRequirement(createEmptyAdditionalRequirement());
    setIsProfileFormOpen(true);
  };

  const handleSaveProfile = () => {
    const fullName = newProfileData.fullName.trim();
    const existingFolders = formMode === 'edit' && editingWorkerId !== null
      ? workerList.find((worker) => worker.id === editingWorkerId)?.folders || []
      : [];
    const profileFolders = buildFoldersFromProfile(newProfileData.role, selectedHabilitationsForNewProfile, existingFolders, customRequirementsForProfile);

    if (formMode === 'edit' && editingWorkerId !== null) {
      setWorkerList((current) =>
        current.map((worker) => {
          if (worker.id !== editingWorkerId) return worker;
          const updatedBase = {
            ...worker,
            name: fullName || worker.name,
            fullName,
            personalInfo: { ...newProfileData, fullName },
            role: newProfileData.role,
            habilitations: selectedHabilitationsForNewProfile,
            additionalRequirements: customRequirementsForProfile,
            folders: profileFolders,
          };
          return { ...updatedBase, compliance: calculateWorkerCompliance(updatedBase) };
        })
      );
      setSelectedWorkerId(editingWorkerId);
      setIsDatabaseViewOpen(false);
    } else {
      const maxId = workerList.length ? Math.max(...workerList.map((worker) => worker.id)) : 0;
      const newId = maxId + 1;
      const newWorkerBase = {
        id: newId,
        name: fullName || 'Nuevo trabajador',
        fullName,
        personalInfo: { ...newProfileData, fullName },
        role: newProfileData.role || 'Cargo por definir',
        habilitations: selectedHabilitationsForNewProfile,
        additionalRequirements: customRequirementsForProfile,
        folders: profileFolders,
      };
      const newWorker = { ...newWorkerBase, compliance: calculateWorkerCompliance(newWorkerBase) };
      setWorkerList((current) => [...current, newWorker]);
      setSelectedWorkerId(newId);
      setIsDatabaseViewOpen(false);
    }

    setGenerated(false);
    setIsProfileFormOpen(false);
  };

  return (
    <div className="appShell">
      <style>{styles}</style>
      <div className="container">
        <section className="hero card">
          <div>
            <div className="eyebrow">Demo MVP</div>
            <h1>Plataforma THSE de Cumplimiento y Automatización</h1>
            <p className="muted">
              Prototipo visual para presentar la idea: centralización documental, control de vigencias y automatización de paquetes de ingreso a subestaciones.
            </p>
          </div>
          <div className="metricsGrid">
            <MetricCard label="Trabajadores" value={String(workerList.length)} />
            <MetricCard label="Cumplimiento promedio" value={`${totalCompliance}%`} />
            <MetricCard label="Alertas activas" value={String(activeAlerts)} />
            <ComplianceRingCard value={totalCompliance} />
          </div>
        </section>

        <section className="card">
          <div className="sectionHeader">
            <div>
              <div className="eyebrow">Gestión de personal</div>
              <h2>Listado de trabajadores</h2>
              <p className="muted">Primero visualizas el personal registrado y desde aquí puedes crear o editar perfiles.</p>
            </div>
            <div className="buttonRow">
              <button className="secondaryButton" onClick={() => setIsDatabaseViewOpen((current) => !current)}>
                {isDatabaseViewOpen ? 'Ocultar base de datos' : 'Ver base de datos general'}
              </button>
              <button className="primaryButton" onClick={openCreateProfile}>Crear perfil</button>
            </div>
          </div>

          <div className="workerGrid">
            {workerList.map((worker) => (
              <div key={worker.id} className={`card workerCard ${selectedWorkerId === worker.id ? 'selectedCard' : ''}`}>
                <button className="plainButton" onClick={() => handleWorkerSelect(worker)}>
                  <div className="rowBetween gap16">
                    <div>
                      <h3>{worker.fullName || worker.name}</h3>
                      <div className="muted smallText">{worker.role}</div>
                      <div className="tinyText">{worker.personalInfo.documentType} · {worker.personalInfo.documentNumber}</div>
                    </div>
                    <span className="pill">{worker.compliance}%</span>
                  </div>
                </button>
                <div className="rowBetween gap12 top16">
                  <div className="progressTrack"><div className={complianceBarClass(worker.compliance)} style={{ width: `${worker.compliance}%` }} /></div>
                  <button className="secondaryButton smallButton" onClick={() => openEditProfile(worker)}>Editar</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {isDatabaseViewOpen && (
          <section className="card">
            <div className="sectionHeader">
              <div>
                <div className="eyebrow">Base de datos</div>
                <h2>Base de datos general de trabajadores</h2>
                <p className="muted">Aquí visualizas en una sola tabla todos los perfiles creados en el sistema.</p>
              </div>
              <div className="buttonRow">
                <button className="primaryButton" onClick={handleExportWorkerDatabase}>Exportar a Excel</button>
              </div>
            </div>

            <div className="tableWrap top16">
              <table className="dataTable">
                <thead>
                  <tr>
                    {workerDatabaseColumns.map((column) => (
                      <th key={column}>{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {workerDatabaseRows.map((row, rowIndex) => (
                    <tr key={`database-row-${rowIndex}`}>
                      {row.map((value, valueIndex) => (
                        <td key={`database-cell-${rowIndex}-${valueIndex}`}>{value || 'Sin dato'}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {isProfileFormOpen && (
          <section className="card">
            <div className="sectionHeader">
              <div>
                <div className="eyebrow">{formMode === 'create' ? 'Nuevo perfil' : 'Edición de perfil'}</div>
                <h2>{formMode === 'create' ? 'Crear perfil de trabajador' : 'Editar perfil de trabajador'}</h2>
                <p className="muted">Diligencia la información maestra del trabajador y define las habilitaciones que activan las carpetas requeridas.</p>
              </div>
              <div className="buttonRow">
                {formMode === 'edit' && (
                  <button className="dangerButton" onClick={handleDeleteProfile}>Eliminar perfil</button>
                )}
                <button className="secondaryButton" onClick={() => setIsProfileFormOpen(false)}>Cancelar</button>
                <button className="primaryButton" onClick={handleSaveProfile}>Guardar perfil</button>
              </div>
            </div>

            <div className="splitLayout">
              <div>
                <div className="formGrid">
                  {profileFields.map((field) => (
                    <div key={field.key}>
                      <label className="fieldLabel">{field.label}</label>
                      {field.key === 'gender' ? (
                        <select
                          className="select"
                          value={newProfileData[field.key]}
                          onChange={(event) => handleProfileFieldChange(field.key, event.target.value)}
                        >
                          <option value="">{field.placeholder}</option>
                          {genderOptions.map((option) => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : field.key === 'rh' ? (
                        <select
                          className="select"
                          value={newProfileData[field.key]}
                          onChange={(event) => handleProfileFieldChange(field.key, event.target.value)}
                        >
                          <option value="">{field.placeholder}</option>
                          {rhOptions.map((option) => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : field.key === 'eps' ? (
                        <select
                          className="select"
                          value={newProfileData[field.key]}
                          onChange={(event) => handleProfileFieldChange(field.key, event.target.value)}
                        >
                          <option value="">{field.placeholder}</option>
                          {epsOptions.map((option) => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : field.key === 'afp' ? (
                        <select
                          className="select"
                          value={newProfileData[field.key]}
                          onChange={(event) => handleProfileFieldChange(field.key, event.target.value)}
                        >
                          <option value="">{field.placeholder}</option>
                          {afpOptions.map((option) => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : field.key === 'status' ? (
                        <select
                          className="select"
                          value={newProfileData[field.key]}
                          onChange={(event) => handleProfileFieldChange(field.key, event.target.value)}
                        >
                          {statusOptions.map((option) => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : profileDateFields.has(field.key) ? (
                        <input
                          className="input"
                          type="date"
                          value={newProfileData[field.key]}
                          onChange={(event) => handleProfileFieldChange(field.key, event.target.value)}
                        />
                      ) : (
                        <input
                          className="input"
                          value={newProfileData[field.key]}
                          onChange={(event) => handleProfileFieldChange(field.key, event.target.value)}
                          placeholder={field.placeholder}
                          list={field.key === 'role' ? 'role-options' : undefined}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <datalist id="role-options">
                  {roleOptions.map((role) => (
                    <option key={role} value={role} />
                  ))}
                </datalist>
                <div className="top20">
                  <div className="fieldLabel">Habilitaciones del perfil</div>
                  <div className="chipRow">
                    {Object.keys(habilitationCatalog).map((habilitation) => {
                      const active = selectedHabilitationsForNewProfile.includes(habilitation);
                      return (
                        <button
                          key={habilitation}
                          type="button"
                          onClick={() => toggleNewProfileHabilitation(habilitation)}
                          className={active ? 'chip chipActive' : 'chip'}
                        >
                          {habilitation}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="top20 subCard">
                  <div className="fieldLabel">Requisitos adicionales del trabajador</div>
                  <p className="muted smallText top8">Crea requisitos manuales propios del trabajador y define si tienen vigencia en meses o si no aplica.</p>

                  <div className="formGrid top16">
                    <div>
                      <label className="fieldLabel">Nombre del requisito</label>
                      <input
                        className="input top8"
                        value={newAdditionalRequirement.name}
                        onChange={(event) => handleAdditionalRequirementFieldChange('name', event.target.value)}
                        placeholder="Ej. Carta de autorización interna"
                      />
                    </div>
                    <div>
                      <label className="fieldLabel">Tipo de vigencia</label>
                      <select
                        className="select top8"
                        value={newAdditionalRequirement.validityType}
                        onChange={(event) => handleAdditionalRequirementFieldChange('validityType', event.target.value)}
                      >
                        <option value="months">Tiene vigencia</option>
                        <option value="none">No aplica</option>
                      </select>
                    </div>
                  </div>

                  {newAdditionalRequirement.validityType === 'months' && (
                    <div className="top16 maxField">
                      <label className="fieldLabel">Vigencia en meses</label>
                      <input
                        className="input top8"
                        type="number"
                        min="1"
                        value={newAdditionalRequirement.validityMonths}
                        onChange={(event) => handleAdditionalRequirementFieldChange('validityMonths', event.target.value)}
                        placeholder="Ej. 12"
                      />
                    </div>
                  )}

                  <div className="top16">
                    <button className="secondaryButton" type="button" onClick={handleAddAdditionalRequirementToProfile}>Agregar requisito</button>
                  </div>

                  <div className="stack top16">
                    {customRequirementsForProfile.map((item) => (
                      <div key={item.name} className="structureItemRow">
                        <div className="structureItemMain">
                          <strong>{item.name}</strong>
                          <div className="muted smallText top8">
                            Vigencia: {item.validityType === 'none' ? 'No aplica' : `${item.validityMonths} meses`}
                          </div>
                        </div>
                        <button className="dangerButton smallButton" type="button" onClick={() => handleRemoveAdditionalRequirementFromProfile(item.name)}>Quitar</button>
                      </div>
                    ))}
                    {!customRequirementsForProfile.length && (
                      <div className="emptyHint">Todavía no has agregado requisitos adicionales a este trabajador.</div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <div className="subCard">
                  <div className="rowBetween wrap gap12">
                    <div>
                      <h3>Vista previa del perfil generado</h3>
                      <p className="muted">Las carpetas se construyen automáticamente según las habilitaciones elegidas.</p>
                    </div>
                    <div className="pillBox"><strong>Perfil:</strong> {previewFullName} · {previewRole}</div>
                  </div>
                  <div className="subCard top20">
                    <div className="sectionMiniTitle">Base de datos del perfil</div>
                    <div className="infoGridThree top16">
                      {profileFields.map((field) => (
                        <div key={`summary-${field.key}`} className="infoBox">
                          <div className="labelTiny">{field.label}</div>
                          <div className="valueText">{newProfileData[field.key] || 'Sin dato'}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="folderGrid top20">
                    {previewFolders.map((folder) => (
                      <div key={folder.name} className="subCard">
                        <div className="folderTitle">📁 {folder.name}</div>
                        <div className="stack top12">
                          {folder.docs.map((doc) => (
                            <div key={`${folder.name}-${doc.name}`} className="docRow">{doc.name}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="card">
          <div className="rowBetween wrap gap12">
            <div>
              <div className="muted smallText">Perfil seleccionado</div>
              <h2>{selectedWorker.fullName || selectedWorker.name}</h2>
              <div className="muted">{selectedWorker.role}</div>
              <div className="muted smallText">{selectedWorker.personalInfo.documentType} · {selectedWorker.personalInfo.documentNumber}</div>
            </div>
            <div className="metricBox">
              <div className="muted smallText">Cumplimiento del perfil</div>
              <div className="bigNumber">{selectedWorker.compliance}%</div>
            </div>
          </div>

          <div className="infoGrid top20">
            <InfoCard label="Tipo documento" value={selectedWorker.personalInfo.documentType} />
            <InfoCard label="Número documento" value={selectedWorker.personalInfo.documentNumber} />
            <InfoCard label="Estado" value={selectedWorker.personalInfo.status} />
            <InfoCard label="Cargo" value={selectedWorker.personalInfo.role} />
            <InfoCard label="Fecha de nacimiento" value={selectedWorker.personalInfo.birthDate} />
            <InfoCard label="Dirección" value={selectedWorker.personalInfo.address} />
            <InfoCard label="EPS" value={selectedWorker.personalInfo.eps} />
            <InfoCard label="ARL" value={selectedWorker.personalInfo.arl} />
            <InfoCard label="AFP" value={selectedWorker.personalInfo.afp} />
            <InfoCard label="Celular" value={selectedWorker.personalInfo.cellphone} />
          </div>

          <div className="docsGrid top20">
            {selectedWorker.folders.flatMap((folder) => folder.docs.map((doc) => ({ ...doc, folderName: folder.name }))).map((doc) => (
              <div key={`${selectedWorker.id}-${doc.folderName}-${doc.name}`} className="docCard">
                <div className="docTitle">{doc.name}</div>
                <div className="muted smallText top8">{doc.folderName}</div>
                <div className="muted smallText top8">
                  Archivo: {doc.uploadedFileName ? doc.uploadedFileName : 'Pendiente por cargar'}
                </div>
                <div className="muted smallText top8">Fecha de vencimiento: {doc.expiry}</div>
                {doc.status !== 'No aplica' && (
                  <span className={`${getBadgeClass(doc.status)} top12 inlineBlock`}>{doc.status}</span>
                )}
                <div className="top16">
                  <label className="fieldLabel">Cargar PDF</label>
                  <input
                    key={`${uploadVersion}-${selectedWorker.id}-${doc.folderName}-${doc.name}`}
                    className="input top8 fileInput"
                    type="file"
                    accept="application/pdf"
                    onChange={(event) => handleDocumentUpload(selectedWorker.id, doc.folderName, doc.name, event.target.files?.[0])}
                  />
                </div>
                {doc.previewUrl && (
                  <div className="top12">
                    <a
                      className="previewLink"
                      href={doc.previewUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visualizar PDF
                    </a>
                  </div>
                )}
                {doc.validityMonths === null ? (
                  <div className="top16">
                    <label className="fieldLabel">Fecha de expedición</label>
                    <div className="input top8 readonlyField">No aplica</div>
                  </div>
                ) : doc.uploadedFileName ? (
                  <div className="top16">
                    <label className="fieldLabel">Fecha de expedición</label>
                    <input
                      className="input top8"
                      type="date"
                      value={doc.issueDate || ''}
                      onChange={(event) => handleDocumentIssueDateChange(selectedWorker.id, doc.folderName, doc.name, event.target.value)}
                    />
                  </div>
                ) : (
                  <div className="top16">
                    <label className="fieldLabel">Fecha de expedición</label>
                    <div className="input top8 readonlyField mutedField">Carga primero el PDF</div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="subCard top24">
            <div className="sectionHeader alignCenter">
              <div>
                <h3>Automatización de ingresos a subestaciones</h3>
                <p className="muted">Selecciona una estructura o crea una nueva con el botón + usando documentos ya definidos en los perfiles.</p>
              </div>
              <div className="structureSelector">
                <select className="select" value={selectedSubstation.name} onChange={handleSubstationChange}>
                  {allSubstations.map((station) => (
                    <option key={station.name} value={station.name}>{station.name}</option>
                  ))}
                </select>
                <button className="iconButton" onClick={openStructureForm} aria-label="Crear nueva estructura">+</button>
                <button
                  className="iconButton settingsButton"
                  onClick={openStructureSettings}
                  aria-label="Configurar estructura seleccionada"
                  title="Configurar estructura"
                >
                  ⚙
                </button>
              </div>
            </div>

            {isStructureFormOpen && (
              <div className="subCard softBg top20">
                <div className="sectionHeader">
                  <div>
                    <h3>{structureForm.editingName ? 'Configurar estructura' : 'Nueva estructura'}</h3>
                    <p className="muted">Crea o ajusta una estructura de cliente o subestación, agrega documentos existentes, suma requisitos adicionales y ordénalos manualmente.</p>
                  </div>
                  <div className="buttonRow">
                    {structureForm.editingName && (
                      <button className="dangerButton" onClick={handleDeleteStructure}>Eliminar estructura</button>
                    )}
                    <button className="secondaryButton" onClick={() => setIsStructureFormOpen(false)}>Cancelar</button>
                    <button className="primaryButton" onClick={handleSaveStructure}>Guardar estructura</button>
                  </div>
                </div>

                <div className="formGrid top20">
                  <div>
                    <label className="fieldLabel">Nombre de la estructura</label>
                    <input className="input top8" value={structureForm.name} onChange={(event) => handleStructureFieldChange('name', event.target.value)} placeholder="Ej. Cliente Norte" />
                  </div>
                  <div>
                    <label className="fieldLabel">Correo destino</label>
                    <input className="input top8" value={structureForm.email} onChange={(event) => handleStructureFieldChange('email', event.target.value)} placeholder="correo@cliente.com" />
                  </div>
                  <div>
                    <label className="fieldLabel">Plantilla de nombrado</label>
                    <input className="input top8" value={structureForm.template} onChange={(event) => handleStructureFieldChange('template', event.target.value)} placeholder="Cliente-Apellido-Nombre-Documento" />
                  </div>
                  <div>
                    <label className="fieldLabel">Numeración</label>
                    <select className="select top8" value={structureForm.numberingStyle} onChange={(event) => handleStructureFieldChange('numberingStyle', event.target.value)}>
                      <option value="numeric">1. 2. 3.</option>
                      <option value="zero-padded">01. 02. 03.</option>
                      <option value="letters">A. B. C.</option>
                    </select>
                  </div>
                </div>

                <div className="twoCol top20">
                  <div className="subCard">
                    <div className="fieldLabel">Agregar documento existente</div>
                    <select className="select top12" value={structureForm.selectedExistingDoc} onChange={(event) => handleStructureFieldChange('selectedExistingDoc', event.target.value)}>
                      <option value="">Selecciona un documento</option>
                      {availableAutomationDocs.map((docName) => (
                        <option key={docName} value={docName}>{docName}</option>
                      ))}
                    </select>
                    <button className="secondaryButton top16" onClick={handleAddExistingDocToStructure}>Agregar documento</button>
                  </div>

                  <div className="subCard">
                    <div className="fieldLabel">Agregar requisito adicional</div>
                    <input className="input top12" value={structureForm.additionalRequirement} onChange={(event) => handleStructureFieldChange('additionalRequirement', event.target.value)} placeholder="Ej. Carta de autorización interna" />
                    <button className="secondaryButton top16" onClick={handleAddAdditionalRequirement}>Agregar requisito</button>
                  </div>
                </div>

                <div className="top20">
                  <div className="fieldLabel">Orden de documentos</div>
                  <div className="stack top12">
                    {structureForm.items.map((item, index) => (
                      <div key={item.id} className="structureItemRow">
                        <div className="rowBetween gap12 structureItemMain">
                          <span><strong>{formatNumbering(index, structureForm.numberingStyle)}</strong> {item.label}</span>
                          <span className="miniTag">{item.source === 'existing' ? 'Perfil' : 'Adicional'}</span>
                        </div>
                        <div className="buttonRow">
                          <button className="ghostButton" onClick={() => moveStructureItem(item.id, 'up')}>Subir</button>
                          <button className="ghostButton" onClick={() => moveStructureItem(item.id, 'down')}>Bajar</button>
                          <button className="dangerButton smallButton" onClick={() => removeStructureItem(item.id)}>Quitar</button>
                        </div>
                      </div>
                    ))}
                    {!structureForm.items.length && (
                      <div className="emptyHint">Todavía no has agregado documentos a esta estructura.</div>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="twoCol top20">
              <div className="subCard softBg">
                <div className="fieldLabel">Regla de nombrado</div>
                <div className="muted top8">{selectedSubstation.template}</div>
                <div className="fieldLabel top16">Correo destino</div>
                <div className="muted top8">{selectedSubstation.email}</div>
              </div>
              <div className="subCard softBg">
                <div className="fieldLabel">Documentos requeridos</div>
                <div className="stack top12">
                  {requiredDocs.map((doc, index) => (
                    <div key={`${selectedSubstation.name}-${doc.name}`} className="rowBetween docRow">
                      <span>{formatNumbering(index, selectedSubstation.numberingStyle || 'numeric')} {doc.name}</span>
                      <span className={getBadgeClass(doc.status)}>{doc.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="threeCol top20">
              <div className="subCard softBg">
                <div className="muted smallText">Cumplimiento para {selectedSubstation.name}</div>
                <div className="bigNumber">{complianceForSubstation}%</div>
              </div>
              <div className="subCard softBg spanTwo">
                <div className="muted smallText">Resultado de validación</div>
                <div className={hasBlockingIssues ? 'statusTitle statusDanger top8' : 'statusTitle statusSuccess top8'}>
                  {hasBlockingIssues ? 'El trabajador no cumple todavía con todos los requisitos.' : 'El trabajador cumple y el paquete puede generarse.'}
                </div>
              </div>
            </div>

            <div className="buttonRow top20">
              <button className="primaryButton" onClick={() => handleGenerate('ZIP')} disabled={isGeneratingZip}>
                {isGeneratingZip ? 'Generando ZIP...' : 'Generar ZIP'}
              </button>
              <button className="secondaryButton" onClick={() => handleGenerate('correo')}>Simular envío de correo</button>
            </div>

            {generated && (
              <div className="alertSuccess top20">
                <div className="alertTitle">Proceso ejecutado correctamente</div>
                <div className="top8">
                  {actionType === 'ZIP'
                    ? `Se generó el paquete ${zipName} con documentos renombrados según la plantilla de la subestación.`
                    : `Se preparó un correo automático para ${selectedSubstation.email} con el paquete ${zipName} listo para envío.`}
                </div>
              </div>
            )}

            {!generated && hasBlockingIssues && (
              <div className="alertDanger top20">
                <div className="alertTitle">No se puede generar el paquete</div>
                <div className="top8">Existen documentos faltantes o vencidos para esta subestación. El sistema bloquea la generación hasta completar el cumplimiento.</div>
                <div className="top16">
                  <button className="warningButton" onClick={() => handleGenerate('ZIP', true)} disabled={isGeneratingZip}>
                    {isGeneratingZip ? 'Generando ZIP...' : 'Generar aun así'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="card">
          <div className="sectionHeader alignCenter">
            <div>
              <h2>Validaciones del demo</h2>
              <p className="muted">Pequeños checks para asegurar que la lógica base del prototipo responde como se espera.</p>
            </div>
            <span className={allChecksPassed ? 'badge badgeGreen' : 'badge badgeRed'}>{allChecksPassed ? 'Checks OK' : 'Revisar checks'}</span>
          </div>
          <div className="fiveCol top16">
            {demoAssertions.map((item) => (
              <div key={item.name} className="infoBox">
                <div className="valueText">{item.name}</div>
                <div className={item.passed ? 'statusSuccess top8' : 'statusDanger top8'}>{item.passed ? 'Passed' : 'Failed'}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function MetricCard({ label, value }) {
  return (
    <div className="metricCard">
      <div className="labelTiny">{label}</div>
      <div className="metricValue">{value}</div>
    </div>
  );
}

function ComplianceRingCard({ value }) {
  const safeValue = Math.max(0, Math.min(100, value));
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (safeValue / 100) * circumference;

  return (
    <div className="metricCard ringCard">
      <div>
        <div className="labelTiny">Cumplimiento total</div>
        <div className="valueText top8">Estado consolidado de la documentación</div>
      </div>
      <div className="ringWrapper">
        <svg className="progressRing" viewBox="0 0 120 120" aria-label={`Cumplimiento total ${safeValue}%`}>
          <circle className="ringTrack" cx="60" cy="60" r={radius} />
          <circle
            className="ringProgress"
            cx="60"
            cy="60"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className="ringCenter">
          <strong>{safeValue}%</strong>
          <span>al día</span>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ label, value }) {
  return (
    <div className="infoBox">
      <div className="labelTiny">{label}</div>
      <div className="valueText">{value || 'Sin dato'}</div>
    </div>
  );
}

const styles = `
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; color: #1e293b; }
  button, input, select { font: inherit; }
  .appShell { min-height: 100vh; background: #f8fafc; color: #1e293b; }
  .container { max-width: 1360px; margin: 0 auto; padding: 24px; display: grid; gap: 24px; }
  .card { background: #ffffff; border-radius: 24px; padding: 24px; box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06); min-width: 0; }
  .hero { display: grid; gap: 16px; }
  .eyebrow { font-size: 12px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: #0284c7; }
  h1, h2, h3 { margin: 0; }
  h1 { font-size: 32px; line-height: 1.15; }
  h2 { font-size: 28px; line-height: 1.2; }
  h3 { font-size: 20px; line-height: 1.3; }
  .muted { color: #64748b; }
  .smallText { font-size: 14px; }
  .tinyText { font-size: 12px; color: #94a3b8; margin-top: 4px; }
  .rowBetween { display: flex; justify-content: space-between; align-items: center; }
  .wrap { flex-wrap: wrap; }
  .gap12 { gap: 12px; }
  .gap16 { gap: 16px; }
  .top8 { margin-top: 8px; }
  .top12 { margin-top: 12px; }
  .top16 { margin-top: 16px; }
  .top20 { margin-top: 20px; }
  .top24 { margin-top: 24px; }
  .inlineBlock { display: inline-block; }
  .sectionHeader { display: flex; justify-content: space-between; gap: 16px; align-items: flex-start; }
  .alignCenter { align-items: center; }
  .buttonRow { display: flex; gap: 12px; flex-wrap: wrap; }
  .structureSelector { display: flex; gap: 12px; align-items: center; width: 100%; max-width: 520px; }
  .plainButton { border: none; background: transparent; padding: 0; width: 100%; cursor: pointer; }
  .primaryButton, .secondaryButton, .chip, .select, .input { transition: all 0.2s ease; }
  .primaryButton { background: #0284c7; color: white; border: none; padding: 12px 18px; border-radius: 16px; font-weight: 700; cursor: pointer; box-shadow: 0 8px 24px rgba(2, 132, 199, 0.25); }
  .primaryButton:hover { transform: translateY(-1px); background: #0369a1; }
  .secondaryButton { background: white; color: #334155; border: 1px solid #cbd5e1; padding: 12px 18px; border-radius: 16px; font-weight: 700; cursor: pointer; }
  .secondaryButton:hover { background: #f8fafc; }
  .ghostButton { background: #f8fafc; color: #334155; border: 1px solid #dbeafe; padding: 10px 14px; border-radius: 14px; font-weight: 700; cursor: pointer; }
  .ghostButton:hover { background: #eff6ff; }
  .iconButton { width: 48px; height: 48px; border: none; border-radius: 16px; background: #0284c7; color: white; font-size: 28px; line-height: 1; cursor: pointer; box-shadow: 0 8px 24px rgba(2, 132, 199, 0.25); }
  .iconButton:hover { background: #0369a1; }
  .iconButton:disabled { background: #cbd5e1; color: #64748b; cursor: not-allowed; box-shadow: none; }
  .settingsButton { font-size: 22px; }
  .warningButton { background: #f59e0b; color: white; border: none; padding: 12px 18px; border-radius: 16px; font-weight: 700; cursor: pointer; box-shadow: 0 8px 24px rgba(245, 158, 11, 0.22); }
  .warningButton:hover { background: #d97706; }
  .dangerButton { background: #fee2e2; color: #b91c1c; border: 1px solid #fecaca; padding: 12px 18px; border-radius: 16px; font-weight: 700; cursor: pointer; }
  .dangerButton:hover { background: #fecaca; }
  .smallButton { padding: 10px 14px; font-size: 12px; }
  .metricsGrid, .workerGrid, .docsGrid, .folderGrid, .infoGrid, .infoGridThree, .fiveCol, .formGrid, .twoCol, .threeCol { display: grid; gap: 16px; }
  .metricsGrid { grid-template-columns: repeat(auto-fit, minmax(176px, 1fr)); align-items: stretch; }
  .workerGrid { grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
  .docsGrid { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
  .folderGrid { grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
  .infoGrid { grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); }
  .infoGridThree { grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
  .fiveCol { grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
  .formGrid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .twoCol { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .threeCol { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .spanTwo { grid-column: span 2; }
  .splitLayout { display: grid; grid-template-columns: 1fr 1.2fr; gap: 24px; }
  .metricCard, .infoBox, .subCard, .workerCard, .docCard, .metricBox, .pillBox { border-radius: 18px; }
  .metricCard, .infoBox, .softBg, .metricBox, .pillBox { background: #f8fafc; }
  .metricCard { padding: 12px; }
  .ringCard { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 126px; }
  .metricValue { margin-top: 6px; font-size: 24px; font-weight: 800; }
  .labelTiny { font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #94a3b8; }
  .valueText { margin-top: 6px; font-size: 15px; font-weight: 600; color: #334155; }
  .fieldLabel { font-size: 14px; font-weight: 700; color: #334155; }
  .input, .select { width: 100%; border: 1px solid #cbd5e1; border-radius: 16px; padding: 12px 14px; background: white; }
  .input:focus, .select:focus { outline: none; border-color: #38bdf8; box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.15); }
  .readonlyField { color: #0284c7; background: #eff6ff; display: flex; align-items: center; min-height: 48px; font-weight: 700; }
  .mutedField { color: #64748b; background: #f8fafc; font-weight: 600; }
  .fileInput { padding: 10px 12px; }
  .previewLink { display: inline-flex; align-items: center; color: #0369a1; font-weight: 700; text-decoration: none; }
  .previewLink:hover { text-decoration: underline; }
  .chipRow { display: flex; gap: 12px; flex-wrap: wrap; }
  .chip { border: none; background: #e2e8f0; color: #334155; padding: 10px 16px; border-radius: 999px; cursor: pointer; font-weight: 700; }
  .chipActive { background: #0284c7; color: white; }
  .workerCard { border: 1px solid #e2e8f0; }
  .selectedCard { border-color: #38bdf8; background: #f0f9ff; }
  .pill { background: #f1f5f9; border-radius: 999px; padding: 8px 12px; font-size: 14px; font-weight: 700; }
  .progressTrack { height: 10px; border-radius: 999px; background: #e2e8f0; overflow: hidden; flex: 1; }
  .progressFill { height: 100%; border-radius: 999px; }
  .progressGreen { background: #22c55e; }
  .progressAmber { background: #f59e0b; }
  .progressRed { background: #ef4444; }
  .subCard { border: 1px solid #e2e8f0; padding: 20px; background: white; }
  .softBg { background: #f8fafc; }
  .sectionMiniTitle { font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; font-weight: 700; color: #475569; }
  .folderTitle, .docTitle, .alertTitle, .statusTitle { font-weight: 700; }
  .stack { display: grid; gap: 10px; }
  .structureItemRow { display: flex; justify-content: space-between; gap: 12px; align-items: center; border: 1px solid #dbeafe; background: white; border-radius: 14px; padding: 12px 14px; }
  .structureItemMain { flex: 1; min-width: 0; }
  .miniTag { background: #eff6ff; color: #1d4ed8; border-radius: 999px; padding: 4px 10px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; }
  .emptyHint { border: 1px dashed #cbd5e1; background: #f8fafc; color: #64748b; border-radius: 14px; padding: 14px; text-align: center; }
  .maxField { max-width: 220px; }
  .tableWrap { width: 100%; max-width: 100%; overflow-x: auto; overflow-y: hidden; border: 1px solid #dbe4f0; border-radius: 18px; background: white; }
  .dataTable { width: max-content; min-width: 1600px; border-collapse: collapse; }
  .dataTable th, .dataTable td { padding: 12px 14px; border-bottom: 1px solid #e2e8f0; text-align: left; font-size: 14px; }
  .dataTable th { background: #eaf2ff; color: #1e3a8a; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; position: sticky; top: 0; }
  .dataTable tbody tr:nth-child(even) { background: #f8fafc; }
  .dataTable tbody tr:hover { background: #eff6ff; }
  .mailTableWrap { overflow-x: auto; border: 1px solid #b8c4d9; border-radius: 10px; background: white; }
  .mailPreviewTable { width: 100%; min-width: 540px; border-collapse: collapse; }
  .mailPreviewTable th, .mailPreviewTable td { border: 1px solid #b8c4d9; padding: 8px 10px; text-align: left; font-size: 14px; }
  .mailPreviewTable th { background: #0b2e6b; color: white; font-weight: 700; }
  .docRow { background: white; border-radius: 12px; padding: 10px 12px; color: #334155; border: 1px solid #e2e8f0; }
  .docCard { border: 1px solid #e2e8f0; padding: 18px; background: white; }
  .badge { display: inline-flex; align-items: center; border-radius: 999px; padding: 6px 12px; font-size: 12px; font-weight: 800; }
  .badgeBlue { background: #dbeafe; color: #1d4ed8; }
  .badgeGreen { background: #dcfce7; color: #166534; }
  .badgeAmber { background: #fef3c7; color: #92400e; }
  .badgeRed { background: #fee2e2; color: #991b1b; }
  .metricBox, .pillBox { padding: 16px; }
  .bigNumber { margin-top: 6px; font-size: 32px; font-weight: 800; }
  .ringWrapper { position: relative; width: 96px; height: 96px; flex-shrink: 0; }
  .progressRing { width: 96px; height: 96px; transform: rotate(-90deg); }
  .ringTrack { fill: none; stroke: #dbeafe; stroke-width: 10; }
  .ringProgress { fill: none; stroke: #0284c7; stroke-width: 10; stroke-linecap: round; transition: stroke-dashoffset 0.3s ease; }
  .ringCenter { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }
  .ringCenter strong { font-size: 23px; color: #0f172a; }
  .ringCenter span { font-size: 13px; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em; }
  .statusSuccess { color: #15803d; font-weight: 700; }
  .statusDanger { color: #dc2626; font-weight: 700; }
  .alertSuccess, .alertDanger { border-radius: 18px; padding: 18px; }
  .alertSuccess { background: #dcfce7; color: #166534; }
  .alertDanger { background: #fee2e2; color: #991b1b; }
  @media (max-width: 1100px) {
    .splitLayout { grid-template-columns: 1fr; }
    .threeCol { grid-template-columns: 1fr; }
    .spanTwo { grid-column: span 1; }
  }
  @media (max-width: 760px) {
    .container { padding: 16px; }
    .card { padding: 18px; border-radius: 20px; }
    .formGrid, .twoCol, .metricsGrid { grid-template-columns: 1fr; }
    .sectionHeader { flex-direction: column; align-items: stretch; }
    .structureSelector, .structureItemRow { flex-direction: column; align-items: stretch; max-width: none; }
    .ringCard { flex-direction: column; align-items: flex-start; }
    h1 { font-size: 26px; }
    h2 { font-size: 24px; }
  }
`;
