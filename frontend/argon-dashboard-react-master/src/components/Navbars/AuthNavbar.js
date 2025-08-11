import { Link } from "react-router-dom";
import {
  Navbar,
  NavbarBrand,
  Container,
  Nav,
  NavItem,
} from "reactstrap";
import Logo from "../../assets/img/brand/LogoQuizzyKill.png";

const CleanNavbar = () => {
  return (
    <Navbar
      className="navbar-light bg-white py-1.5"
      expand="md"
      style={{
        borderBottom: "2px solid #602882",
        boxShadow: "none"
      }}
    >
      <Container className="d-flex justify-content-between align-items-center">
        {/* Left Side: Logo and Title */}
        <NavbarBrand tag={Link} to="/" className="d-flex align-items-center gap-2">
          <img
            src={Logo}
            alt="QuizzyKill Logo"
            height="32"
            className="me-2"
          />
          <div className="d-flex flex-column">
            <span className="fw-bold text-dark" style={{ fontSize: "1.25rem", lineHeight: "1.2" }}>
              QuizzyKill
            </span>
            <span className="text-muted ml-1" style={{ fontSize: "0.4rem", lineHeight: "1" }}>
              Test your knowledge
            </span>
          </div>
        </NavbarBrand>

        {/* Right Side: Icons */}
        <Nav className="align-items-center" navbar>
          <NavItem className="me-3 d-flex align-items-center p-2">
            <i className="fas fa-globe text-dark"></i>
          </NavItem>
          <NavItem className="me-3 d-flex align-items-center">
            <i className="fas fa-question-circle text-dark"></i>
          </NavItem>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default CleanNavbar;
