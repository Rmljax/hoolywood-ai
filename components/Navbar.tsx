import LoginModal from "./modals/LoginModal";

export default function Navbar() {
  return (
    <nav>
      <a href="#">
        <img src="assets/logo-dark.png" alt="" className="nav__logo" />
      </a>
      <div className="nav__links">
        <a href="#" className="nav__link">
          About
        </a>
        <a href="#" className="nav__link">
          Features
        </a>
        <a href="#" className="nav__link">
          How it works
        </a>
        <a href="#" className="nav__link">
          Privacy policy
        </a>
      </div>
      <LoginModal />
    </nav>
  );
}
