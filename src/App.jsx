import './App.css'

function App() {
  return (
    <div className="layout">

      {/* HEADER CON ONDA */}
      <header className="header wave-bottom">
        <div className="brand">
          <div className="logo-blob">SENA</div>
          <div>
            <h1 className="title">Centro de Gestión de Mercados, Logística y Tecnología</h1>
            <p className="subtitle">Formación profesional con impacto regional y empresarial.</p>
          </div>
        </div>

        <nav className="nav">
          <a href="#inicio">Inicio</a>
          <a href="#programas">Programas</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>

        {/* HERO CON BLOB */}
        <section id="inicio" className="hero">
          <div className="hero-text">
            <h2>Impulsamos el talento para el futuro</h2>
            <p>
              Nuestro centro forma técnicos y tecnólogos expertos en áreas claves para el desarrollo 
              del sector productivo colombiano. Con proyectos reales, infraestructura especializada y 
              el acompañamiento de instructores expertos.
            </p>
            <div className="hero-buttons">
              <a className="btn-green" href="#programas">Explorar programas</a>
              <a className="btn-outline" href="#servicios">Servicios para empresas</a>
            </div>
          </div>
          <div className="hero-blob" aria-hidden="true"></div>
        </section>

        {/* PROGRAMAS CON ICONOS Y TEXTO EXTRA */}
        <section id="programas" className="programs angled-section">
          <h3>Programas destacados</h3>
          <p className="section-text">
            Desarrollamos competencias técnicas actualizadas con las necesidades del mercado laboral. 
            Nuestros programas priorizan el aprendizaje práctico, la innovación y el trabajo colaborativo.
          </p>

          <div className="program-grid">
            <article className="program-card">
              <span className="icon">📦</span>
              <h4>Logística y Distribución</h4>
              <p>Capacitación para planear, organizar y controlar procesos logísticos de almacenamiento, transporte y distribución.</p>
            </article>

            <article className="program-card">
              <span className="icon">📊</span>
              <h4>Gestión de Mercados</h4>
              <p>Formación en análisis de mercado, estrategias comerciales, atención al cliente e investigación aplicada.</p>
            </article>

            <article className="program-card">
              <span className="icon">💻</span>
              <h4>Tecnología Aplicada</h4>
              <p>Uso de herramientas digitales, automatización de procesos y aplicaciones orientadas a la competitividad empresarial.</p>
            </article>
          </div>
        </section>

        {/* SERVICIOS CON FONDO DIAGONAL */}
        <section id="servicios" className="services diagonal-bg">
          <h3>Servicios al Sector Productivo</h3>
          <p>
            Acompañamos a empresas con asesorías, prácticas y procesos de actualización laboral, contribuyendo a mejorar la productividad.
          </p>
          <ul>
            <li>Asesorías técnicas especializadas</li>
            <li>Laboratorios y simuladores avanzados</li>
            <li>Vinculación empresa–centro para prácticas</li>
            <li>Capacitaciones cortas para empresas</li>
          </ul>
        </section>

        {/* CONTACTO CON CIRCULOS */}
        <section id="contacto" className="contact circles-bg">
          <h3>Contacto</h3>
          <p>Dirección: Carrera X #Y - Ciudad — Colombia</p>
          <p>Teléfono: (000) 000-0000 • Correo: centro@example.com</p>
          <p>Horario de atención: Lunes a Viernes de 8:00 a.m a 5:00 p.m</p>
        </section>
      </main>

      {/* FOOTER CURVO */}
      <footer className="footer curve-top">
        <p>© {new Date().getFullYear()} SENA — Centro de Gestión de Mercados, Logística y Tecnología</p>
      </footer>
    </div>
  )
}

export default App
