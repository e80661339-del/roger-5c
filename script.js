const { useState, useMemo, useEffect } = React;

const PROYECTOS = [
  {
    id: 1,
    titulo: "Finanzas Cloud Pro",
    categoria: "Fintech",
    destacado: true,
    descripcion: "Plataforma de análisis financiero en tiempo real con paneles interactivos y alertas automatizadas.",
    detalles: "Desarrollamos una arquitectura escalable capaz de procesar más de 50,000 transacciones por minuto con latencia inferior a 120 ms.",
    metricas: "+42% retención de usuarios",
    stack: ["React", "Tailwind CSS", "Node.js", "PostgreSQL"],
    imagen: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    titulo: "EcoMarket Store",
    categoria: "E-Commerce",
    destacado: true,
    descripcion: "Tienda en línea sostenible con buscador instantáneo, recomendaciones inteligentes y checkout en un paso.",
    detalles: "Rediseñamos la experiencia móvil desde cero, logrando reducir el abandono de carrito en un 31% durante los primeros tres meses.",
    metricas: "+65% conversión móvil",
    stack: ["Next.js", "Tailwind CSS", "Stripe"],
    imagen: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    titulo: "MediConnect Portal",
    categoria: "Salud",
    destacado: false,
    descripcion: "Sistema de telemedicina y gestión de expedientes clínicos con cifrado de extremo a extremo.",
    detalles: "Integramos videollamadas WebRTC, agenda sincronizada y recetas digitales verificables para clínicas regionales.",
    metricas: "18,000+ consultas mensuales",
    stack: ["React", "TypeScript", "WebRTC"],
    imagen: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    titulo: "LogiTrack Fleet",
    categoria: "Logística",
    destacado: false,
    descripcion: "Monitoreo satelital de flotas y optimización dinámica de rutas de entrega urbana.",
    detalles: "Panel de control operativo con mapas en vivo y predicción de tiempos de llegada basada en tráfico histórico.",
    metricas: "-24% costo de combustible",
    stack: ["Vue 3", "Tailwind CSS", "Mapbox"],
    imagen: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    titulo: "EduSpark Campus",
    categoria: "Educación",
    destacado: true,
    descripcion: "Aula virtual interactiva con laboratorios de código en el navegador y seguimiento por competencias.",
    detalles: "Permite a estudiantes ejecutar ejercicios prácticos sin instalar software local y recibir retroalimentación automática.",
    metricas: "94% tasa de finalización",
    stack: ["React", "Tailwind CSS", "Docker"],
    imagen: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    titulo: "SolarGrid Monitor",
    categoria: "Energía",
    destacado: false,
    descripcion: "Telemetría para parques solares residenciales e industriales con pronóstico de generación.",
    detalles: "Visualización clara del ahorro energético diario y detección temprana de anomalías en inversores.",
    metricas: "99.9% disponibilidad",
    stack: ["React", "D3.js", "Tailwind CSS"],
    imagen: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
  },
];

const CATEGORIAS = ["Todas", "Fintech", "E-Commerce", "Salud", "Logística", "Educación", "Energía"];

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("Todas");
  const [soloDestacados, setSoloDestacados] = useState(false);
  const [proyectoSeleccionado, setProyectoSeleccionado] = useState(null);

  // Estado del formulario de contacto
  const [formData, setFormData] = useState({ nombre: "", email: "", mensaje: "" });
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  // Sincronizar clase dark en <html>
  useEffect(() => {
    const rootHtml = document.documentElement;
    if (darkMode) {
      rootHtml.classList.add("dark");
    } else {
      rootHtml.classList.remove("dark");
    }
  }, [darkMode]);

  // Cerrar modal con Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setProyectoSeleccionado(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filtrado de proyectos con useMemo
  const proyectosFiltrados = useMemo(() => {
    return PROYECTOS.filter((proyecto) => {
      const coincideCategoria =
        categoriaActiva === "Todas" || proyecto.categoria === categoriaActiva;
      const coincideDestacado = !soloDestacados || proyecto.destacado;
      const texto = busqueda.toLowerCase().trim();
      const coincideBusqueda =
        !texto ||
        proyecto.titulo.toLowerCase().includes(texto) ||
        proyecto.descripcion.toLowerCase().includes(texto) ||
        proyecto.stack.some((tech) => tech.toLowerCase().includes(texto));

      return coincideCategoria && coincideDestacado && coincideBusqueda;
    });
  }, [busqueda, categoriaActiva, soloDestacados]);

  const validarFormulario = () => {
    const nuevosErrores = {};
    if (!formData.nombre.trim() || formData.nombre.trim().length < 2) {
      nuevosErrores.nombre = "Ingresa un nombre válido (mínimo 2 caracteres).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      nuevosErrores.email = "Ingresa un correo electrónico válido.";
    }
    if (!formData.mensaje.trim() || formData.mensaje.trim().length < 15) {
      nuevosErrores.mensaje = "El mensaje debe tener al menos 15 caracteres.";
    }
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validarFormulario()) {
      setEnviado(true);
      setFormData({ nombre: "", email: "", mensaje: "" });
      setTimeout(() => setEnviado(false), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      {/* Barra de Navegación */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-extrabold text-xl tracking-tight">
            <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-sm">
              ND
            </span>
            <span>
              Nexo<span className="text-indigo-600 dark:text-indigo-400">Digital</span>
            </span>
          </a>

          {/* Links Escritorio */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#servicios" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Servicios
            </a>
            <a href="#portafolio" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Portafolio
            </a>
            <a href="#contacto" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Contacto
            </a>
          </nav>

          {/* Controles */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Cambiar tema"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors text-sm font-medium"
            >
              {darkMode ? "☀️ Claro" : "🌙 Oscuro"}
            </button>

            <button
              onClick={() => setMenuAbierto(!menuAbierto)}
              aria-label="Abrir menú"
              className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800"
            >
              {menuAbierto ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Menú Móvil */}
        {menuAbierto && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-3">
            <a
              href="#servicios"
              onClick={() => setMenuAbierto(false)}
              className="block py-1 text-sm font-medium hover:text-indigo-600"
            >
              Servicios
            </a>
            <a
              href="#portafolio"
              onClick={() => setMenuAbierto(false)}
              className="block py-1 text-sm font-medium hover:text-indigo-600"
            >
              Portafolio
            </a>
            <a
              href="#contacto"
              onClick={() => setMenuAbierto(false)}
              className="block py-1 text-sm font-medium hover:text-indigo-600"
            >
              Contacto
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/60 mb-6">
          Construido con React + Tailwind CSS
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
          Diseñamos productos digitales{" "}
          <span className="text-indigo-600 dark:text-indigo-400">rápidos y escalables</span>
        </h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Transformamos ideas complejas en aplicaciones web modernas con interfaces intuitivas,
          arquitectura limpia y rendimiento medible.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#portafolio"
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm transition-colors"
          >
            Explorar proyectos
          </a>
          <a
            href="#contacto"
            className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 font-semibold transition-colors"
          >
            Iniciar conversación
          </a>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-200/70 dark:border-slate-800/70">
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold">Especialidades Técnicas</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Soluciones de extremo a extremo adaptadas a cada etapa de crecimiento.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              titulo: "Desarrollo Frontend",
              desc: "Interfaces reactivas con React, Next.js y sistemas de diseño basados en Tailwind CSS.",
              icono: "⚡",
            },
            {
              titulo: "Arquitectura Cloud",
              desc: "Despliegues automatizados, APIs de baja latencia y bases de datos optimizadas.",
              icono: "☁️",
            },
            {
              titulo: "Diseño UX/UI",
              desc: "Prototipado centrado en el usuario, accesibilidad WCAG y optimización de conversión.",
              icono: "🎯",
            },
          ].map((servicio, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-xl mb-4">
                {servicio.icono}
              </div>
              <h3 className="text-lg font-bold">{servicio.titulo}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {servicio.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Portafolio Interactivo */}
      <section id="portafolio" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-200/70 dark:border-slate-800/70">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Portafolio de Proyectos</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Filtra por categoría, busca por tecnología o haz clic en una tarjeta para ver detalles.
            </p>
          </div>

          <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer select-none">
            <input
              type="checkbox"
              checked={soloDestacados}
              onChange={(e) => setSoloDestacados(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
            />
            Solo proyectos destacados
          </label>
        </div>

        {/* Barra de Búsqueda y Filtros */}
        <div className="flex flex-col lg:flex-row gap-4 justify-between mb-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaActiva(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  categoriaActiva === cat
                    ? "bg-indigo-600 text-white"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre o tecnología (ej. React)..."
            className="w-full lg:w-80 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Grid de Proyectos */}
        {proyectosFiltrados.length === 0 ? (
          <div className="text-center py-12 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800">
            <p className="text-slate-500 dark:text-slate-400">
              No se encontraron proyectos con los filtros actuales.
            </p>
            <button
              onClick={() => {
                setBusqueda("");
                setCategoriaActiva("Todas");
                setSoloDestacados(false);
              }}
              className="mt-3 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {proyectosFiltrados.map((proyecto) => (
              <article
                key={proyecto.id}
                onClick={() => setProyectoSeleccionado(proyecto)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div className="relative h-48 overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <img
                    src={proyecto.imagen}
                    alt={proyecto.titulo}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {proyecto.destacado && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-400 text-slate-950">
                      Destacado
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {proyecto.categoria}
                  </span>
                  <h3 className="mt-1 text-lg font-bold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {proyecto.titulo}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                    {proyecto.descripcion}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proyecto.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Formulario de Contacto */}
      <section id="contacto" className="max-w-3xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-200/70 dark:border-slate-800/70">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Hablemos de tu proyecto</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Completa el formulario y te responderemos en menos de 24 horas hábiles.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
        >
          {enviado && (
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-sm font-medium">
              ¡Mensaje enviado correctamente! Nos pondremos en contacto contigo pronto.
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1.5">Nombre completo</label>
            <input
              type="text"
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              placeholder="Ej. Ana Martínez"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errores.nombre && <p className="mt-1 text-xs text-rose-500">{errores.nombre}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Correo electrónico</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="ana@empresa.com"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errores.email && <p className="mt-1 text-xs text-rose-500">{errores.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Detalles del proyecto</label>
            <textarea
              rows="4"
              value={formData.mensaje}
              onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
              placeholder="Cuéntanos qué necesitas construir, plazos estimados o objetivos..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>
            {errores.mensaje && <p className="mt-1 text-xs text-rose-500">{errores.mensaje}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors"
          >
            Enviar mensaje
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} NexoDigital. Desarrollado con React y Tailwind CSS.
      </footer>

      {/* Modal de Detalles del Proyecto */}
      {proyectoSeleccionado && (
        <div
          onClick={() => setProyectoSeleccionado(null)}
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-animate max-w-lg w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl"
          >
            <img
              src={proyectoSeleccionado.imagen}
              alt={proyectoSeleccionado.titulo}
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {proyectoSeleccionado.categoria}
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {proyectoSeleccionado.metricas}
                </span>
              </div>

              <h3 className="mt-2 text-2xl font-bold">{proyectoSeleccionado.titulo}</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {proyectoSeleccionado.detalles}
              </p>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase text-slate-400 mb-2">
                  Tecnologías utilizadas
                </p>
                <div className="flex flex-wrap gap-2">
                  {proyectoSeleccionado.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setProyectoSeleccionado(null)}
                className="mt-6 w-full py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-sm font-semibold transition-colors"
              >
                Cerrar vista previa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Montar la aplicación en el DOM
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
