import './App.css'

function App() {
  return (
    <>
      <nav className="navigatie">
        <div className="nav-container">
          <a className="logo" href="#home">
            QE
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">Over mij</a>
            <a href="#projecten">Projecten</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>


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
              <p>Ik ben Kelvin, een software developer in opleiding met interesse in het bouwen van websites en applicaties.</p>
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
              <h2>project 1</h2>
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ducimus repudiandae illo fuga reprehenderit nisi soluta. Beatae laborum iure harum iste voluptates asperiores! Molestias quo velit possimus? Perferendis minima nostrum incidunt.</p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="portfolio-card project-card">
              <h2>project2</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus quam autem enim maiores vitae, corporis soluta eius necessitatibus quis eveniet sapiente distinctio, eum, commodi cum. Molestiae quia reprehenderit soluta modi!</p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="portfolio-card project-card">
              <h2>project 3</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo perferendis et ipsum ut. Quaerat quam doloremque dolore nihil, sint aut aspernatur numquam placeat quasi culpa recusandae provident alias harum voluptatem.</p>
            </div>
          </div>
        </div>

        {/* Werkervaring en opleidingen */}
        <div className="row g-3 mt-4">
          <div className="col-12 col-md-6">
            <div className="portfolio-card text-center">
              <h2>Werkervaring</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Minima porro quasi illum, obcaecati reprehenderit velit officiis officia blanditiis nemo laudantium necessitatibus eius, cum quibusdam hic maiores, possimus corporis accusamus ad?</p>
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
          <div className="col-12 col-md-3">
            <div className="portfolio-card text-center">
              <h2>Skills</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat nesciunt, voluptate repellat temporibus dolores eaque doloremque quae, excepturi error atque, asperiores praesentium esse quasi tenetur minus incidunt repudiandae ipsa enim?</p>
            </div>
          </div>

          <div className="col-12 col-md-9">
            <div className="portfolio-card text-center">
              <h2>ssss</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus amet possimus soluta repudiandae aspernatur ratione debitis reiciendis ea totam accusantium excepturi omnis a deserunt maiores, pariatur placeat suscipit provident blanditiis!</p>
            </div>
          </div>
        </div>

        <div className="row g-3 mt-4 justify-content-center">
          <div className="col-12">
            <div className="portfolio-card text-center">
              <h2>Contact</h2>
              <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Similique placeat ipsum ad quibusdam? Voluptatibus optio eius, non molestias nihil dolorem illum dolore doloremque magni repellat temporibus eveniet, deleniti, recusandae alias?</p>

            </div>
          </div>

        </div>
      </div>

      <footer className="footer" id="contact">
        <h3>Kelvin Filliang</h3>

        <p>Leerling software developer</p>

        <div className="footer-links">
          <a href="https://github.com/">GitHub</a>
          <a href="https://linkedin.com/">LinkedIn</a>
          <a href="mailto:jouw@email.nl">E-mail</a>
        </div>

        <hr />

        <p className="copyright">
          © {new Date().getFullYear()} Kelvin Filliang
        </p>
      </footer>

    </>

  )
}

export default App
