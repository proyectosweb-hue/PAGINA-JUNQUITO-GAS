import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import { Footer } from '../components/Footer';
import { BlurBg, YELLOW } from '../components/brand';

const UPDATED = '4 de diciembre de 2026';
const EMAIL = 'info@junquitogas.com';
const PHONE_TXT = '809-247-2104';
const ADDRESS = 'Av. Presidente Antonio Guzmán Fernández, Santiago de los Caballeros, República Dominicana';

type Section = { title: string; body: React.ReactNode };

function LegalLayout({ kicker, title, intro, sections }: { kicker: string; title: string; intro: React.ReactNode; sections: Section[] }) {
  return (
    <div className="min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="relative pt-20 sm:pt-28 text-white overflow-hidden" style={{ backgroundColor: 'var(--panel-dark)' }}>
        <BlurBg src="/estacion-burende.webp" position="50% 50%" />
        <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-4xl pt-5 sm:pt-10 pb-12 sm:pb-16">
          <Link to="/" className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-white/70 transition-colors hover:text-[#FCEE02]">
            <ArrowLeft className="w-4 h-4" /> Volver al inicio
          </Link>
          <span className="mt-6 sm:mt-8 flex items-center gap-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white/80">
            <span className="w-10 sm:w-14 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: YELLOW }} />
            {kicker}
          </span>
          <h1 className="mt-4 sm:mt-5 text-[2.1rem] sm:text-5xl font-black tracking-tight leading-[1.05]">{title}</h1>
          <p className="mt-3 text-sm text-white/60">Última actualización: {UPDATED}</p>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-4xl py-10 sm:py-16">
        <div className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{intro}</div>

        <nav className="mt-8 rounded-2xl border p-5 sm:p-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }} aria-label="Contenido">
          <p className="text-xs font-bold uppercase tracking-[0.18em] mb-3" style={{ color: 'var(--text-muted)' }}>Contenido</p>
          <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm font-semibold">
            {sections.map((s, i) => (
              <li key={s.title}>
                <a href={`#s${i + 1}`} className="hover:underline underline-offset-4" style={{ color: 'var(--text-primary)' }}>
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 space-y-9">
          {sections.map((s, i) => (
            <section key={s.title} id={`s${i + 1}`}>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight mb-3" style={{ color: 'var(--text-primary)' }}>
                {i + 1}. {s.title}
              </h2>
              <div className="legal-body space-y-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{s.body}</div>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl p-6 sm:p-7 text-white" style={{ backgroundColor: 'var(--panel-dark)' }}>
          <p className="text-lg font-black">¿Preguntas sobre este documento?</p>
          <p className="mt-1 text-sm text-white/70">Escríbenos o llámanos y te respondemos.</p>
          <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:gap-6 text-sm font-bold">
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 hover:text-[#FCEE02]"><Mail className="w-4 h-4" style={{ color: YELLOW }} /> {EMAIL}</a>
            <a href="tel:+18092472104" className="inline-flex items-center gap-2 hover:text-[#FCEE02]"><Phone className="w-4 h-4" style={{ color: YELLOW }} /> {PHONE_TXT}</a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

const ul = (items: React.ReactNode[]) => (
  <ul className="list-disc pl-5 space-y-1.5">
    {items.map((it, i) => <li key={i}>{it}</li>)}
  </ul>
);
const b = (t: string) => <strong style={{ color: 'var(--text-primary)' }}>{t}</strong>;

export function PrivacidadPage() {
  return (
    <LegalLayout
      kicker="Tus datos"
      title="Política de privacidad"
      intro={
        <p>
          En Junquito Gas cuidamos los datos que nos compartes en este sitio. Aquí explicamos qué datos recogemos, para qué los
          usamos, con quién los compartimos y cómo puedes pedir que los corrijamos o los borremos, conforme a la Ley No. 172-13
          sobre Protección de Datos de Carácter Personal de la República Dominicana.
        </p>
      }
      sections={[
        {
          title: 'Quién es responsable de tus datos',
          body: (
            <p>
              Junquito Gas, S.R.L. (RNC 1-30-16152-6), con domicilio en {ADDRESS}. Puedes contactarnos en {b(EMAIL)} o al {b(PHONE_TXT)}.
            </p>
          )
        },
        {
          title: 'Qué datos recogemos',
          body: (
            <>
              <p>Solo los que tú escribes en nuestros formularios:</p>
              {ul([
                <>{b('Solicitud de tanque:')} nombre, apellido, teléfono, correo, provincia, municipio, sector, calle, punto de referencia y, si pulsas “Usar mi ubicación”, las coordenadas de ese lugar.</>,
                <>{b('Solicitud de crédito comercial:')} datos de la empresa (nombre, RNC, dirección, teléfono, correo, actividad), datos del propietario (nombre, cédula, teléfono, dirección), condiciones de pago, consumo estimado y referencias bancarias y comerciales.</>,
                <>{b('Trabaja con nosotros:')} nombre, correo, teléfono, puesto deseado, mensaje y el CV que adjuntes.</>,
                <>{b('WhatsApp, teléfono o correo:')} lo que nos escribas cuando nos contactas por esos medios.</>
              ])}
              <p>
                No usamos cookies de publicidad. Para saber cuántas personas visitan el sitio usamos Vercel Web Analytics, que
                cuenta las visitas de forma anónima y sin cookies. El sitio también guarda en tu navegador si prefieres el modo
                claro u oscuro.
              </p>
            </>
          )
        },
        {
          title: 'Para qué usamos tus datos',
          body: ul([
            'Atender tu solicitud: contactarte, cotizar, coordinar la instalación del tanque y la entrega.',
            'Evaluar la solicitud de crédito comercial de tu empresa.',
            'Responder tus preguntas y darte seguimiento como cliente.',
            'Evaluar tu candidatura si nos envías tu CV.',
            'Cumplir con obligaciones legales, fiscales y contables.'
          ])
        },
        {
          title: 'Base para usarlos',
          body: (
            <p>
              Usamos tus datos porque tú nos los das al enviar un formulario o al contactarnos, con el fin de que atendamos lo que
              nos pides. No los usamos para otros fines sin avisarte, y no los vendemos ni los alquilamos.
            </p>
          )
        },
        {
          title: 'Con quién los compartimos',
          body: (
            <>
              <p>Solo con quienes nos ayudan a darte el servicio:</p>
              {ul([
                <>{b('EmailJS:')} servicio que lleva el contenido de los formularios de solicitud a nuestro correo.</>,
                <>{b('FormSubmit:')} servicio que lleva a nuestro equipo de Recursos Humanos el formulario de empleo y el CV que adjuntes.</>,
                <>{b('Vercel:')} empresa que aloja este sitio web y cuenta las visitas de forma anónima.</>,
                <>{b('Buscador de sectores (Photon / OpenStreetMap):')} recibe solo el texto que escribes en “Sector o barrio” para sugerirte nombres; no recibe tus otros datos.</>,
                <>{b('WhatsApp y Google Maps:')} cuando tú decides abrir un enlace hacia ellos.</>,
                'Autoridades, cuando la ley lo exija.'
              ])}
              <p>Algunos de estos proveedores procesan la información fuera de la República Dominicana.</p>
            </>
          )
        },
        {
          title: 'Cuánto tiempo los guardamos',
          body: (
            <p>
              El tiempo necesario para atender tu solicitud y mantener la relación comercial, y después el que exijan las leyes
              fiscales y contables. Los datos de candidatos se guardan mientras haya procesos de selección abiertos para el puesto.
            </p>
          )
        },
        {
          title: 'Tus derechos',
          body: (
            <>
              <p>
                Puedes pedirnos en cualquier momento {b('acceder')} a tus datos, {b('corregirlos')} si están mal,{' '}
                {b('borrarlos')} cuando ya no sean necesarios u {b('oponerte')} a que los usemos.
              </p>
              <p>
                Escríbenos a {b(EMAIL)} con tu nombre, lo que pides y un teléfono o correo de contacto. Para proteger tus datos
                podemos pedirte que confirmes tu identidad.
              </p>
            </>
          )
        },
        {
          title: 'Cómo protegemos tus datos',
          body: (
            <p>
              El sitio funciona con conexión segura (HTTPS) y solo el personal que atiende las solicitudes tiene acceso a ellas.
              Ningún sistema es 100 % seguro, pero tomamos medidas razonables para evitar pérdidas o accesos no autorizados.
            </p>
          )
        },
        {
          title: 'Menores de edad',
          body: <p>Nuestros servicios están dirigidos a personas mayores de edad. No recogemos a sabiendas datos de menores.</p>
        },
        {
          title: 'Cambios a esta política',
          body: (
            <p>
              Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha de actualización.
            </p>
          )
        }
      ]}
    />
  );
}

export function TerminosPage() {
  return (
    <LegalLayout
      kicker="Uso del sitio"
      title="Términos de servicio"
      intro={
        <p>
          Estos términos aplican al uso de junquitogas.com. Al usar el sitio o enviar un formulario aceptas estas condiciones. Si
          no estás de acuerdo, te pedimos no usar el sitio.
        </p>
      }
      sections={[
        {
          title: 'Quiénes somos',
          body: (
            <p>
              Junquito Gas, S.R.L. (RNC 1-30-16152-6) comercializa GLP, gasolina y gasoil en la República Dominicana, con domicilio en {ADDRESS}.
            </p>
          )
        },
        {
          title: 'Precios',
          body: (
            <p>
              Los precios publicados son los oficiales por galón que fija cada semana el Ministerio de Industria, Comercio y
              Mipymes (MICM). Son informativos y pueden cambiar sin aviso cuando el MICM publique nuevos precios. El precio que
              aplica es el vigente el día de la compra o la entrega.
            </p>
          )
        },
        {
          title: 'Solicitudes y pedidos',
          body: ul([
            'Enviar un formulario o escribirnos por WhatsApp no es todavía un pedido confirmado. Te contactamos para confirmar cantidad, precio, fecha y lugar.',
            'La instalación de un tanque depende de que el lugar cumpla las condiciones de seguridad necesarias.',
            'Las fechas de entrega dependen de la zona y la disponibilidad, y te las confirmamos al coordinar.',
            'Debes darnos datos reales y completos. Si un dato está mal, la entrega o la instalación puede retrasarse.'
          ])
        },
        {
          title: 'Crédito comercial',
          body: (
            <p>
              La solicitud de crédito está sujeta a evaluación y aprobación de Junquito Gas. Enviarla no garantiza que se apruebe.
              Si se aprueba, las condiciones (monto, plazo y forma de pago) se acuerdan por escrito aparte.
            </p>
          )
        },
        {
          title: 'Seguridad con el GLP',
          body: (
            <p>
              Los consejos de seguridad del sitio son orientativos. Ante olor a gas o una posible fuga, sigue esas indicaciones y
              llámanos de inmediato, o llama al 911 si hay peligro.
            </p>
          )
        },
        {
          title: 'Uso correcto del sitio',
          body: ul([
            'No envíes datos de otras personas sin su permiso.',
            'No uses los formularios para enviar información falsa, spam o contenido ofensivo.',
            'No intentes dañar el sitio ni acceder a partes no públicas.'
          ])
        },
        {
          title: 'Contenido y marca',
          body: (
            <p>
              El nombre, el logo, las fotos y los textos de Junquito Gas pertenecen a Junquito Gas. No puedes copiarlos ni usarlos
              con fines comerciales sin nuestra autorización por escrito.
            </p>
          )
        },
        {
          title: 'Enlaces a otros sitios',
          body: (
            <p>
              El sitio tiene enlaces a WhatsApp, Google Maps, redes sociales y al aviso oficial de precios del MICM. Esos sitios
              tienen sus propias condiciones, y no somos responsables de su contenido.
            </p>
          )
        },
        {
          title: 'Responsabilidad',
          body: (
            <p>
              Hacemos lo posible para que la información del sitio esté correcta y al día, pero puede tener errores o quedar
              desactualizada. El sitio puede dejar de estar disponible por mantenimiento o fallas técnicas.
            </p>
          )
        },
        {
          title: 'Datos personales',
          body: (
            <p>
              El uso de tus datos se explica en nuestra <Link to="/privacidad" className="font-bold underline underline-offset-4" style={{ color: 'var(--text-primary)' }}>Política de privacidad</Link>.
            </p>
          )
        },
        {
          title: 'Cambios y ley aplicable',
          body: (
            <p>
              Podemos actualizar estos términos y publicaremos la nueva versión en esta página. Estos términos se rigen por las
              leyes de la República Dominicana.
            </p>
          )
        }
      ]}
    />
  );
}
