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

const ACCENT = '#FB900D';
const inputStyle = {
  backgroundColor: 'var(--input-bg)',
  borderColor: 'var(--border-color)',
  color: 'var(--text-primary)'
};
const inputClass =
'w-full px-4 py-3 border focus:outline-none focus:border-[#FB900D] focus:ring-2 focus:ring-[#FB900D]/25 transition-all rounded-xl';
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
  const labelClass =
  'text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-2';
  return (
    <section
      className="relative py-14 sm:py-28 transition-colors duration-300"
      style={{
        backgroundColor: DARK
      }}>
      <BlurBg src="/equipo-junquito.webp" position="50% 40%" />
      
      <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-screen-2xl">
        <AnimateOnScroll>
          <div style={ON_DARK}>
          <SectionHeading
            kicker="Únete al equipo"
            title="Trabaja con"
            accent="nosotros"
            description="Buscamos talento comprometido con la excelencia y el servicio. Envíanos tu CV y forma parte de la familia Junquito Gas." />
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-6 lg:gap-8 items-stretch">
          <AnimateOnScroll direction="left" className="h-full">
            <div className="h-full rounded-2xl overflow-hidden flex flex-col" style={{ backgroundColor: DARK }}>
              <div className="relative flex-1 min-h-[320px]">
                <img
                  src="/equipo-junquito.webp"
                  alt="Equipo de Junquito Gas en la estación Herradura Gas"
                  width={1080}
                  height={1350}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-[50%_60%]" />
                
              </div>
              <div className="relative p-6 sm:p-7 text-white">
                <span className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: YELLOW }} />
                <p className="text-xl sm:text-2xl font-black leading-tight">Forma parte de nuestra familia</p>
                <p className="mt-2 text-sm text-white/70">
                  Operadores, técnicos, choferes y personal administrativo en nuestras estaciones.
                </p>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll direction="up" className="h-full">
            <div
              className="h-full rounded-2xl p-7 sm:p-9 border"
              style={{
                backgroundColor: 'var(--card-bg)',
                borderColor: 'var(--border-color)'
              }}>
              

              {sent ?
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <CheckCircle className="w-14 h-14 text-[#16A34A]" />
                  <p className="mt-4 text-2xl font-black" style={{ color: 'var(--text-primary)' }}>¡Recibimos tu solicitud!</p>
                  <p className="mt-2 max-w-sm" style={{ color: 'var(--text-secondary)' }}>
                    Gracias por tu interés en Junquito Gas. Nuestro equipo de Recursos Humanos revisará tu CV y te contactará si tu perfil encaja con una vacante.
                  </p>
                </div> :
              <form
                action={`https://formsubmit.co/${TO_EMAIL}`}
                method="POST"
                encType="multipart/form-data"
                onSubmit={handleSubmit}
                className="space-y-6">
                <input type="hidden" name="_subject" value={`Solicitud de empleo: ${formData.posicion || 'General'} - ${formData.nombre}`} />
                <input type="hidden" name="_cc" value={CC_EMAILS.join(',')} />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_next" ref={nextRef} defaultValue="https://junquitogas.com/?cv=enviado#carreras" />
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="nombre"
                      className={labelClass}
                      style={{
                        color: 'var(--text-primary)'
                      }}>
                      
                      <User
                        className="w-4 h-4"
                        style={{
                          color: ACCENT
                        }} />
                      
                      Nombre Completo *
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
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className={labelClass}
                      style={{
                        color: 'var(--text-primary)'
                      }}>
                      
                      <Mail
                        className="w-4 h-4"
                        style={{
                          color: ACCENT
                        }} />
                      
                      Correo Electrónico *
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="telefono"
                      className={labelClass}
                      style={{
                        color: 'var(--text-primary)'
                      }}>
                      
                      <Phone
                        className="w-4 h-4"
                        style={{
                          color: ACCENT
                        }} />
                      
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
                  <div className="space-y-2">
                    <label
                      htmlFor="posicion"
                      className={labelClass}
                      style={{
                        color: 'var(--text-primary)'
                      }}>
                      
                      <Briefcase
                        className="w-4 h-4"
                        style={{
                          color: ACCENT
                        }} />
                      
                      Posición Deseada *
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

                <div className="space-y-2">
                  <label
                    htmlFor="mensaje"
                    className={labelClass}
                    style={{
                      color: 'var(--text-primary)'
                    }}>
                    
                    <MessageSquare
                      className="w-4 h-4"
                      style={{
                        color: ACCENT
                      }} />
                    
                    Mensaje / Carta de Presentación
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

                <div className="space-y-2">
                  <label htmlFor="cv" className={labelClass} style={{ color: 'var(--text-primary)' }}>
                    <Paperclip className="w-4 h-4" style={{ color: ACCENT }} />
                    Tu CV / hoja de vida *
                  </label>
                  <label
                    htmlFor="cv"
                    className="flex items-center gap-3 rounded-xl border-2 border-dashed px-4 py-4 cursor-pointer transition-colors hover:border-[#FB900D]"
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
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full sm:w-auto px-8 py-4 text-white font-black uppercase tracking-wider rounded-xl flex items-center justify-center gap-3 group transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-70"
                    style={{
                      backgroundColor: RED,
                      boxShadow: '0 16px 32px -14px rgba(236,36,36,0.8)'
                    }}>
                    {sending ? 'Enviando…' : 'Enviar solicitud'}
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                  <p className="mt-4 text-xs" style={{ color: 'var(--text-muted)' }}>
                    Al enviar, se te pedirá confirmar que no eres un robot. Tus datos se usan solo para evaluar tu candidatura. Ver la <a href="/privacidad" target="_blank" className="underline underline-offset-2">Política de privacidad</a>.
                  </p>
                </div>
              </form>
              }
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>);

}