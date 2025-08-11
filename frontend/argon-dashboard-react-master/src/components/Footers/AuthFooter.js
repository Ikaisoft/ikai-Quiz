
import { NavItem, NavLink, Nav, Container, Row, Col } from "reactstrap";

const Login = () => {
  return (
    <footer >
          <Row className="align-items-center justify-content-xl-between">
            <Col xl="6">
            </Col>
            <Col xl="6" className="">
              <Nav className="nav-footer justify-content-center justify-content-xl-end">
                <NavItem>
                  <NavLink href="" target="_blank" rel="noopener noreferrer" className="mr-3">
                    Copyright © 2025 <b>Quizzykill.</b> All rights reserved. 
                  </NavLink>
                </NavItem>
              </Nav>
            </Col>
          </Row>
        </footer>
  );
};

export default Login;
