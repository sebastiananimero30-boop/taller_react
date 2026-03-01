const Home = () => {
  return (
    <div className="home-background">
      <div className="home-content">
        <h1 className="home-title">Bienvenidos a Yamaha Store</h1>
        <p className="home-subtitle">Tu destino para las mejores motocicletas deportivas</p>
        
        <div className="home-phrases">
          <div className="phrase-card">
            <h3> Calidad Premium</h3>
            <p>Ofrecemos motocicletas de la mejor marca de ingeniería japonesa</p>
          </div>
          <div className="phrase-card">
            <h3> Alto Rendimiento</h3>
            <p>Tecnología avanzada combinada con diseño aerodinámico</p>
          </div>
          <div className="phrase-card">
            <h3> Confiabilidad</h3>
            <p>Garantía y servicio técnico de clase mundial</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home