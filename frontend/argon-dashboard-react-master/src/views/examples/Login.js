// SuperAdmin
import React, { useState } from "react";

import {
  Button,
  Card,
  CardBody,
  FormGroup,
  Form,
  Input,
  InputGroupAddon,
  InputGroupText,
  InputGroup,
  Row,
  Col,
  FormFeedback,
  Container,
  Label
} from "reactstrap";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/AccountsServices";
import { ToastContainer, toast } from 'react-toastify';
import loginImage from "../../assets/img/theme/loginImg.png";

const Login = () => {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const validate = () => {
    const newErrors = {};
    const trimmedEmail = Email.trim();

    /* ----------  Email  ---------- */
    if (!trimmedEmail) {
      newErrors.Email = "Email is required.";
    } else if (
      // simple, generic email pattern (user@something.tld)
      !/^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/i.test(trimmedEmail)
    ) {
      newErrors.Email = "Please enter a valid email address.";
    }

    /* ----------  Password  ---------- */
    if (!Password) {
      newErrors.Password = "Password is required.";
    } else if (Password.length < 3) {
      newErrors.Password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handelLogin = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix the form errors.");
      return;
    }
    try {
      const response = await loginUser({
        email: Email,
        password: Password,
      });
      if (response.status === 200) {
        localStorage.setItem("userId", response.data.Id);
        localStorage.setItem("roleId", response.data.RoleId);
        localStorage.setItem("CollegeId", response.data.CollegeId)
        localStorage.setItem("name", response.data.Name);

        if (response.data.RoleId === 1) {
          toast.success("Login successful!");
          navigate("/admin/index");
        }
        if (response.data.RoleId === 2) {
          toast.success("Login successful!");
          navigate("/admin/admindashboard");
        }
        if (response.data.RoleId === 3) {
          toast.success("Login successful!");
          navigate("/admin/teacherdashboard");
        }
      }
      else {
        toast.error("Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.warn("Invalid credentials")
    }
  };


  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      <Container className="mt-2">
        <Row className="justify-content-center align-items-center">
          {/* Left Illustration (hidden on mobile) */}
          <Col md="6" className="text-center mb-md-0 d-none d-md-block">
            <img
              src={loginImage}
              alt="Login Visual"
              className="img-fluid"
              style={{ maxHeight: "500px" }}
            />
          </Col>

          {/* Right Form */}
          <Col xs="12" md="5">
            <Card className="shadow border-0">
              <CardBody>
                <h2 className="font-weight-bold mb-3">Welcome Back</h2>
                <p className="text-muted mb-4">🔐 Login to your account</p>
                <Form onSubmit={handelLogin}>
                  {/* Email */}
                  <FormGroup>
                    <InputGroup className="input-group-alternative">
                      <InputGroupAddon addonType="prepend">
                        <InputGroupText>
                          <i className="ni ni-email-83" />
                        </InputGroupText>
                      </InputGroupAddon>
                      <Input
                        placeholder="Email"
                        type="email"
                        value={Email}
                        onChange={(e) => setEmail(e.target.value)}
                        invalid={!!errors.Email}
                      />
                      <FormFeedback>{errors.Email}</FormFeedback>
                    </InputGroup>
                  </FormGroup>

                  {/* Password */}
                  <FormGroup>
                    <InputGroup className="input-group-alternative">
                      <InputGroupAddon addonType="prepend">
                        <InputGroupText>
                          <i className="ni ni-lock-circle-open" />
                        </InputGroupText>
                      </InputGroupAddon>
                      <Input
                        placeholder="Password"
                        type="password"
                        value={Password}
                        onChange={(e) => setPassword(e.target.value)}
                        invalid={!!errors.Password}
                      />
                      <FormFeedback>{errors.Password}</FormFeedback>
                    </InputGroup>
                  </FormGroup>

                  {/* Checkbox */}
                  <div className="custom-control custom-control-alternative custom-checkbox">
                    <input
                      className="custom-control-input"
                      id="customCheckLogin"
                      type="checkbox"
                    />
                    <label
                      className="custom-control-label"
                      htmlFor="customCheckLogin"
                    >
                      <span className="text-muted">Remember me</span>
                    </label>
                  </div>

                  {/* Submit */}
                  <Button
                    color="primary"
                    block
                    className="rounded-pill mt-4"
                    type="submit"
                  >
                    Sign in
                  </Button>
                </Form>

                <div className="text-center mt-3">
                  <small>
                    <a href="/forgot-password" className="text-primary">
                      Forgot password?
                    </a>
                  </small>
                </div>
                
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>


    </>
  );
};

export default Login;
