export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <a className="navbar-brand" href="#">Laptop Service Center</a>

      {/* HAMBURGER BUTTON */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* COLLAPSIBLE MENU */}
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <a className="nav-link" href="#services">Services</a>
          </li>

          <li className="nav-item">
            <a className="nav-link" href="#products">Store</a>
          </li>

          <li className="nav-item">
            <a className="nav-link" href="#book">Book Service</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
