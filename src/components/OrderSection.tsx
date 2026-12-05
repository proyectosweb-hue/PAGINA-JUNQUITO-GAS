import React, { useState, useRef, useEffect, Fragment, Component } from 'react';
import {
  Send,
  CheckCircle,
  Download,
  ArrowRight,
  ArrowLeft,
  Building2,
  CreditCard,
  FileText,
  AlertCircle } from
'lucide-react';
import { useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { SectorSearch } from './SectorSearch';
import { formatPhone, PHONE_PATTERN, PHONE_TITLE } from '../phone';
import { Droplets, MapPin, User, Info, Phone } from 'lucide-react';
import { YELLOW, BlurBg } from './brand';
import { waLink, WhatsAppIcon } from './WhatsAppButton';
// jsPDF se carga solo cuando el cliente descarga su PDF (la página carga más rápido)
const loadJsPDF = () => import('jspdf').then((m) => m.jsPDF);
// --- Constants & Types ---
const tankSizes = [
{
  size: '60',
  unit: 'Galones',
  icon: 'S'
},
{
  size: '120',
  unit: 'Galones',
  icon: 'M'
},
{
  size: '250',
  unit: 'Galones',
  icon: 'L'
},
{
  size: '500',
  unit: 'Galones',
  icon: 'XL'
},
{
  size: '1000',
  unit: 'Galones',
  icon: 'XXL'
}];

// Provincias y municipios de República Dominicana
const provinciasMunicipios: Record<string, string[]> = {
  Azua: [
  'Azua de Compostela',
  'Estebanía',
  'Guayabal',
  'Las Charcas',
  'Las Yayas de Viajama',
  'Padre Las Casas',
  'Peralta',
  'Pueblo Viejo',
  'Sabana Yegua',
  'Tábara Arriba'],

  Baoruco: ['Neiba', 'Galván', 'Los Ríos', 'Tamayo', 'Villa Jaragua'],
  Barahona: [
  'Barahona',
  'Cabral',
  'El Peñón',
  'Enriquillo',
  'Fundación',
  'Jaquimeyes',
  'La Ciénaga',
  'Las Salinas',
  'Paraíso',
  'Polo',
  'Vicente Noble'],

  Dajabón: ['Dajabón', 'El Pino', 'Loma de Cabrera', 'Partido', 'Restauración'],
  'Distrito Nacional': ['Santo Domingo de Guzmán'],
  Duarte: [
  'San Francisco de Macorís',
  'Arenoso',
  'Castillo',
  'Eugenio María de Hostos',
  'Las Guáranas',
  'Pimentel',
  'Villa Riva'],

  'El Seibo': ['El Seibo', 'Miches'],
  'Elías Piña': [
  'Comendador',
  'Bánica',
  'El Llano',
  'Hondo Valle',
  'Juan Santiago',
  'Pedro Santana'],

  Espaillat: [
  'Moca',
  'Cayetano Germosén',
  'Gaspar Hernández',
  'Jamao al Norte'],

  'Hato Mayor': ['Hato Mayor del Rey', 'El Valle', 'Sabana de la Mar'],
  'Hermanas Mirabal': ['Salcedo', 'Tenares', 'Villa Tapia'],
  Independencia: [
  'Jimaní',
  'Cristóbal',
  'Duvergé',
  'La Descubierta',
  'Mella',
  'Postrer Río'],

  'La Altagracia': ['Higüey', 'San Rafael del Yuma'],
  'La Romana': ['La Romana', 'Guaymate', 'Villa Hermosa'],
  'La Vega': ['La Vega', 'Constanza', 'Jarabacoa', 'Jima Abajo'],
  'María Trinidad Sánchez': ['Nagua', 'Cabrera', 'El Factor', 'Río San Juan'],
  'Monseñor Nouel': ['Bonao', 'Maimón', 'Piedra Blanca'],
  'Monte Cristi': [
  'Monte Cristi',
  'Castañuelas',
  'Guayubín',
  'Las Matas de Santa Cruz',
  'Pepillo Salcedo',
  'Villa Vásquez'],

  'Monte Plata': [
  'Monte Plata',
  'Bayaguana',
  'Peralvillo',
  'Sabana Grande de Boyá',
  'Yamasá'],

  Pedernales: ['Pedernales', 'Oviedo'],
  Peravia: ['Baní', 'Nizao'],
  'Puerto Plata': [
  'Puerto Plata',
  'Altamira',
  'Guananico',
  'Imbert',
  'Los Hidalgos',
  'Luperón',
  'Sosúa',
  'Villa Isabela',
  'Villa Montellano'],

  Samaná: ['Samaná', 'Las Terrenas', 'Sánchez'],
  'San Cristóbal': [
  'San Cristóbal',
  'Bajos de Haina',
  'Cambita Garabitos',
  'Los Cacaos',
  'Sabana Grande de Palenque',
  'San Gregorio de Nigua',
  'Villa Altagracia',
  'Yaguate'],

  'San José de Ocoa': ['San José de Ocoa', 'Rancho Arriba', 'Sabana Larga'],
  'San Juan': [
  'San Juan de la Maguana',
  'Bohechío',
  'El Cercado',
  'Juan de Herrera',
  'Las Matas de Farfán',
  'Vallejuelo'],

  'San Pedro de Macorís': [
  'San Pedro de Macorís',
  'Consuelo',
  'Guayacanes',
  'Quisqueya',
  'Ramón Santana',
  'San José de Los Llanos'],

  'Sánchez Ramírez': ['Cotuí', 'Cevicos', 'Fantino', 'La Mata'],
  Santiago: [
  'Santiago de los Caballeros',
  'Bisonó',
  'Jánico',
  'Licey al Medio',
  'Puñal',
  'Sabana Iglesia',
  'San José de las Matas',
  'Tamboril',
  'Villa González'],

  'Santiago Rodríguez': [
  'San Ignacio de Sabaneta',
  'Monción',
  'Villa Los Almácigos'],

  'Santo Domingo': [
  'Santo Domingo Este',
  'Santo Domingo Norte',
  'Santo Domingo Oeste',
  'Boca Chica',
  'Los Alcarrizos',
  'Pedro Brand',
  'San Antonio de Guerra'],

  Valverde: ['Mao', 'Esperanza', 'Laguna Salada']
};
const provinces = Object.keys(provinciasMunicipios);
interface TankFormData {
  tankSize: string;
  nombre: string;
  apellido: string;
  telefono: string;
  provincia: string;
  municipio: string;
  direccion: string;
  email: string;
  sector: string;
  calle: string;
  referencia: string;
  gps: string;
}
// Arma la dirección completa a partir de los campos separados
const withDir = (d: TankFormData): TankFormData => ({
  ...d,
  direccion: [d.calle, d.sector && `Sector ${d.sector}`, d.referencia && `Referencia: ${d.referencia}`].
  filter(Boolean).
  join(', ')
});
interface CreditFormData {
  nombreEmpresa: string;
  rnc: string;
  direccionEmpresa: string;
  correoEmpresa: string;
  telefonoEmpresa: string;
  nombrePropietario: string;
  actividadEmpresa: string;
  cedulaPropietario: string;
  tanqueGLP: boolean;
  telefonoPropietario: string;
  condicionesInstalacion: {
    manguera: boolean;
    manometro: boolean;
    otros: boolean;
  };
  direccionPropietario: string;
  condicionesPago: 'contado' | 'transferencia' | 'credito';
  plazoCredito: '15' | '30' | '45' | '';
  consumoGLP: 'semanal' | 'quincenal' | 'mensual' | 'otro';
  consumoOtro: string;
  sectorEmpresa: {
    [key: string]: boolean;
  };
  sectorOtro: string;
  refBancaria1: string;
  numCuenta1: string;
  refBancaria2: string;
  numCuenta2: string;
  refComercial1: string;
  infoContacto1: string;
  refComercial2: string;
  infoContacto2: string;
  refComercial3: string;
  infoContacto3: string;
  autorizacion: boolean;
  nombreRepresentante: string;
}
const initialCreditData: CreditFormData = {
  nombreEmpresa: '',
  rnc: '',
  direccionEmpresa: '',
  correoEmpresa: '',
  telefonoEmpresa: '',
  nombrePropietario: '',
  actividadEmpresa: '',
  cedulaPropietario: '',
  tanqueGLP: false,
  telefonoPropietario: '',
  condicionesInstalacion: {
    manguera: false,
    manometro: false,
    otros: false
  },
  direccionPropietario: '',
  condicionesPago: 'contado',
  plazoCredito: '',
  consumoGLP: 'mensual',
  consumoOtro: '',
  sectorEmpresa: {
    minorista: false,
    mayorista: false,
    contratista: false,
    distribucion: false,
    mercadeo: false,
    servicios: false,
    proveedor: false,
    tecnologia: false,
    fabricante: false,
    consultor: false,
    transporte: false,
    otros: false
  },
  sectorOtro: '',
  refBancaria1: '',
  numCuenta1: '',
  refBancaria2: '',
  numCuenta2: '',
  refComercial1: '',
  infoContacto1: '',
  refComercial2: '',
  infoContacto2: '',
  refComercial3: '',
  infoContacto3: '',
  autorizacion: false,
  nombreRepresentante: ''
};
// Shared input style
const inputStyle = {};
const inputClass = 'field';
const labelCls = 'field-label';
const tankHints: Record<string, string> = {
  '60': 'Casa pequeña',
  '120': 'Hogar',
  '250': 'Negocio pequeño',
  '500': 'Negocio',
  '1000': 'Industria y operación'
};

function FormBlock({ n, title, hint, children }: {n: number;title: string;hint?: string;children: React.ReactNode;}) {
  return (
    <fieldset className="space-y-4 sm:space-y-5">
      <legend className="flex items-baseline gap-3 mb-5">
        <span className="text-sm font-semibold tabular-nums" style={{ color: 'var(--text-muted)' }}>0{n}</span>
        <span>
          <span className="block t-h3" style={{ color: 'var(--text-primary)' }}>{title}</span>
          {hint && <span className="block t-small mt-1">{hint}</span>}
        </span>
      </legend>
      {children}
    </fieldset>);

}

function Chevron() {
  return (
    <svg className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
    </svg>);

}
// --- Protección básica contra spam ---
// 1) campo trampa invisible (los bots lo llenan), 2) tiempo mínimo en la página, 3) máximo de envíos por equipo.
const HONEYPOT = 'sitio_web';
const MIN_MS = 4000;
const MAX_SENDS = 3;
const WINDOW_MS = 30 * 60 * 1000;
type SpamResult = 'ok' | 'bot' | 'limit';
function spamCheck(form: HTMLFormElement, startedAt: number): SpamResult {
  const trap = form.elements.namedItem(HONEYPOT) as HTMLInputElement | null;
  if (trap && trap.value.trim() !== '') return 'bot';
  if (Date.now() - startedAt < MIN_MS) return 'bot';
  try {
    const now = Date.now();
    const sends: number[] = JSON.parse(localStorage.getItem('jg-envios') || '[]').filter((t: number) => now - t < WINDOW_MS);
    if (sends.length >= MAX_SENDS) return 'limit';
  } catch {}
  return 'ok';
}
function recordSend() {
  try {
    const now = Date.now();
    const sends: number[] = JSON.parse(localStorage.getItem('jg-envios') || '[]').filter((t: number) => now - t < WINDOW_MS);
    localStorage.setItem('jg-envios', JSON.stringify([...sends, now]));
  } catch {}
}
const LIMIT_MSG = 'Ya recibimos varias solicitudes desde este equipo. Si necesitas algo más, escríbenos por WhatsApp al 809-247-2104.';
function Honeypot() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
      <label htmlFor={HONEYPOT}>No llenar este campo</label>
      <input type="text" id={HONEYPOT} name={HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>);
}

// --- Borrador: lo que el cliente escribe se guarda en su navegador hasta que envía ---
const DRAFT_KEY = 'jg-solicitud-borrador';
const DRAFT_DAYS = 7;
const EMPTY_TANK = {
  tankSize: '', nombre: '', apellido: '', telefono: '', provincia: '', municipio: '',
  direccion: '', email: '', sector: '', calle: '', referencia: '', gps: ''
};
function clearDraft() {
  try { localStorage.removeItem(DRAFT_KEY); } catch {}
}

// --- Main Component ---
export function OrderSection() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const startedAt = useRef(Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [waFallback, setWaFallback] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [tankFormData, setTankFormData] = useState<TankFormData>({
    tankSize: '',
    nombre: '',
    apellido: '',
    telefono: '',
    provincia: '',
    municipio: '',
    direccion: '',
    email: '',
    sector: '',
    calle: '',
    referencia: '',
    gps: ''
  });
  const [creditFormData, setCreditFormData] =
  useState<CreditFormData>(initialCreditData);
  const [creditFormSubmitted, setCreditFormSubmitted] = useState(false);
  const [draftReady, setDraftReady] = useState(false);
  const [draftRestored, setDraftRestored] = useState(false);

  // Al abrir: si hay un borrador reciente, lo devolvemos al formulario
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (d && Date.now() - d.savedAt < DRAFT_DAYS * 864e5 && d.tank) {
          setTankFormData({ ...EMPTY_TANK, ...d.tank });
          if (d.size) setSelectedSize(d.size);
          setDraftRestored(true);
        } else {
          clearDraft();
        }
      }
    } catch {}
    setDraftReady(true);
  }, []);

  // Mientras escribe (paso 1), guardamos el borrador
  useEffect(() => {
    if (!draftReady || step !== 1) return;
    const hasData = selectedSize || Object.entries(tankFormData).some(([k, v]) => k !== 'direccion' && v);
    try {
      if (hasData) localStorage.setItem(DRAFT_KEY, JSON.stringify({ savedAt: Date.now(), size: selectedSize, tank: tankFormData }));
      else clearDraft();
    } catch {}
  }, [draftReady, step, selectedSize, tankFormData]);

  const resetDraft = () => {
    clearDraft();
    setTankFormData({ ...EMPTY_TANK });
    setSelectedSize('');
    setDraftRestored(false);
  };
  const hiddenFormRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  // Available municipios based on selected provincia
  const availableMunicipios = tankFormData.provincia ?
  provinciasMunicipios[tankFormData.provincia] || [] :
  [];
  // =============================================
  // TANK PDF — Full detailed format (original)
  // =============================================
  const generateTankPDF = async (
  mode: 'download' | 'blob' = 'download')
  : Promise<Blob | void> => {
    const jsPDF = await loadJsPDF();
    const doc = new jsPDF();
    const pageWidth = 210;
    const marginLeft = 20;
    const contentWidth = pageWidth - marginLeft * 2;
    let yPos = 0;
    // HEADER — Yellow bar
    doc.setFillColor(252, 238, 2);
    doc.rect(0, 0, pageWidth, 28, 'F');
    doc.setTextColor(37, 31, 31);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('SOLICITUD DE COTIZACIÓN', pageWidth / 2, 17, {
      align: 'center'
    });
    yPos = 40;
    // GREETING
    doc.setTextColor(37, 31, 31);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(`¡Hola ${tankFormData.nombre}!`, marginLeft, yPos);
    yPos += 10;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(80, 80, 80);
    const greetingText =
    'Hemos recibido tu interés para el suministro de gas. Estamos procesando tu solicitud con los siguientes datos:';
    const splitGreeting = doc.splitTextToSize(greetingText, contentWidth);
    doc.text(splitGreeting, marginLeft, yPos);
    yPos += splitGreeting.length * 5 + 10;
    // DATA TABLE
    const tableStartY = yPos;
    const rowHeight = 12;
    const labelWidth = 35;
    const fullAddress = [
    tankFormData.direccion,
    tankFormData.municipio,
    tankFormData.provincia,
    'República Dominicana'].

    filter(Boolean).
    join(', ');
    const tableRows = [
    {
      label: 'Servicio:',
      value: 'Instalación/Suministro de Tanque'
    },
    {
      label: 'Capacidad:',
      value: `${selectedSize} galones`
    },
    {
      label: 'Ubicación:',
      value: fullAddress
    },
    {
      label: 'Teléfono:',
      value: tankFormData.telefono
    },
    {
      label: 'Email:',
      value: tankFormData.email
    }];

    let totalTableHeight = 0;
    const rowDetails: Array<{
      label: string;
      lines: string[];
      height: number;
    }> = [];
    tableRows.forEach((row) => {
      const valueWidth = contentWidth - labelWidth - 10;
      const lines = doc.splitTextToSize(row.value, valueWidth);
      const height = Math.max(rowHeight, lines.length * 6 + 6);
      totalTableHeight += height;
      rowDetails.push({
        label: row.label,
        lines,
        height
      });
    });
    doc.setDrawColor(220, 220, 220);
    doc.setLineWidth(0.5);
    doc.rect(marginLeft, tableStartY, contentWidth, totalTableHeight + 4);
    let currentRowY = tableStartY + 2;
    rowDetails.forEach((row, index) => {
      if (index > 0) {
        doc.setDrawColor(235, 235, 235);
        doc.setLineWidth(0.3);
        doc.line(
          marginLeft + 4,
          currentRowY,
          marginLeft + contentWidth - 4,
          currentRowY
        );
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(37, 31, 31);
      doc.text(row.label, marginLeft + 6, currentRowY + 8);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(60, 60, 60);
      doc.text(row.lines, marginLeft + labelWidth + 10, currentRowY + 8);
      currentRowY += row.height;
    });
    yPos = tableStartY + totalTableHeight + 18;
    // STATUS BANNER — Yellow bar
    doc.setFillColor(252, 238, 2);
    doc.rect(marginLeft, yPos, contentWidth, 22, 'F');
    doc.setTextColor(80, 80, 80);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text('ESTADO DEL PRESUPUESTO:', pageWidth / 2, yPos + 8, {
      align: 'center'
    });
    doc.setTextColor(37, 31, 31);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('PENDIENTE DE EVALUACIÓN', pageWidth / 2, yPos + 17, {
      align: 'center'
    });
    yPos += 34;
    // NEXT STEPS
    const nextStepsStartY = yPos;
    doc.setDrawColor(220, 220, 220);
    doc.setLineWidth(0.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(37, 31, 31);
    doc.text('¿Qué sigue ahora?', pageWidth / 2, yPos + 10, {
      align: 'center'
    });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(80, 80, 80);
    const nextStepsText = `Nuestro equipo técnico revisará los detalles de tu ubicación. Te llamaremos al ${tankFormData.telefono} para brindarte el presupuesto final y coordinar la entrega.`;
    const splitNextSteps = doc.splitTextToSize(nextStepsText, contentWidth - 20);
    doc.text(splitNextSteps, pageWidth / 2, yPos + 18, {
      align: 'center',
      maxWidth: contentWidth - 20
    });
    const nextStepsHeight = 18 + splitNextSteps.length * 5 + 8;
    doc.rect(marginLeft, nextStepsStartY, contentWidth, nextStepsHeight);
    yPos += nextStepsHeight + 16;
    // FOOTER — Logo
    try {
      const logoUrl = "/NBA_(1).png";

      const response = await fetch(logoUrl);
      const blob = await response.blob();
      const base64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });
      doc.addImage(base64, 'PNG', (pageWidth - 40) / 2, yPos, 40, 30);
      yPos += 36;
    } catch {
      doc.setFillColor(252, 238, 2);
      doc.roundedRect((pageWidth - 50) / 2, yPos, 50, 16, 2, 2, 'F');
      doc.setTextColor(37, 31, 31);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text('JUNQUITO GAS', pageWidth / 2, yPos + 11, {
        align: 'center'
      });
      yPos += 24;
    }
    // Signature
    doc.setTextColor(120, 120, 120);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'italic');
    doc.text('Atentamente,', pageWidth / 2, yPos, {
      align: 'center'
    });
    yPos += 6;
    doc.setTextColor(251, 144, 13);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Junquito Gas', pageWidth / 2, yPos, {
      align: 'center'
    });
    yPos += 8;
    doc.setTextColor(160, 160, 160);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text('+1-809-247-2104  |  info@junquitogas.com', pageWidth / 2, yPos, {
      align: 'center'
    });
    yPos += 4;
    doc.text(
      'Av. Presidente Antonio Guzmán Fernández, Santiago De Los Caballeros, RD',
      pageWidth / 2,
      yPos,
      {
        align: 'center'
      }
    );
    // BOTTOM ACCENT BAR
    const barY = 290;
    const barHeight = 4;
    const segmentWidth = pageWidth / 3;
    doc.setFillColor(252, 238, 2);
    doc.rect(0, barY, segmentWidth, barHeight, 'F');
    doc.setFillColor(251, 144, 13);
    doc.rect(segmentWidth, barY, segmentWidth, barHeight, 'F');
    doc.setFillColor(236, 36, 36);
    doc.rect(segmentWidth * 2, barY, segmentWidth, barHeight, 'F');
    // Reference number
    doc.setTextColor(180, 180, 180);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    const refNumber = `REF-${Date.now().toString(36).toUpperCase()}`;
    const dateStr = new Date().toLocaleDateString('es-DO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    doc.text(`${refNumber}  •  ${dateStr}`, pageWidth / 2, barY - 3, {
      align: 'center'
    });
    if (mode === 'blob') return doc.output('blob');
    doc.save(
      `Solicitud_JunquitoGas_${tankFormData.nombre}_${tankFormData.apellido}.pdf`
    );
  };
  // =============================================
  // CREDIT PDF
  // =============================================
  const generateCreditPDF = async () => {
    const jsPDF = await loadJsPDF();
    const doc = new jsPDF();
    const pageWidth = 210;
    const margin = 15;
    const contentWidth = pageWidth - margin * 2;
    let y = 15;
    const drawField = (
    label: string,
    value: string,
    x: number,
    y: number,
    w: number,
    h: number = 6) =>
    {
      doc.setFontSize(7);
      doc.setFont('helvetica', 'bold');
      doc.text(label, x + 1, y + 3);
      doc.setFont('helvetica', 'normal');
      doc.text(String(value || ''), x + 1, y + 8);
      doc.rect(x, y, w, h + 4);
    };
    doc.setFillColor(252, 238, 2);
    doc.rect(0, 0, pageWidth, 25, 'F');
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('SOLICITUD DE CRÉDITO', pageWidth / 2, 16, {
      align: 'center'
    });
    try {
      const logoUrl = "/NBA_(1).png";

      const response = await fetch(logoUrl);
      const blob = await response.blob();
      const base64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });
      doc.addImage(base64, 'PNG', margin, 2, 30, 20);
    } catch (e) {}
    y = 35;
    const col1 = margin;
    const col2 = margin + contentWidth / 2;
    const w = contentWidth / 2;
    // Section 1
    doc.setFillColor(240, 240, 240);
    doc.rect(margin, y, contentWidth, 6, 'F');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text(
      'SECCIÓN 1: DETALLES DE LA EMPRESA E INFORMACIÓN GENERAL',
      pageWidth / 2,
      y + 4,
      {
        align: 'center'
      }
    );
    y += 6;
    drawField('Nombre de la empresa:', creditFormData.nombreEmpresa, col1, y, w);
    drawField('RNC:', creditFormData.rnc, col2, y, w);
    y += 10;
    drawField(
      'Dirección de la empresa:',
      creditFormData.direccionEmpresa,
      col1,
      y,
      w
    );
    drawField('Correo Electrónico:', creditFormData.correoEmpresa, col2, y, w);
    y += 10;
    drawField('Teléfono:', creditFormData.telefonoEmpresa, col1, y, w);
    drawField(
      'Nombre del Propietario:',
      creditFormData.nombrePropietario,
      col2,
      y,
      w
    );
    y += 10;
    drawField(
      'Actividad de la empresa:',
      creditFormData.actividadEmpresa,
      col1,
      y,
      w
    );
    drawField(
      'Cédula del Propietario:',
      creditFormData.cedulaPropietario,
      col2,
      y,
      w
    );
    y += 10;
    doc.rect(margin, y, contentWidth, 12);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.text('Condiciones de Pago:', margin + 2, y + 4);
    doc.setFont('helvetica', 'normal');
    let payX = margin + 35;
    doc.text(
      `[${creditFormData.condicionesPago === 'contado' ? 'X' : ' '}] Contado`,
      payX,
      y + 4
    );
    doc.text(
      `[${creditFormData.condicionesPago === 'transferencia' ? 'X' : ' '}] Transferencia`,
      payX,
      y + 9
    );
    doc.text(
      `[${creditFormData.condicionesPago === 'credito' ? 'X' : ' '}] Crédito`,
      payX + 35,
      y + 4
    );
    if (creditFormData.condicionesPago === 'credito') {
      doc.text(`Plazo: ${creditFormData.plazoCredito} días`, payX + 35, y + 9);
    }
    y += 14;
    // Section 2
    doc.setFillColor(240, 240, 240);
    doc.rect(margin, y, contentWidth, 6, 'F');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text(
      'SECCIÓN 2: SECTOR AL QUE CORRESPONDE LA EMPRESA',
      pageWidth / 2,
      y + 4,
      {
        align: 'center'
      }
    );
    y += 6;
    doc.rect(margin, y, contentWidth, 25);
    let sx = margin + 2;
    let sy = y + 5;
    Object.keys(creditFormData.sectorEmpresa).forEach((sec, i) => {
      const label = sec.charAt(0).toUpperCase() + sec.slice(1);
      const checked = creditFormData.sectorEmpresa[sec];
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.text(`[${checked ? 'X' : ' '}] ${label}`, sx, sy);
      sy += 5;
      if ((i + 1) % 4 === 0) {
        sx += 45;
        sy = y + 5;
      }
    });
    y += 27;
    // Section 3
    doc.setFillColor(240, 240, 240);
    doc.rect(margin, y, contentWidth, 6, 'F');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('SECCIÓN 3: REFERENCIAS BANCARIAS', pageWidth / 2, y + 4, {
      align: 'center'
    });
    y += 6;
    drawField('Referente Bancario 1:', creditFormData.refBancaria1, col1, y, w);
    drawField('Número de cuenta:', creditFormData.numCuenta1, col2, y, w);
    y += 10;
    drawField('Referente Bancario 2:', creditFormData.refBancaria2, col1, y, w);
    drawField('Número de cuenta:', creditFormData.numCuenta2, col2, y, w);
    y += 12;
    // Section 4
    doc.setFillColor(240, 240, 240);
    doc.rect(margin, y, contentWidth, 6, 'F');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('SECCIÓN 4: REFERENCIAS COMERCIALES', pageWidth / 2, y + 4, {
      align: 'center'
    });
    y += 6;
    drawField(
      'Referente Comercial 1:',
      creditFormData.refComercial1,
      col1,
      y,
      w
    );
    drawField(
      'Información de Contacto:',
      creditFormData.infoContacto1,
      col2,
      y,
      w
    );
    y += 10;
    drawField(
      'Referente Comercial 2:',
      creditFormData.refComercial2,
      col1,
      y,
      w
    );
    drawField(
      'Información de Contacto:',
      creditFormData.infoContacto2,
      col2,
      y,
      w
    );
    y += 12;
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    const authText = doc.splitTextToSize(
      'Autorizo a JUNQUITO GAS SRL, a realizar consultas sobre mi historial crediticio en cualquier buró de información autorizado en la República Dominicana, incluyendo, pero no limitado a, Data Crédito y TransUnion, para fines de evaluación y análisis de riesgos.',
      contentWidth
    );
    doc.text(authText, margin, y);
    y += 10;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text(
      `[${creditFormData.autorizacion ? 'X' : ' '}] Acepto los términos y condiciones`,
      margin,
      y
    );
    y += 10;
    doc.text('Datos del Representante:', margin, y);
    y += 8;
    doc.line(margin, y, margin + 80, y);
    doc.text(creditFormData.nombreRepresentante || 'Firma', margin, y + 4);
    doc.text(
      `Fecha: ${new Date().toLocaleDateString('es-DO')}`,
      margin + 100,
      y + 4
    );
    // Bottom bar
    const barY = 290;
    const segmentWidth = pageWidth / 3;
    doc.setFillColor(252, 238, 2);
    doc.rect(0, barY, segmentWidth, 4, 'F');
    doc.setFillColor(251, 144, 13);
    doc.rect(segmentWidth, barY, segmentWidth, 4, 'F');
    doc.setFillColor(236, 36, 36);
    doc.rect(segmentWidth * 2, barY, segmentWidth, 4, 'F');
    doc.save(
      `Solicitud_Credito_${creditFormData.nombreEmpresa || 'Cliente'}.pdf`
    );
  };
  // --- Handlers ---
  const handleTankChange = (
  e: React.ChangeEvent<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>

  {
    const { id, value } = e.target;
    if (id === 'provincia') {
      // Reset municipio when provincia changes
      setTankFormData((prev) => ({
        ...prev,
        provincia: value,
        municipio: ''
      }));
    } else {
      setTankFormData((prev) => withDir({
        ...prev,
        [id]: id === 'telefono' ? formatPhone(value) : value
      }));
    }
  };
  const [gpsState, setGpsState] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');
  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setGpsState('error');
      return;
    }
    setGpsState('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setTankFormData((prev) => ({ ...prev, gps: `https://maps.google.com/?q=${latitude.toFixed(6)},${longitude.toFixed(6)}` }));
        setGpsState('ok');
      },
      () => setGpsState('error'),
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };
  const handleCreditChange = (
  e: React.ChangeEvent<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>

  {
    const { id, type } = e.target;
    const value = id === 'telefonoEmpresa' || id === 'telefonoPropietario' ? formatPhone(e.target.value) : e.target.value;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      if (id.startsWith('sector_')) {
        const sector = id.replace('sector_', '');
        setCreditFormData((prev) => ({
          ...prev,
          sectorEmpresa: {
            ...prev.sectorEmpresa,
            [sector]: checked
          }
        }));
      } else if (id.startsWith('inst_')) {
        const inst = id.replace('inst_', '');
        setCreditFormData((prev) => ({
          ...prev,
          condicionesInstalacion: {
            ...prev.condicionesInstalacion,
            [inst]: checked
          }
        }));
      } else if (id === 'tanqueGLP') {
        setCreditFormData((prev) => ({
          ...prev,
          tanqueGLP: checked
        }));
      } else if (id === 'autorizacion') {
        setCreditFormData((prev) => ({
          ...prev,
          autorizacion: checked
        }));
      }
    } else {
      setCreditFormData((prev) => ({
        ...prev,
        [id]: value
      }));
    }
  };
  const handleTankSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    setWaFallback(null);
    const check = spamCheck(e.currentTarget, startedAt.current);
    if (check === 'bot') { setStep(2); return; }
    if (check === 'limit') { setSubmitError(LIMIT_MSG); return; }
    setIsSubmitting(true);
    try {
      const fullAddress = [
      tankFormData.direccion,
      tankFormData.municipio,
      tankFormData.provincia,
      'República Dominicana'].

      filter(Boolean).
      join(', ');
      const templateParams = {
        nombre: tankFormData.nombre,
        apellido: tankFormData.apellido,
        email: tankFormData.email,
        telefono: tankFormData.telefono,
        provincia: tankFormData.provincia,
        direccion: fullAddress,
        tankSize: selectedSize,
        gps_coords: tankFormData.gps || 'No enviada',
        type: 'SOLICITUD DE TANQUE'
      };
      await emailjs.send(
        'service_6yn661v',
        'template_ljanvky',
        templateParams,
        '2Y7qV78KKkpt8cRDy'
      );
      recordSend();
      clearDraft();
      setDraftRestored(false);
      setStep(2);
    } catch (error: any) {
      console.error(error);
      const code = error?.status ? ` (código ${error.status})` : '';
      setSubmitError(
        `No pudimos enviar la solicitud${code}. Envíenos el pedido por WhatsApp con el botón de abajo o llámenos al 809-247-2104.`
      );
      setWaFallback(
        waLink(
          [
            'Hola Junquito Gas, quiero solicitar un tanque de GLP.',
            `Nombre: ${tankFormData.nombre} ${tankFormData.apellido}`.trim(),
            `Teléfono: ${tankFormData.telefono}`,
            tankFormData.email && `Correo: ${tankFormData.email}`,
            selectedSize && `Tanque: ${selectedSize}`,
            `Dirección: ${[tankFormData.direccion, tankFormData.municipio, tankFormData.provincia].filter(Boolean).join(', ')}`,
            tankFormData.gps && `Ubicación: ${tankFormData.gps}`
          ].filter(Boolean).join('\n')
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleCreditSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    const check = spamCheck(e.currentTarget, startedAt.current);
    if (check === 'bot') { setCreditFormSubmitted(true); setStep(3); return; }
    if (check === 'limit') { setSubmitError(LIMIT_MSG); return; }
    setIsSubmitting(true);
    try {
      const templateParams = {
        ...creditFormData,
        nombre: tankFormData.nombre,
        email: tankFormData.email,
        type: 'SOLICITUD DE CRÉDITO',
        sector_info: Object.entries(creditFormData.sectorEmpresa).
        filter(([, v]) => v).
        map(([k]) => k).
        join(', '),
        pago_info: `${creditFormData.condicionesPago} ${creditFormData.plazoCredito ? `(${creditFormData.plazoCredito} días)` : ''}`
      };
      await emailjs.send(
        'service_6yn661v',
        'template_ljanvky',
        templateParams as any,
        '2Y7qV78KKkpt8cRDy'
      );
      recordSend();
      setCreditFormSubmitted(true);
      setStep(3);
    } catch (error: any) {
      console.error(error);
      setSubmitError(`Error al enviar la solicitud de crédito${(error as any)?.status ? ` (código ${(error as any).status})` : ''}. Llámenos al 809-247-2104.`);
    } finally {
      setIsSubmitting(false);
    }
  };
  const skipCreditStep = () => {
    setStep(3);
  };
  // --- Render ---
  const renderStepIndicator = () =>
  <ol className="grid grid-cols-3 gap-2 mb-8 sm:mb-10" aria-label="Progreso de la solicitud">
      {[
    { num: 1, label: 'Tanque y datos', short: 'Datos' },
    { num: 2, label: 'Crédito (opcional)', short: 'Crédito' },
    { num: 3, label: 'Confirmación', short: 'Listo' }].
    map((st) => {
      const done = step > st.num;
      const current = step === st.num;
      return (
        <li key={st.num} aria-current={current ? 'step' : undefined}>
            <span className="block h-1 rounded-full transition-colors duration-200" style={{ backgroundColor: done || current ? '#251F1F' : 'var(--border-color)' }} />
            <span className="mt-2.5 flex items-center gap-2 text-[12px] sm:text-[13px] font-semibold" style={{ color: current ? 'var(--text-primary)' : 'var(--text-muted)' }}>
              <span className="tabular-nums">{done ? '✓' : `0${st.num}`}</span>
              <span className="truncate"><span className="sm:hidden">{st.short}</span><span className="hidden sm:inline">{st.label}</span></span>
            </span>
          </li>);
    })}
    </ol>;

  const renderMobileSummary = () => {
    const loc = [tankFormData.sector, tankFormData.municipio].filter(Boolean).join(', ');
    const name = [tankFormData.nombre, tankFormData.apellido].filter(Boolean).join(' ');
    const missing = !selectedSize ? 'Elige el tamaño de tu tanque.' :
    !name || !tankFormData.telefono || !tankFormData.email ? 'Completa tus datos para continuar.' :
    !tankFormData.provincia || !tankFormData.municipio || !tankFormData.sector || !tankFormData.calle ? 'Indica dónde lo instalamos.' :
    null;
    const item = (label: string, value: string) =>
    <div className="min-w-0">
        <p className="t-small">{label}</p>
        <p className="text-[15px] font-bold truncate" style={{ color: value ? 'var(--text-primary)' : 'var(--text-muted)' }}>{value || 'Pendiente'}</p>
      </div>;
    return (
      <div className="lg:hidden border-l-[3px] border-[#FCEE02] p-4 flex gap-4 items-center" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <img src="/dispensador-glp.webp" alt="" width={300} height={450} loading="lazy" className="h-24 w-auto flex-shrink-0" aria-hidden="true" />
        <div className="min-w-0 flex-1 space-y-2">
          <p className="text-[15px] font-bold" style={{ color: 'var(--text-primary)' }}>Tu solicitud</p>
          {item('Tanque', selectedSize ? `${Number(selectedSize).toLocaleString('en-US')} galones` : '')}
          {item('A nombre de', name)}
          {item('Entrega en', loc)}
          <p className={`text-[13px] ${missing ? '' : 'font-semibold'}`} style={{ color: missing ? 'var(--text-secondary)' : '#15803D' }}>
            {missing || 'Todo listo. Pulsa “Siguiente paso”.'}
          </p>
        </div>
      </div>);

  };
  const renderSummary = () => {
    const loc = [tankFormData.sector, tankFormData.municipio, tankFormData.provincia].filter(Boolean).join(', ');
    const name = [tankFormData.nombre, tankFormData.apellido].filter(Boolean).join(' ');
    const missing = !selectedSize ? 'Elige el tamaño de tu tanque.' :
    !name || !tankFormData.telefono || !tankFormData.email ? 'Completa tus datos para continuar.' :
    !tankFormData.provincia || !tankFormData.municipio || !tankFormData.sector || !tankFormData.calle ? 'Indica dónde lo instalamos.' :
    null;
    const Row = ({ icon: Icon, label, value }: {icon: any;label: string;value: string;}) =>
    <div className="flex items-start gap-3 py-4 border-t rule">
        <Icon className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
        <div className="min-w-0">
          <p className="t-small">{label}</p>
          <p className="text-[15px] font-bold break-words" style={{ color: value ? 'var(--text-primary)' : 'var(--text-muted)' }}>{value || 'Pendiente'}</p>
        </div>
      </div>;

    return (
      <aside className="hidden lg:block lg:sticky lg:top-36 surface p-6">
        <div className="flex justify-center py-4 mb-4 rounded-sm" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          <img src="/dispensador-glp.webp" alt="Dispensador de GLP de Junquito Gas" width={300} height={450} loading="lazy" className="h-36 w-auto" />
        </div>
        <h3 className="text-[17px] font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Tu solicitud</h3>
        <Row icon={Droplets} label="Tanque" value={selectedSize ? `${Number(selectedSize).toLocaleString('en-US')} galones` : ''} />
        <Row icon={User} label="A nombre de" value={name} />
        <Row icon={MapPin} label="Ubicación de entrega" value={loc} />
        <div className="flex items-start gap-3 pt-4 border-t rule">
          {missing ?
          <>
              <Info className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{step === 1 ? missing : 'Solicitud de tanque recibida.'}</p>
            </> :

          <>
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#15803D]" />
              <p className="text-sm font-semibold text-[#15803D]">{step === 1 ? 'Todo listo. Pulsa “Siguiente paso”.' : 'Solicitud de tanque recibida.'}</p>
            </>
          }
        </div>
        <a href="tel:+18092472104" className="mt-5 link-arrow text-sm">
          <Phone className="w-4 h-4" /> ¿Dudas? 809-247-2104
        </a>
      </aside>);

  };
  const renderTankForm = () =>
  <form onSubmit={handleTankSubmit} className="relative space-y-7 sm:space-y-10">
      {draftRestored &&
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-l-[3px] border-[#FCEE02] px-4 py-3 text-sm" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
          <span className="flex items-start gap-2 flex-1">
            <Info className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
            Recuperamos los datos que habías escrito. Revisa y continúa.
          </span>
          <button type="button" onClick={resetDraft} className="self-start sm:self-auto font-bold underline underline-offset-2 text-[#EC2424]">
            Empezar de nuevo
          </button>
        </div>
    }
      {/* 1. Tanque */}
      <FormBlock n={1} title="Elige el tamaño de tu tanque" hint="60–120 galones para casas · 250–1,000 para negocios y operaciones">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3">
          {tankSizes.map((tank, i) => {
          const active = selectedSize === tank.size;
          return (
            <label
              key={tank.size}
              className={`cursor-pointer relative px-3 py-4 sm:py-5 border transition-[border-color,background-color,box-shadow] duration-150 flex flex-col items-start justify-center gap-0.5 rounded-sm hover:border-[var(--text-primary)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#FB900D] ${i === tankSizes.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
              style={{
                backgroundColor: active ? 'var(--bg-secondary)' : 'var(--card-bg)',
                borderColor: active ? 'var(--text-primary)' : 'var(--border-color-strong)',
                boxShadow: active ? 'inset 0 0 0 1px var(--text-primary)' : 'none'
              }}>
              
                <input
                type="radio"
                name="tankSize"
                value={tank.size}
                checked={active}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="sr-only"
                required />
              
                <span className="text-[26px] leading-none sm:text-[28px] font-extrabold tracking-[-0.03em] tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  {Number(tank.size).toLocaleString('en-US')}
                </span>
                <span className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
                  galones
                </span>
                <span className="mt-2 text-[13px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  {tankHints[tank.size]}
                </span>
                {active && <CheckCircle className="absolute top-3 right-3 w-4 h-4" style={{ color: 'var(--text-primary)' }} />}
              </label>);

        })}
        </div>
      </FormBlock>

      <div className="border-t" style={{ borderColor: 'var(--border-color)' }} />

      {/* 2. Datos */}
      <FormBlock n={2} title="Tus datos" hint="Para confirmar tu solicitud y coordinar la instalación.">
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          <div>
            <label htmlFor="nombre" className={labelCls} style={{ color: 'var(--text-secondary)' }}>Nombre *</label>
            <input type="text" id="nombre" autoComplete="given-name" value={tankFormData.nombre} onChange={handleTankChange} required className={inputClass} style={inputStyle} placeholder="Su nombre" />
          </div>
          <div>
            <label htmlFor="apellido" className={labelCls} style={{ color: 'var(--text-secondary)' }}>Apellido *</label>
            <input type="text" id="apellido" autoComplete="family-name" value={tankFormData.apellido} onChange={handleTankChange} required className={inputClass} style={inputStyle} placeholder="Su apellido" />
          </div>
          <div className="col-span-2 md:col-span-1">
            <label htmlFor="telefono" className={labelCls} style={{ color: 'var(--text-secondary)' }}>Teléfono / WhatsApp *</label>
            <input type="tel" id="telefono" autoComplete="tel" inputMode="tel" pattern={PHONE_PATTERN} title={PHONE_TITLE} value={tankFormData.telefono} onChange={handleTankChange} required className={inputClass} style={inputStyle} placeholder="(809) 000-0000" />
          </div>
          <div className="col-span-2 md:col-span-1">
            <label htmlFor="email" className={labelCls} style={{ color: 'var(--text-secondary)' }}>Correo electrónico *</label>
            <input type="email" id="email" autoComplete="email" value={tankFormData.email} onChange={handleTankChange} required className={inputClass} style={inputStyle} placeholder="correo@ejemplo.com" />
          </div>
        </div>
      </FormBlock>

      <div className="border-t" style={{ borderColor: 'var(--border-color)' }} />

      {/* 3. Ubicación */}
      <FormBlock n={3} title="¿Dónde lo instalamos?" hint="Entregamos en toda la República Dominicana.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label htmlFor="provincia" className={labelCls} style={{ color: 'var(--text-secondary)' }}>Provincia *</label>
            <div className="relative">
              <select id="provincia" value={tankFormData.provincia} onChange={handleTankChange} required className={inputClass + ' appearance-none pr-10'} style={inputStyle}>
                <option value="">Seleccione provincia</option>
                {provinces.map((p) =>
              <option key={p} value={p}>{p}</option>
              )}
              </select>
              <Chevron />
            </div>
          </div>
          <div>
            <label htmlFor="municipio" className={labelCls} style={{ color: 'var(--text-secondary)' }}>Municipio *</label>
            <div className="relative">
              <select
              id="municipio"
              value={tankFormData.municipio}
              onChange={handleTankChange}
              required
              disabled={!tankFormData.provincia}
              className={inputClass + ' appearance-none pr-10' + (!tankFormData.provincia ? ' opacity-50 cursor-not-allowed' : '')}
              style={inputStyle}>
              
                <option value="">{tankFormData.provincia ? 'Seleccione municipio' : 'Primero elija la provincia'}</option>
                {availableMunicipios.map((m) =>
              <option key={m} value={m}>{m}</option>
              )}
              </select>
              <Chevron />
            </div>
          </div>
          <div>
            <label htmlFor="sector" className={labelCls} style={{ color: 'var(--text-secondary)' }}>Sector o barrio *</label>
            <SectorSearch
              value={tankFormData.sector}
              onChange={(v) => setTankFormData((prev) => withDir({ ...prev, sector: v }))}
              municipio={tankFormData.municipio}
              provincia={tankFormData.provincia}
              inputClass={inputClass}
              inputStyle={inputStyle} />
          </div>
          <div>
            <label htmlFor="calle" className={labelCls} style={{ color: 'var(--text-secondary)' }}>Calle y número *</label>
            <input type="text" id="calle" autoComplete="address-line1" value={tankFormData.calle} onChange={handleTankChange} required className={inputClass} style={inputStyle} placeholder="Ej.: Calle 5, casa #12" />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="referencia" className={labelCls} style={{ color: 'var(--text-secondary)' }}>
              Punto de referencia <span className="normal-case font-semibold tracking-normal" style={{ color: 'var(--text-muted)' }}>(opcional)</span>
            </label>
            <input type="text" id="referencia" value={tankFormData.referencia} onChange={handleTankChange} className={inputClass} style={inputStyle} placeholder="Ej.: Frente al colmado, casa verde de dos niveles" />
          </div>
          <div className="md:col-span-2">
            <div
              className="rounded-sm border border-dashed p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between"
              style={{ borderColor: gpsState === 'ok' ? '#16A34A' : 'var(--border-color-strong)', backgroundColor: gpsState === 'ok' ? 'rgba(22,163,74,0.06)' : 'transparent' }}>
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: gpsState === 'ok' ? '#16A34A' : '#EA580C' }} />
                <div>
                  <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                    {gpsState === 'ok' ? 'Ubicación agregada' : '¿Estás en el lugar de la instalación?'}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {gpsState === 'ok' ?
                    <a href={tankFormData.gps} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Ver en Google Maps</a> :
                    gpsState === 'error' ?
                    'No pudimos obtener tu ubicación. Revisa el permiso del navegador o escribe la dirección.' :
                    'Comparte tu ubicación para que nuestro chofer llegue directo.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={useMyLocation}
                disabled={gpsState === 'loading'}
                className="btn-secondary btn-sm flex-shrink-0"
                style={{ borderColor: 'var(--border-color-strong)', color: 'var(--text-primary)' }}>
                
                <MapPin className="w-4 h-4" style={{ color: '#EA580C' }} />
                {gpsState === 'loading' ? 'Buscando…' : gpsState === 'ok' ? 'Actualizar' : 'Usar mi ubicación'}
              </button>
            </div>
          </div>
        </div>
      </FormBlock>

      {renderMobileSummary()}

      {/* Enviar */}
      <div className="pt-5 sm:pt-6 border-t flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4" style={{ borderColor: 'var(--border-color)' }}>
        <p className="text-[13px] sm:text-sm text-center sm:text-left" style={{ color: 'var(--text-muted)' }}>
          Al continuar recibimos tu solicitud. Si eres empresa, en el siguiente paso puedes pedir crédito.{' '}
          Al enviar aceptas nuestra <a href="/privacidad" target="_blank" className="underline underline-offset-2">Política de privacidad</a>.
        </p>
        <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full sm:w-auto sm:min-w-[200px] flex-shrink-0">
        
          {isSubmitting ? 'Enviando...' : <><span>Siguiente paso</span> <ArrowRight className="w-4 h-4" /></>}
        </button>
      </div>
      {submitError &&
    <div className="p-4 bg-[#EC2424]/10 border border-[#EC2424]/30 rounded-sm text-[#C81E1E] text-sm flex items-start gap-2">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold mb-1">Error al enviar</p>
            <p>{submitError}</p>
            {waFallback &&
        <a href={waFallback} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-wa mt-3 inline-flex">
                <WhatsAppIcon className="w-4 h-4" /> Enviar pedido por WhatsApp
              </a>
        }
          </div>
        </div>
    }
    <Honeypot />
    </form>;

  const renderCreditForm = () =>
  <form onSubmit={handleCreditSubmit} className="relative space-y-8">
      <div className="border-l-[3px] border-[#FCEE02] p-4" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <h3
        className="font-bold text-lg flex items-center gap-2"
        style={{
          color: 'var(--text-primary)'
        }}>
        
          <CreditCard className="w-5 h-5 text-[var(--text-primary)]" /> Solicitud de Crédito
          (Opcional)
        </h3>
        <p
        className="text-sm mt-1"
        style={{
          color: 'var(--text-secondary)'
        }}>
        
          Complete este formulario si desea aplicar para crédito comercial.
          Puede omitir este paso.
        </p>
      </div>

      {/* Section 1 */}
      <div className="space-y-4">
        <h4
        className="text-[17px] font-bold tracking-[-0.01em] border-b pb-3"
        style={{
          borderColor: 'var(--border-color)',
          color: 'var(--text-primary)'
        }}>
        
          1. Detalles de la empresa
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
          type="text"
          id="nombreEmpresa"
          placeholder="Nombre de la empresa *"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.nombreEmpresa}
          onChange={handleCreditChange}
          required />
        
          <input
          type="text"
          id="rnc"
          placeholder="RNC *"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.rnc}
          onChange={handleCreditChange}
          required />
        
          <input
          type="text"
          id="direccionEmpresa"
          placeholder="Dirección de la empresa *"
          className={inputClass + ' md:col-span-2'}
          style={inputStyle}
          value={creditFormData.direccionEmpresa}
          onChange={handleCreditChange}
          required />
        
          <input
          type="email"
          id="correoEmpresa"
          placeholder="Correo electrónico *"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.correoEmpresa}
          onChange={handleCreditChange}
          required />
        
          <input
          type="tel"
          id="telefonoEmpresa"
          inputMode="tel"
          pattern={PHONE_PATTERN}
          title={PHONE_TITLE}
          placeholder="Teléfono * (809) 000-0000"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.telefonoEmpresa}
          onChange={handleCreditChange}
          required />
        
          <input
          type="text"
          id="nombrePropietario"
          placeholder="Nombre del propietario *"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.nombrePropietario}
          onChange={handleCreditChange}
          required />
        
          <input
          type="text"
          id="cedulaPropietario"
          placeholder="Cédula del propietario *"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.cedulaPropietario}
          onChange={handleCreditChange}
          required />
        
          <input
          type="text"
          id="actividadEmpresa"
          placeholder="Actividad de la empresa"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.actividadEmpresa}
          onChange={handleCreditChange} />
        
          <input
          type="tel"
          id="telefonoPropietario"
          inputMode="tel"
          pattern={PHONE_PATTERN}
          title={PHONE_TITLE}
          placeholder="Teléfono del propietario"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.telefonoPropietario}
          onChange={handleCreditChange} />
        
        </div>

        <div className="mt-4">
          <label
          className="block text-sm font-bold mb-2"
          style={{
            color: 'var(--text-secondary)'
          }}>
          
            Condiciones de pago
          </label>
          <div className="flex flex-wrap gap-4">
            {['contado', 'transferencia', 'credito'].map((opt) =>
          <label
            key={opt}
            className="flex items-center gap-2 cursor-pointer"
            style={{
              color: 'var(--text-primary)'
            }}>
            
                <input
              type="radio"
              name="condicionesPago"
              id="condicionesPago"
              value={opt}
              checked={creditFormData.condicionesPago === opt}
              onChange={handleCreditChange}
              className="accent-[#251F1F]" />
            
                <span className="capitalize text-sm">{opt}</span>
              </label>
          )}
          </div>
          {creditFormData.condicionesPago === 'credito' &&
        <select
          id="plazoCredito"
          value={creditFormData.plazoCredito}
          onChange={handleCreditChange}
          className={inputClass + ' mt-2 max-w-xs'}
          style={inputStyle}>
          
              <option value="">Seleccione Plazo</option>
              <option value="15">15 días</option>
              <option value="30">30 días</option>
              <option value="45">45 días</option>
            </select>
        }
        </div>
      </div>

      {/* Section 2 */}
      <div className="space-y-4">
        <h4
        className="text-[17px] font-bold tracking-[-0.01em] border-b pb-3"
        style={{
          borderColor: 'var(--border-color)',
          color: 'var(--text-primary)'
        }}>
        
          2. Sector de la empresa
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.keys(creditFormData.sectorEmpresa).map((key) =>
        <label
          key={key}
          className="flex items-center gap-2 cursor-pointer text-sm"
          style={{
            color: 'var(--text-primary)'
          }}>
          
              <input
            type="checkbox"
            id={`sector_${key}`}
            checked={creditFormData.sectorEmpresa[key]}
            onChange={handleCreditChange}
            className="accent-[#251F1F] w-4 h-4" />
          
              <span className="capitalize">
                {key === 'distribucion' ?
            'Distribución/Ventas' :
            key === 'mercadeo' ?
            'Mercadeo/Publicidad' :
            key === 'servicios' ?
            'Servicios Profesionales' :
            key === 'proveedor' ?
            'Proveedor de servicios' :
            key}
              </span>
            </label>
        )}
        </div>
      </div>

      {/* Section 3 */}
      <div className="space-y-4">
        <h4
        className="text-[17px] font-bold tracking-[-0.01em] border-b pb-3"
        style={{
          borderColor: 'var(--border-color)',
          color: 'var(--text-primary)'
        }}>
        
          3. Referencias bancarias
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
          type="text"
          id="refBancaria1"
          placeholder="Referencia bancaria 1"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.refBancaria1}
          onChange={handleCreditChange} />
        
          <input
          type="text"
          id="numCuenta1"
          placeholder="Número de cuenta 1"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.numCuenta1}
          onChange={handleCreditChange} />
        
          <input
          type="text"
          id="refBancaria2"
          placeholder="Referencia bancaria 2"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.refBancaria2}
          onChange={handleCreditChange} />
        
          <input
          type="text"
          id="numCuenta2"
          placeholder="Número de cuenta 2"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.numCuenta2}
          onChange={handleCreditChange} />
        
        </div>
      </div>

      {/* Section 4 */}
      <div className="space-y-4">
        <h4
        className="text-[17px] font-bold tracking-[-0.01em] border-b pb-3"
        style={{
          borderColor: 'var(--border-color)',
          color: 'var(--text-primary)'
        }}>
        
          4. Referencias comerciales
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
          type="text"
          id="refComercial1"
          placeholder="Referencia comercial 1"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.refComercial1}
          onChange={handleCreditChange} />
        
          <input
          type="text"
          id="infoContacto1"
          placeholder="Contacto 1"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.infoContacto1}
          onChange={handleCreditChange} />
        
          <input
          type="text"
          id="refComercial2"
          placeholder="Referencia comercial 2"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.refComercial2}
          onChange={handleCreditChange} />
        
          <input
          type="text"
          id="infoContacto2"
          placeholder="Contacto 2"
          className={inputClass}
          style={inputStyle}
          value={creditFormData.infoContacto2}
          onChange={handleCreditChange} />
        
        </div>
      </div>

      {/* Auth */}
      <div
      className="p-5 rounded-sm border"
      style={{
        backgroundColor: 'var(--bg-tertiary)',
        borderColor: 'var(--border-color)'
      }}>
      
        <p
        className="mb-4 text-sm"
        style={{
          color: 'var(--text-secondary)'
        }}>
        
          Autorizo a JUNQUITO GAS SRL, a realizar consultas sobre mi historial
          crediticio en cualquier buró de información autorizado en la República
          Dominicana, incluyendo, pero no limitado a, Data Crédito y TransUnion,
          para fines de evaluación y análisis de riesgos.
        </p>
        <label
        className="flex items-center gap-3 cursor-pointer font-bold"
        style={{
          color: 'var(--text-primary)'
        }}>
        
          <input
          type="checkbox"
          id="autorizacion"
          checked={creditFormData.autorizacion}
          onChange={handleCreditChange}
          className="w-5 h-5 accent-[#EC2424]"
          required />
        
          Acepto los términos y condiciones
        </label>
        <input
        type="text"
        id="nombreRepresentante"
        placeholder="Nombre y apellido del representante (firma) *"
        className={inputClass + ' mt-4'}
        style={inputStyle}
        value={creditFormData.nombreRepresentante}
        onChange={handleCreditChange}
        required />
      
      </div>

      {/* Submit */}
      <div
      className="flex flex-col sm:flex-row justify-between gap-4 pt-4 border-t"
      style={{
        borderColor: 'var(--border-color)'
      }}>
      
        {submitError &&
      <div className="w-full mb-2 p-3 bg-[#EC2424]/10 border border-[#EC2424]/30 rounded-sm text-[#C81E1E] text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4" /> {submitError}
          </div>
      }
        <button
        type="button"
        onClick={skipCreditStep}
        className="font-bold underline text-sm"
        style={{
          color: 'var(--text-muted)'
        }}>
        
          Omitir crédito por ahora
        </button>
        <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary">
        
          {isSubmitting ?
        'Enviando...' :

        <>
              <span>Enviar solicitud</span> <Send className="w-4 h-4" />
            </>
        }
        </button>
      </div>
      <p className="text-[13px] text-center sm:text-right" style={{ color: 'var(--text-muted)' }}>
        Al enviar aceptas nuestra <a href="/privacidad" target="_blank" className="underline underline-offset-2">Política de privacidad</a>. La solicitud está sujeta a evaluación.
      </p>
    <Honeypot />
    </form>;

  const renderSuccess = () =>
  <div className="text-center py-8">
      <div className="w-14 h-14 bg-[#FCEE02] flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-7 h-7 text-[#251F1F]" />
      </div>
      <h2
      className="t-h2 mb-4"
      style={{
        color: 'var(--text-primary)'
      }}>
      
        Solicitud recibida
      </h2>
      <p
      className="mb-2 text-lg"
      style={{
        color: 'var(--text-secondary)'
      }}>
      
        Hemos recibido su información correctamente.
      </p>
      <p
      className="mb-8"
      style={{
        color: 'var(--text-secondary)'
      }}>
      
        Se han enviado los detalles a{' '}
        <strong style={{ color: 'var(--text-primary)' }}>{tankFormData.email}</strong>.
        Nuestro equipo le contactará pronto.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
        <button
        onClick={() => generateTankPDF('download')}
        className="btn-secondary flex-1">
        
          <Download className="w-4 h-4" /> Descargar orden de tanque
        </button>
        {creditFormSubmitted &&
      <button
        onClick={() => generateCreditPDF()}
        className="btn-dark flex-1">
        
            <FileText className="w-4 h-4" /> Descargar solicitud de crédito
          </button>
      }
      </div>

      <button
      onClick={() => {
        setStep(1);
        setCreditFormSubmitted(false);
        setTankFormData({
          tankSize: '',
          nombre: '',
          apellido: '',
          telefono: '',
          provincia: '',
          municipio: '',
          direccion: '',
          email: '',
          sector: '',
          calle: '',
          referencia: '',
          gps: ''
        });
        setSelectedSize('');
        setCreditFormData(initialCreditData);
        setSubmitError(null);
      }}
      className="mt-10 font-bold underline"
      style={{
        color: 'var(--text-muted)'
      }}>
      
        Realizar nueva solicitud
      </button>
    </div>;

  return (
    <section style={{ backgroundColor: 'var(--bg-secondary)' }}>
      {/* Encabezado */}
      <div className="pt-16 md:pt-[100px] lg:pt-[116px] border-b rule" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="wrap pt-8 pb-10 lg:pt-12 lg:pb-14">
          <nav aria-label="Ruta" className="t-small flex items-center gap-2">
            <a href="/" onClick={(e) => {e.preventDefault();navigate('/');window.scrollTo(0, 0);}} className="hover:underline underline-offset-4">Inicio</a>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-primary)' }}>Solicitar servicio</span>
          </nav>
          <div className="mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-[680px]">
              <h1 className="t-h1" style={{ color: 'var(--text-primary)' }}>Solicitar servicio</h1>
              <p className="t-lead mt-3">
                <span className="sm:hidden">Elige tu tanque y déjanos tus datos. Te contactamos para la instalación.</span>
                <span className="hidden sm:inline">Elige el tamaño de tu tanque y déjanos tus datos. Si eres empresa, en el siguiente paso puedes solicitar crédito comercial.</span>
              </p>
            </div>
            <a
              href={waLink('Hola Junquito Gas, quiero pedir GLP o gasoil a domicilio.')}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow text-sm">
              <WhatsAppIcon className="w-4 h-4 text-[#1FAF54]" />
              ¿Solo GLP o gasoil a domicilio? Pídelo por WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="wrap py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 items-start">
        <div className="surface px-5 py-6 sm:p-10 min-w-0">
          {renderStepIndicator()}
          {step === 1 && renderTankForm()}
          {step === 2 && renderCreditForm()}
          {step === 3 && renderSuccess()}
        </div>
        {renderSummary()}
        </div>
      </div>
    </section>);

}
