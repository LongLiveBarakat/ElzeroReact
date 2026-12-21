import "./header.css";
import Navbar from "./NavBar";

function Header() {
  return (
    <header className="site-header">
      <div>
        <a className="site-logo" href="/">
          Teach Me
        </a>
      </div>

      <Navbar />
    </header>
  );
}
export default Header;
