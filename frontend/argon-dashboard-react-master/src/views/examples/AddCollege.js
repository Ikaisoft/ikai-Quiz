import {
  Button,
  Card,
  CardBody,
  CardHeader,
  FormGroup,
  Form,
  Input,
  Container,
  Row,
  Col,
  FormFeedback,
} from "reactstrap";
import { useState } from "react";
import Customeheader from "../../components/Headers/CustomeHeader.js"; // Ensure this is correctly imported
import { addCollege } from "../../services/SuperadminServices.js"; // Ensure this is correctly imported
import { ToastContainer, toast } from 'react-toastify';


const AddCollege = () => {
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    CollegeName: "",
    Address: "",
    Email: "",
    Mobile: "",
    Logo: null,
  });
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, Logo: file }));
    }
  };
  const validate = () => {
    const newErrors = {};

    if (!formData.CollegeName.trim()) {
      newErrors.CollegeName = "College Name is required.";
    }

    if (!formData.Email) {
      newErrors.Email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.Email)) {
      newErrors.Email = "Email must be a valid '@xyz.com' email.";
    }

    if (!formData.Address.trim()) {
      newErrors.Address = "Address is required.";
    }

    if (!formData.Mobile) {
      newErrors.Mobile = "Mobile number is required.";
    } else if (!/^\d{10}$/.test(formData.Mobile)) {
      newErrors.Mobile = "Mobile number must be 10 digits.";
    }

    if (!formData.Logo) {
      newErrors.Logo = "College logo is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please correct the highlighted errors.");
      return;
    }
    const data = new FormData();
    data.append("CollegeName", formData.CollegeName);
    data.append("Address", formData.Address);
    data.append("Email", formData.Email);
    data.append("Mobile", formData.Mobile);
    data.append("Logo", formData.Logo);
    data.append("ProcID", 1);

    try {
      const response = await addCollege(data);
      console.log(response);
      
      if (response.msg == "Created") {
        toast.info("College added successfully.")

      }
      else if (response.msg == "already exist") {
        toast.error("College Already Exist.")

      }
      else {
        toast.error("Something Went Wrong.")

      }
    } catch (error) {
      toast.error("Invalid Credentials", error);
      console.error("Add College Error:", error);
    }
  };
  return (
    <>
      <div className="d-flex flex-column " style={{ minHeight: "93vh" }}>
        <Customeheader />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
        <Container className="mt--7 flex-grow-1" fluid>
          <main className="flex-grow-1">
            <Card className="shadow" style={{ backgroundColor: "#f9f9f9 " }}>
              <CardHeader className="bg-white border-0">
                <Row className="align-items-center">
                  <Col xs="8">
                    <h5 className="mb-0">Add new colleges</h5>
                  </Col>
                  <Col className="text-right" xs="4">

                  </Col>
                </Row>
              </CardHeader>
              <CardBody>
                <Form onSubmit={handleSubmit}>
                  <div className="pl-lg-4">
                    <Row>
                      <Col lg="4">
                        <FormGroup>
                          <label className="form-control-label" htmlFor="CollegeName">
                            College Name
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="CollegeName"
                            placeholder="Abc University"
                            type="text"
                            value={formData.CollegeName}
                            onChange={handleInputChange}
                            invalid={!!errors.CollegeName}
                          />
                        </FormGroup>
                      </Col>
                      <Col lg="4">
                        <FormGroup>
                          <label className="form-control-label" htmlFor="Email">
                            Email address
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="Email"
                            placeholder="college@gmail.com"
                            type="email"
                            value={formData.Email}
                            onChange={handleInputChange}
                            invalid={!!errors.Email}
                          />
                          <FormFeedback>{errors.Email}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col lg="4">
                        <FormGroup>
                          <label className="form-control-label" htmlFor="Address">
                            Address
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="Address"
                            placeholder="College Address"
                            type="text"
                            value={formData.Address}
                            onChange={handleInputChange}
                            invalid={!!errors.Address}
                          />
                        </FormGroup>
                      </Col>
                      <Col lg="4">
                        <FormGroup>
                          <label className="form-control-label" htmlFor="Mobile">
                            Mobile Number
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="Mobile"
                            placeholder="Mobile Number"
                            type="text"
                            value={formData.Mobile}
                            onChange={handleInputChange}
                            invalid={!!errors.Mobile}
                          />
                          <FormFeedback>{errors.Mobile}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col md="8">
                        <FormGroup>
                          <label className="form-control-label" htmlFor="Logo">
                            College Logo
                          </label>
                          <Input
                            className="form-control"
                            id="logo"
                            type="file"
                            accept="image/*"
                            onChange={handleLogoChange}
                            invalid={!!errors.Logo}
                          />
                          <FormFeedback>{errors.Logo}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col md="4">

                        <Button color="primary" onClick={handleSubmit} size="md">
                          Add College
                        </Button>
                      </Col>
                    </Row>
                  </div>
                </Form>
              </CardBody>
            </Card>
          </main>

        </Container>
      </div>
    </>
  );
};

export default AddCollege;
