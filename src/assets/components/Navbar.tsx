import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-left" onClick={() => navigate("/")}>
        MySite
      </div>

      <ul className="navbar-right">
        <li onClick={() => navigate("/")}>Home</li>
        <li onClick={() => navigate("/services")}>Service</li>
        <li onClick={() => navigate("/contact")}>Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
