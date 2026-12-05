import React, { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  FileText,
  Mail,
  Send,
  User,
  Phone,
  MessageSquare,
  Paperclip,
  CheckCircle,
  AlertCircle } from
'lucide-react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { formatPhone, PHONE_PATTERN, PHONE_TITLE } from '../phone';
import { DARK, RED, YELLOW, SectionHeading, BlurBg, ON_DARK } from './brand';
// Las solicitudes llegan por FormSubmit (formsubmit.co) a RR. HH., con el CV adjunto.
// La primera vez, FormSubmit envía un correo de activación a TO_EMAIL: hay que abrirlo y pulsar "Activate Form".
const TO_EMAIL = 'rrhh@grector.com';
const CC_EMAILS = ['gestionhumana@grector.com', 'asistenciagestionhumana@grector.com', 'gerentegestionhumana@grector.com'];
const MAX_CV_MB = 5;

const positions = [
'Operador de Estación',
'Técnico',
'Administrativo',
'Chofer',
'Otro'];

const ACCENT = 'var(--text-muted)';
const inputStyle = {};
const inputClass = 'field';
export function CareersSection() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    posicion: '',
    mensaje: ''
  });
  const handleChange = (
  e: React.ChangeEvent<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>

  {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: id === 'telefono' ? formatPhone(value) : value
    }));
  };
  const cvRef = useRef<HTMLInputElement>(null);
  const nextRef = useRef<HTMLInputElement>(null);
  const [cvName, setCvName] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  // Al volver de FormSubmit (?cv=enviado) mostramos la confirmación
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('cv') === 'enviado') {
      setSent(true);
      window.history.replaceState(null, '', window.location.pathname + '#carreras');
    }
    const reset = () => setSending(false);
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  const handleCv = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    setError('');
    if (f && f.size > MAX_CV_MB * 1024 * 1024) {
      setError(`El archivo pesa más de ${MAX_CV_MB} MB. Sube una versión más liviana (PDF de preferencia).`);
      e.target.value = '';
      setCvName('');
      return;
    }
    setCvName(f ? f.name : '');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!cvRef.current?.files?.length) {
      e.preventDefault();
      setError('Adjunta tu CV para continuar.');
      return;
    }
    if (nextRef.current) nextRef.current.value = `${window.location.origin}/?cv=enviado#carreras`;
    setSending(true);
  };
  const labelClass = 'field-label';
  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="wrap">
        <div className="grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-16 items-start">
          <div>
            <p className="eyebrow">Empleos</p>
            <h2 className="t-h2 mt-4" style={{ color: 'var(--text-primary)' }}>Trabaja con nosotros</h2>
            <p className="t-lead mt-4 max-w-[460px]">
              Buscamos talento comprometido con la excelencia y el servicio. Envíanos tu CV y forma parte de la familia Junquito Gas.
            </p>
            <figure className="mt-8">
              <img
                src="/equipo-junquito.webp"
                alt="Equipo de Junquito Gas en la estación Herradura Gas"
                width={1080}
                height={1350}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover object-[50%_55%] rounded-md" />
              <figcaption className="t-small mt-2">Equipo de Herradura Gas, Santiago</figcaption>
            </figure>
            <dl className="mt-8 grid grid-cols-2 border-t rule">
              {[['Áreas', 'Estaciones, transporte y oficina'], ['Puestos', 'Operadores, técnicos, choferes y administrativos']].map(([k, v]) =>
              <div key={k} className="pt-4 pr-4">
                  <dt className="t-small">{k}</dt>
                  <dd className="mt-1 text-[15px] font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>{v}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="surface p-6 sm:p-8 lg:p-10">
              <h3 className="t-h3 mb-6" style={{ color: 'var(--text-primary)' }}>Envía tu solicitud</h3>
              {sent ?
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <CheckCircle className="w-14 h-14 text-[#16A34A]" />
                  <p className="mt-4 t-h3" style={{ color: 'var(--text-primary)' }}>Recibimos tu solicitud</p>
                  <p className="mt-2 max-w-sm" style={{ color: 'var(--text-secondary)' }}>
                    Gracias por tu interés en Junquito Gas. Nuestro equipo de Recursos Humanos revisará tu CV y te contactará si tu perfil encaja con una vacante.
                  </p>
                </div> :
              <form
                action={`https://formsubmit.co/${TO_EMAIL}`}
                method="POST"
                encType="multipart/form-data"
                onSubmit={handleSubmit}
                className="space-y-5">
                <input type="hidden" name="_subject" value={`Solicitud de empleo: ${formData.posicion || 'General'} - ${formData.nombre}`} />
                <input type="hidden" name="_cc" value={CC_EMAILS.join(',')} />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_next" ref={nextRef} defaultValue="https://junquitogas.com/?cv=enviado#carreras" />
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="nombre"
                      className={labelClass}
                      style={{
                        color: 'var(--text-primary)'
                      }}>
                      
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="Nombre"
                      required
                      value={formData.nombre}
                      onChange={handleChange}
                      className={inputClass}
                      style={inputStyle}
                      placeholder="Ej. Juan Pérez" />
                    
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className={labelClass}
                      style={{
                        color: 'var(--text-primary)'
                      }}>
                      
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass}
                      style={inputStyle}
                      placeholder="ejemplo@correo.com" />
                    
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="telefono"
                      className={labelClass}
                      style={{
                        color: 'var(--text-primary)'
                      }}>
                      
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      pattern={PHONE_PATTERN}
                      title={PHONE_TITLE}
                      id="telefono"
                      name="Telefono"
                      required
                      value={formData.telefono}
                      onChange={handleChange}
                      className={inputClass}
                      style={inputStyle}
                      placeholder="(809) 000-0000" />
                    
                  </div>
                  <div>
                    <label
                      htmlFor="posicion"
                      className={labelClass}
                      style={{
                        color: 'var(--text-primary)'
                      }}>
                      
                      Posición deseada *
                    </label>
                    <select
                      id="posicion"
                      name="Posicion"
                      required
                      value={formData.posicion}
                      onChange={handleChange}
                      className={inputClass}
                      style={inputStyle}>
                      
                      <option value="" disabled>
                        Seleccione una posición
                      </option>
                      {positions.map((pos) =>
                      <option key={pos} value={pos}>
                          {pos}
                        </option>
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mensaje"
                    className={labelClass}
                    style={{
                      color: 'var(--text-primary)'
                    }}>
                    
                    Mensaje o carta de presentación
                  </label>
                  <textarea
                    id="mensaje"
                      name="Mensaje"
                    rows={4}
                    value={formData.mensaje}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                    style={inputStyle}
                    placeholder="Cuéntanos sobre tu experiencia y por qué quieres unirte a nuestro equipo..." />
                  
                </div>

                <div>
                  <label htmlFor="cv" className={labelClass} style={{ color: 'var(--text-primary)' }}>
                    Tu CV u hoja de vida *
                  </label>
                  <label
                    htmlFor="cv"
                    className="flex items-center gap-3 rounded-sm border border-dashed px-4 py-4 cursor-pointer transition-colors hover:border-[var(--text-primary)]"
                    style={{ borderColor: 'var(--border-color-strong)', backgroundColor: 'var(--input-bg)' }}>
                    <FileText className="w-6 h-6 flex-shrink-0" style={{ color: ACCENT }} />
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                        {cvName || 'Seleccionar archivo'}
                      </span>
                      <span className="block text-xs" style={{ color: 'var(--text-muted)' }}>PDF, Word o foto · máximo {MAX_CV_MB} MB</span>
                    </span>
                  </label>
                  <input
                    ref={cvRef}
                    type="file"
                    id="cv"
                    name="attachment"
                    accept=".pdf,.doc,.docx,image/*"
                    onChange={handleCv}
                    className="sr-only" />
                </div>

                {error &&
                <p className="flex items-start gap-2 text-sm font-semibold text-[#EC2424]">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
                  </p>
                }

                <div className="pt-2">
                  <button type="submit" disabled={sending} className="btn-primary w-full sm:w-auto">
                    {sending ? 'Enviando…' : 'Enviar solicitud'}
                    <Send className="w-4 h-4" />
                  </button>
                  <p className="mt-4 text-xs" style={{ color: 'var(--text-muted)' }}>
                    Al enviar, se te pedirá confirmar que no eres un robot. Tus datos se usan solo para evaluar tu candidatura. Ver la <a href="/privacidad" target="_blank" className="underline underline-offset-2">Política de privacidad</a>.
                  </p>
                </div>
              </form>
              }
          </div>
        </div>
      </div>
    </section>);

}