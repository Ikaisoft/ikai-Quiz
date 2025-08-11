
import {
  Card,
  CardHeader,
  Button,
  CardBody,
  FormGroup,
  Form,
  Input,
  Container,
  Row,
  Col,
  FormFeedback,
} from "reactstrap";
// core components
import Customeheader from "components/Headers/CustomeHeader";
import { useEffect, useState } from "react";
import { Department } from "services/CollegeServices";
import { CrudStudent } from "services/CollegeServices";
import { toast, ToastContainer } from "react-toastify";

const AddStudent = () => {
  const CollegeId = localStorage.getItem("CollegeId");
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Mobile: "",
    Department: "",
    Address: "",
  });
  const [departmentData, setDepartmentData] = useState(null)

  const fetchDepartment = async () => {
    try {
      const form = new FormData();
      form.append("ProcID", 3);
      form.append("CollegeId", CollegeId);
      const response = await Department(form);
      setDepartmentData(response);
    } catch (error) {
      toast.error("Invalid credentials.")
      console.log("Failed to fetch departments:", error.response?.data || error.message);
    }
  };

  const validate = () => {
    const err = {};

    if (!formData.Name.trim()) err.Name = "Student name is required.";
    if (!formData.Email) err.Email = "Email is required.";
    else if (!/^[\w.%+-]+@[\w.-]+\.\w{2,}$/i.test(formData.Email))
      err.Email = "Enter a valid email.";

    if (!formData.Department) err.Department = "Select a department.";
    if (!formData.Address.trim()) err.Address = "Address is required.";

    if (!formData.Mobile) err.Mobile = "Mobile is required.";
    else if (!/^\d{10}$/.test(formData.Mobile))
      err.Mobile = "Mobile must be 10 digits.";

    // comment out if profile pic isn't mandatory
    if (!formData.ProfilePic) err.ProfilePic = "Profile picture required.";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handelAddStudent = async (e) => {
    e.preventDefault();
    if (!validate()) {                 // <-- add this
    toast.error("Please correct the highlighted errors.");
    return;
  }
    try {
      const form = new FormData();
      form.append("ProcID", 1);
      form.append("Name", formData.Name);
      form.append("Email", formData.Email);
      form.append("Mobile", formData.Mobile);
      form.append("Address", formData.Address);
      form.append("DepartmentId", formData.Department);
      form.append("CollegeId", CollegeId);

      if (formData.ProfilePic) {
        form.append("ProfilePic", formData.ProfilePic);
      }

      const response = await CrudStudent(form)
      toast.success("Student added successfully.");
    } catch (error) {
      toast.error("Invalid credentials.")
      console.log("Error while adding student", error);
    }
  }
  useEffect(() => {
    fetchDepartment();
  }, [])
  return (
    <>
      {/* Page content */}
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
                    <h5 className="mb-0">Add new student</h5>
                  </Col>
                  <Col className="text-right" xs="4">

                  </Col>
                </Row>
              </CardHeader>
              <CardBody>
                <Form onSubmit={handelAddStudent}>
                  <div className="pl-lg-4">
                    <Row>
                      <Col lg="4">
                        <FormGroup>
                          <label className="form-control-label" htmlFor="CollegeName">
                            Student Name
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="Name"
                            placeholder="Student Name"
                            type="text"
                            value={formData.Name}
                            onChange={(e) => setFormData({ ...formData, Name: e.target.value })}
                            invalid={!!errors.Name}
                          />
                          <FormFeedback>{errors.Name}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col lg="4">
                        <FormGroup>
                          <label className="form-control-label" htmlFor="CollegeName">
                            Email
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="Email"
                            placeholder="xyz@gmail.com"
                            type="text"
                            value={formData.Email}
                            onChange={(e) => setFormData({ ...formData, Email: e.target.value })}
                            invalid={!!errors.Email}
                          />
                          <FormFeedback>{errors.Email}</FormFeedback>
                        </FormGroup>

                      </Col>
                      <Col lg="4">
                        <FormGroup>
                          <label className="form-control-label" htmlFor="DepartmentId">
                            Department
                          </label>
                          <Input
                            type="select"
                            name="DepartmentId"
                            id="DepartmentId"
                            className="form-control-alternative"
                            value={formData.Department}
                            onChange={(e) => setFormData({ ...formData, Department: e.target.value })}
                            invalid={!!errors.Department}
                          >
                            <option value="">Select Department</option>
                            {departmentData && departmentData.length > 0 ? (
                              departmentData.map((dept, index) => (
                                <option key={index} value={dept.ID}>
                                  {dept.DepartmentName}
                                </option>
                              ))
                            ) : (
                              <option disabled>No departments found</option>
                            )}
                            <FormFeedback>{errors.Department}</FormFeedback>
                          </Input>

                        </FormGroup>
                      </Col>
                      <Col lg="4">
                        <FormGroup>
                          <label className="form-control-label" htmlFor="CollegeName">
                            Address
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="Address"
                            placeholder="h/20 Home,City,State,Country"
                            type="text"
                            value={formData.Address}
                            onChange={(e) => setFormData({ ...formData, Address: e.target.value })}
                          invalid={!!errors.Address}
                          />
                          <FormFeedback>{errors.Address}</FormFeedback>
                        </FormGroup>
                      </Col>
                      <Col lg="4">
                        <FormGroup>
                          <label className="form-control-label" htmlFor="CollegeName">
                            Mobile
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="Mobile"
                            placeholder="1234"
                            type="text"
                            value={formData.Mobile}
                            onChange={(e) => setFormData({ ...formData, Mobile: e.target.value })}
                          invalid={!!errors.Mobile}
                          />
                           <FormFeedback>{errors.Mobile}</FormFeedback>
                        </FormGroup>
                      </Col>

                      <Col md="4">
                        <FormGroup>
                          <label className="form-control-label" htmlFor="Logo">
                            profile pic
                          </label>
                          <Input
                            className="form-control"
                            id="logo"
                            type="file"
                            accept="image/*"
                            onChange={(e) => setFormData({ ...formData, ProfilePic: e.target.files[0] })}
                            invalid={!!errors.ProfilePic}
                          />
                           <FormFeedback>{errors.ProfilePic}</FormFeedback>

                        </FormGroup>
                      </Col>
                      <Col md="4">

                        <Button color="primary" size="md">
                          Add Student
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

export default AddStudent;
