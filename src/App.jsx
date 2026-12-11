import './App.css'

function App() {
  return (
    <>
      <div className="container">

        {/* Header */}
        <div className="row g-3">
          <div className="col-12 col-md-7">
            <div className="portfolio-card">
              <p className="naam">Kelvin Filliang</p>
              <p className="ondertitel">Leerling software developer</p>
            </div>
          </div>

          <div className="col-12 col-md-5">
            <div className="portfolio-card text-center">
              <p className="portfolio-titel">Portfolio</p>
            </div>
          </div>
        </div>

        {/* About me */}
        <div className="row g-3 mt-4">
          <div className="col-12">
            <div className="portfolio-card text-center">
              <h2>About me</h2>
              <p>Hallo ik ben Kelvin Filliang ik ben</p>
            </div>
          </div>
        </div>

        {/* Projecten titel */}
        <div className="row mt-4">
          <div className="col-12 text-center">
            <h2>Projecten</h2>
          </div>
        </div>

        {/* Projecten */}
        <div className="row g-3">
          <div className="col-12 col-md-4">
            <div className="portfolio-card project-card">
              <p>Project 1</p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="portfolio-card project-card">
              <p>Project 2</p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="portfolio-card project-card">
              <p>Project 3</p>
            </div>
          </div>
        </div>

        {/* Werkervaring */}
        <div className="row g-3 mt-4">
          <div className="col-12 col-md-6">
            <div className="portfolio-card text-center">
              <h2>Werkervaring</h2>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="portfolio-card text-center">
              <h3>Drukkerij Mooi</h3>
              <p>2025-2026 stage</p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="row g-3 mt-4 justify-content-center">
          <div className="col-12 col-md-2">
            <div className="portfolio-card text-center">
              <h2>Skills</h2>
            </div>
          </div>

          <div className="col-12 col-md-8">
            <div className="portfolio-card text-center">
              <p>dddd</p>
            </div>
          </div>
        </div>

      </div>
    </>

  )
}

export default App
