import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className='container myNavbar'>
      <nav className="navbar navbar-expand-lg ">
        <div className="container-fluid">
          <Link className="navbar-brand animate__animated animate__slideInLeft" to="/">Akarsh Bendigeri</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 animate__animated animate__slideInDown ">
              {/* <li className="nav-item"><span><Link to="/#experience">Experience</Link></span></li> */}
              <li className="nav-item"
                onClick={() => {
                  const anchor = document.querySelector('#experience')
                  anchor.scrollIntoView({ behavior: 'smooth' })
                }}><span>Experience</span></li>
              <li className="nav-item"
                onClick={() => {
                  const anchor = document.querySelector('#skills')
                  anchor.scrollIntoView({ behavior: 'smooth' })
                }}><span>Skills</span></li>
              <li className="nav-item" style={{ marginRight: "0px" }}
                onClick={() => {
                  const anchor = document.querySelector('#mystory')
                  anchor.scrollIntoView({ behavior: 'smooth' })
                }}><span>My Story</span></li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar