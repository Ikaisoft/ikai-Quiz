import React, { useEffect, useRef, useState } from 'react';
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
} from "reactstrap";
import Customeheader from 'components/Headers/CustomeHeader';
import { Department } from 'services/CollegeServices';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'datatables.net-bs4/css/dataTables.bootstrap4.min.css';
import $ from 'jquery';
import 'datatables.net-bs4';
import { toast, ToastContainer } from 'react-toastify';

const AddDepartment = () => {
  const CollegeId = localStorage.getItem("CollegeId");
  const [formData, setFormData] = useState({ DepartmentName: "" });
  const [departments, setDepartments] = useState([]);
  const tableRef = useRef(null);

  // Fetch departments
  const fetchDepartments = async () => {
    try {
      const data = new FormData();
      data.append("ProcID", 3);
      data.append("CollegeId", CollegeId);
      const result = await Department(data);
      setDepartments(result || []);
      toast.info("Deartment fetch sucessfully")
    } catch (error) {
      toast.error("Invalid Credentials.")
      console.error("Failed to fetch departments:", error);
    }
  };

  // Add department
  const handleSave = async (e) => {
    e.preventDefault();

    // Destroy existing DataTable before state update
    const $table = $(tableRef.current);
    if ($.fn.dataTable.isDataTable($table)) {
      $table.DataTable().destroy();
    }

    try {
      const data = new FormData();
      data.append("ProcID", 1);
      data.append("DepartmentName", formData.DepartmentName);
      data.append("CollegeId", CollegeId);
      const result = await Department(data);
      if (result) {
        setFormData({ DepartmentName: "" });
        await fetchDepartments(); // Refresh list
      }
      toast.success("Department Created.")
    } catch (error) {
      toast.error("Invalid Credentials.")
      alert("Failed to create department.");
    }
  };

  // Delete department
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this department?")) return;

    // Destroy existing DataTable before state update
    const $table = $(tableRef.current);
    if ($.fn.dataTable.isDataTable($table)) {
      $table.DataTable().destroy();
    }

    try {
      const data = new FormData();
      data.append("ProcID", 4);
      data.append("ID", id);
      await Department(data);
      await fetchDepartments(); // Refresh list
      toast.success("Delete Department sucessfully.")

    } catch (error) {
      toast.error("Invalid Credentials.")
      alert("Failed to delete department.");
    }
  };

  // Initial load
  useEffect(() => {
    fetchDepartments();
  }, []);

  // Reinitialize DataTable when departments change
  useEffect(() => {
    if (departments.length > 0) {
      const $table = $(tableRef.current);
      if ($.fn.dataTable.isDataTable($table)) {
        $table.DataTable().destroy();
      }
      $table.DataTable();
    }
  }, [departments]);

  return (
    <div className="d-flex flex-column" style={{ minHeight: "93vh" }}>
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
      {/* Add Department Form */}
      <Container className="mt--7 flex-grow-1" fluid>
        <Row>
          <div className="col">
            <Card className="shadow">
              <CardHeader className="border-0">
                <h5 className="mb-0">Add New Department</h5>
              </CardHeader>
              <CardBody>
                <Form onSubmit={handleSave}>
                  <Row>
                    <Col lg="8">
                      <FormGroup>
                        <label htmlFor="DepartmentName" className="form-control-label">
                          Department Name
                        </label>
                        <Input
                          id="DepartmentName"
                          placeholder="e.g., Computer Science"
                          type="text"
                          value={formData.DepartmentName}
                          onChange={(e) =>
                            setFormData({ ...formData, DepartmentName: e.target.value })
                          }
                          className="form-control-alternative"
                          required
                        />
                      </FormGroup>
                    </Col>
                    <Col md="4" className="d-flex align-items-center">
                      <Button color="primary" size="md" className="mt-3">
                        Add Department
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </CardBody>
            </Card>
          </div>
        </Row>
      </Container>

      {/* Departments Table */}
      <Container className="mt-4 flex-grow-1" fluid>
        <Row>
          <div className="col">
            <Card className="shadow">
              <CardHeader className="border-0">
                <h5 className="mb-0">Departments List</h5>
              </CardHeader>
              <CardBody>
                <table
                  ref={tableRef}
                  className="table table-striped table-bordered align-items-center"
                  id="departmentTable"
                >
                  <thead className="thead-light">
                    <tr>
                      <th scope="col">Department Name</th>
                      <th scope="col">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {departments.length > 0 ? (
                      departments.map((dept) => (
                        <tr key={dept.ID}>
                          <td>{dept.DepartmentName}</td>
                          <td>
                            <Button
                              color="danger"
                              size="sm"
                              onClick={() => handleDelete(dept.ID)}
                            >
                              Delete
                            </Button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="2" className="text-center">
                          No departments found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </CardBody>
            </Card>
          </div>
        </Row>
      </Container>
    </div>
  );
};

export default AddDepartment;
