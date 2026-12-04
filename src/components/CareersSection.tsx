import React, { useState, Component } from 'react';
import {
  Briefcase,
  FileText,
  Mail,
  Send,
  User,
  Phone,
  MessageSquare } from
'lucide-react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { DARK, RED, YELLOW, SectionHeading, BlurBg, ON_DARK } from './brand';
const targetEmails = [
'asistenciagestionhumana@grector.com',
'gestionhumana@grector.com',
'gerentegestionhumana@grector.com',
'rrhh@grector.com'];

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
      [id]: value
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Solicitud de Empleo - ${formData.posicion || 'General'} - ${formData.nombre}`
    );
    const body = encodeURIComponent(`Nombre: ${formData.nombre}
Email: ${formData.email}
Teléfono: ${formData.telefono}
Posición Deseada: ${formData.posicion}

Mensaje/Carta de Presentación:
${formData.mensaje}

[POR FAVOR ADJUNTE SU CV/HOJA DE VIDA A ESTE CORREO ANTES DE ENVIAR]`);
    const mailtoLink = `mailto:${targetEmails.join(',')}?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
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
              

              <form onSubmit={handleSubmit} className="space-y-6">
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
                      id="telefono"
                      required
                      value={formData.telefono}
                      onChange={handleChange}
                      className={inputClass}
                      style={inputStyle}
                      placeholder="(000) 000-0000" />
                    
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
                    rows={4}
                    value={formData.mensaje}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                    style={inputStyle}
                    placeholder="Cuéntanos sobre tu experiencia y por qué quieres unirte a nuestro equipo..." />
                  
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 text-white font-black uppercase tracking-wider rounded-xl flex items-center justify-center gap-3 group transition-transform duration-300 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: RED,
                      boxShadow: '0 16px 32px -14px rgba(236,36,36,0.8)'
                    }}>
                    
                    <FileText className="w-5 h-5" />
                    Preparar Correo con CV
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                  <p
                    className="mt-4 text-sm flex items-start gap-2"
                    style={{
                      color: 'var(--text-muted)'
                    }}>
                    
                    <span
                      className="font-bold"
                      style={{
                        color: ACCENT
                      }}>
                      
                      Nota:
                    </span>{' '}
                    Al hacer clic en el botón, se abrirá su cliente de correo
                    predeterminado.
                    <strong
                      style={{
                        color: 'var(--text-primary)'
                      }}>
                      
                      {' '}
                      Por favor, no olvide adjuntar su CV/hoja de vida al correo
                      antes de enviarlo.
                    </strong>
                  </p>
                  <p className="mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                    Tus datos se usan solo para evaluar tu candidatura. Ver la <a href="/privacidad" target="_blank" className="underline underline-offset-2">Política de privacidad</a>.
                  </p>
                </div>
              </form>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>);

}