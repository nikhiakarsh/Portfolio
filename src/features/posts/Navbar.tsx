import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string): void => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <div className='container myNavbar'>
      <nav className="navbar navbar-expand-lg ">
        <div className="container-fluid">
          <Link className="navbar-brand animate__animated animate__slideInLeft" to="/">Akarsh Bendigeri</Link>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbarSupportedContent"
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
            onClick={() => {
              setIsMenuOpen((isOpen) => !isOpen);
            }}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`collapse navbar-collapse${isMenuOpen ? " show" : ""}`} id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 animate__animated animate__slideInDown ">
              {/* <li className="nav-item"><span><Link to="/#experience">Experience</Link></span></li> */}
              <li className="nav-item" onClick={() => {
                scrollToSection("experience");
              }}><span>Experience</span></li>
              <li className="nav-item" onClick={() => {
                scrollToSection("skills");
              }}><span>Skills</span></li>
              <li className="nav-item" style={{ marginRight: "0px" }} onClick={() => {
                scrollToSection("mystory");
              }}><span>My Story</span></li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar