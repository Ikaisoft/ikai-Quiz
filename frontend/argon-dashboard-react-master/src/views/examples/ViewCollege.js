import { useEffect, useRef, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'datatables.net-bs4/css/dataTables.bootstrap4.min.css';
import $ from 'jquery';
import 'datatables.net-bs4';
import {
  Card,
  CardHeader,
  CardFooter,
  CardBody,
  Table,
  Container,
  Row,
  Col,
  Pagination,
  PaginationItem,
  PaginationLink,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button as RBButton,
} from "reactstrap";
import { addCollege } from "../../services/SuperadminServices";
import Customeheader from "components/Headers/CustomeHeader";
import Switch from '@mui/material/Switch';
import { CollegeBaseUrl } from "../../services/api";
import { toast, ToastContainer } from "react-toastify";
const ViewCollege = () => {
  const Name = localStorage.getItem("name") || "Aniruddh Srivastava";
  const [colleges, setColleges] = useState([]);
  const tableRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState({
    CollegeName: "",
    Address: "",
    Email: "",
    Mobile: "",
    Id: ""
  })
  const fetchColleges = async () => {
    const data = new FormData();
    data.append("ProcID", 3);
    const result = await addCollege(data);
    setColleges(result);
    toast.success("College fetches sucessfully")

  };

  useEffect(() => {
    fetchColleges();

  }, []);

  useEffect(() => {
    if (colleges.length > 0) {
      const $table = $(tableRef.current);
      if ($.fn.dataTable.isDataTable($table)) {
        $table.DataTable().destroy();
      }
      $table.DataTable();
    }
  }, [colleges]);


  const handleSave = async () => {
    try {
      const data = new FormData();
      data.append("CollegeName", selectedCollege.CollegeName);
      data.append("ID", selectedCollege.ID);
      data.append("Address", selectedCollege.Address);
      data.append("Email", selectedCollege.Email);
      data.append("Mobile", selectedCollege.Mobile);
      data.append("ProcID", 2);
      const result = await addCollege(data);
      setModalOpen(false);
      fetchColleges(); // Refresh list
    } catch (error) {
      alert("Failed to update college.");
    }
  };

  const [switchStates, setSwitchStates] = useState({});
  const handleToggle = async (id) => {
    try {
      const data = new FormData();
      data.append("ID", id);
      data.append("ProcID", 4);
      const result = await addCollege(data);
      setSwitchStates((prev) => ({
        ...prev,
        [id]: !(prev[id] ?? colleges.find(c => c.ID === id)?.IsActivated)
      }));
    } catch (error) {
      alert("Failed to delete college.");
    }
  }

  return (
    <>
      <div className="d-flex flex-column " style={{ minHeight: "93vh" }}>
        <Customeheader></Customeheader>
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
        <Container className="mt--7 flex-grow-1 " fluid>
          <Row>
            <div className="col">
              <Card className="shadow">
                <CardHeader className="border-0">
                  <h5 className="mb-0">Colleges</h5>
                </CardHeader>
                <CardBody>
                  <table ref={tableRef} id="collegeTable" className="align-items-center table-flush" >
                    <thead className="thead-light">
                      <tr>
                        <th scope="col">Logo</th>
                        <th scope="col">College Name</th>
                        <th scope="col">Address</th>
                        <th scope="col">Email</th>
                        <th scope="col">Edit</th>
                        <th>IsActive?</th>
                      </tr>
                    </thead>
                    <tbody>
                      {colleges.length > 0 ? (
                        colleges.map((college, index) => (
                          <tr key={index}>
                            <td>
                              <img
                                src={`${CollegeBaseUrl}/${college.LogoPath}`}
                                alt="College Logo"
                                className="img-fluid"
                                style={{ width: "50px", height: "50px", border: '1px solid #f8f9fe', borderRadius: '0%' }}
                              />
                            </td>
                            <td>{college.CollegeName}</td>
                            <td>{college.Address}</td>
                            <td>{college.Email}</td>
                            <td>
                              <button className="btn btn-sm btn-primary" onClick={() => {
                                setSelectedCollege(college);
                                setModalOpen(true);
                              }}>Edit</button>

                            </td>
                            <td>
                              <span>{(switchStates[college.ID] ?? college.IsActivated) ? "Active" : "Deactive"}</span>
                              <Switch
                                id={college.ID.toString()}
                                checked={switchStates[college.ID] ?? college.IsActivated}
                                onChange={() => handleToggle(college.ID)}
                              />
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center">
                            No colleges found.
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

        <Modal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)}>
          <ModalHeader toggle={() => setModalOpen(!modalOpen)}>
            Edit College
          </ModalHeader>
          <ModalBody>
            {selectedCollege && (
              <>
                <Row>
                  <Col lg="6">
                    <div className="form-group">
                      <label>College Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={selectedCollege.CollegeName}
                        onChange={(e) =>
                          setSelectedCollege({ ...selectedCollege, CollegeName: e.target.value })
                        }
                      />
                      <input type="hidden" value={selectedCollege.ID} onChange={(e) => setSelectedCollege({ ...selectedCollege, ID: e.target.value })} />
                    </div>
                  </Col>
                  <Col lg="6">
                    <div className="form-group">
                      <label>Address</label>
                      <input
                        type="text"
                        className="form-control"
                        value={selectedCollege.Address}
                        onChange={(e) =>
                          setSelectedCollege({ ...selectedCollege, Address: e.target.value })
                        }
                      />
                    </div>
                  </Col>
                  <Col lg="6">
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        className="form-control"
                        value={selectedCollege.Email}
                        onChange={(e) =>
                          setSelectedCollege({ ...selectedCollege, Email: e.target.value })
                        }
                      />
                    </div>
                  </Col>
                  <Col lg="6">
                    <div className="form-group">
                      <label>Mobile</label>
                      <input
                        type="text"
                        className="form-control"
                        value={selectedCollege.Mobile}
                        onChange={(e) =>
                          setSelectedCollege({ ...selectedCollege, Mobile: e.target.value })
                        }
                      />
                    </div>
                  </Col>
                </Row>

              </>
            )}
          </ModalBody>
          <ModalFooter>
            <RBButton
              color="primary"
              onClick={() => {
                handleSave();
                console.log("Saving changes", selectedCollege);
                setModalOpen(false);
              }}
            >
              Save
            </RBButton>{" "}
            <RBButton color="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </RBButton>
          </ModalFooter>
        </Modal>
      </div>
    </>
  );
};

export default ViewCollege;
