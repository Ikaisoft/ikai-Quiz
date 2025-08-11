import { useEffect, useRef, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'datatables.net-bs4/css/dataTables.bootstrap4.min.css';
import $ from 'jquery';
import 'datatables.net-bs4';
import {
    Card,
    CardHeader,
    CardBody,
    Container,
    Row,
    Col,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button as RBButton
} from "reactstrap";
import { CrudStudent } from "../../services/CollegeServices";
import Customeheader from "components/Headers/CustomeHeader";
import Switch from '@mui/material/Switch';
import { StudentBaseUrl } from "../../services/api";
import { toast, ToastContainer } from "react-toastify";
const ViewStudents = () => {
    const CollegeId = localStorage.getItem("CollegeId");

    const [students, setStudent] = useState([]);
    const tableRef = useRef(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState({
        Name: "",
        Address: "",
        Email: "",
        Mobile: "",
        Id: ""
    })
    const fetchStudents = async () => {
        const data = new FormData();
        data.append("ProcID", 3);
        data.append("CollegeId", CollegeId);
        const result = await CrudStudent(data);
        setStudent(result.data);
        toast.info("Student fetch successfully.")
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    useEffect(() => {
        if (students.length > 0) {
            const $table = $(tableRef.current);
            if ($.fn.dataTable.isDataTable($table)) {
                $table.DataTable().destroy();
            }
            $table.DataTable();
        }
    }, [students]);


    const handleSave = async () => {
        try {
            const data = new FormData();
            data.append("Name", selectedStudent.Name);
            data.append("ID", selectedStudent.ID);
            data.append("Address", selectedStudent.Address);
            data.append("Email", selectedStudent.Email);
            data.append("Mobile", selectedStudent.Mobile);
            data.append("ProcID", 2);
            const result = await CrudStudent(data);
            setModalOpen(false);
            toast.success("Action done")
            fetchStudents(); // Refresh list
        } catch (error) {
            toast.error("Invalid credentials.")
            toast.error("Failed to delete student.");

        }
    };

    const [switchStates, setSwitchStates] = useState({});
    const handleToggle = async (id) => {
        try {
            const data = new FormData();
            data.append("ID", id);
            data.append("ProcID", 4);
            const result = await CrudStudent(data);
            setSwitchStates((prev) => ({
                ...prev,
                [id]: !(prev[id] ?? students.find(c => c.ID === id)?.IsActivated)
            }));
        } catch (error) {
            toast.error("Invalid credentials.")
            toast.error("Failed to delete student.");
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
                                    <table ref={tableRef} id="collegeTable" className="table table-striped  align-items-center" >
                                        <thead className="thead-light">
                                            <tr>
                                                <th scope="col">Profile</th>
                                                <th scope="col">Studenet Name</th>
                                                <th scope="col">Address</th>
                                                <th scope="col">Email</th>
                                                <th scope="col">Edit</th>
                                                <th>IsActive?</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {students.length > 0 ? (
                                                students.map((students, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            <img
                                                                src={`${StudentBaseUrl}/${students.ProfilePath}`}
                                                                alt="Student Profile"
                                                                className="img-fluid rounded-circle"
                                                                style={{ width: "40px", height: "40px" }}
                                                                onError={(e) => {
                                                                    e.target.onerror = null;
                                                                    const firstLetter = students.Name?.[0]?.toUpperCase() || '?';
                                                                    e.target.style.display = "none"; // hide broken image
                                                                    const avatarDiv = document.createElement("div");
                                                                    avatarDiv.innerText = firstLetter;
                                                                    avatarDiv.style.width = "40px";
                                                                    avatarDiv.style.height = "40px";
                                                                    avatarDiv.style.borderRadius = "50%";
                                                                    avatarDiv.style.backgroundColor = "#6c757d";
                                                                    avatarDiv.style.color = "white";
                                                                    avatarDiv.style.display = "flex";
                                                                    avatarDiv.style.alignItems = "center";
                                                                    avatarDiv.style.justifyContent = "center";
                                                                    avatarDiv.style.fontWeight = "bold";
                                                                    avatarDiv.style.fontSize = "16px";
                                                                    e.target.parentNode.appendChild(avatarDiv);
                                                                }}
                                                            />
                                                        </td>
                                                        <td>{students.Name}</td>
                                                        <td>{students.Address}</td>
                                                        <td>{students.Email}</td>
                                                        <td>
                                                            <button className="btn btn-sm btn-primary" onClick={() => {
                                                                setSelectedStudent(students);
                                                                setModalOpen(true);
                                                            }}>Edit</button>

                                                        </td>
                                                        <td>
                                                            <span>{(switchStates[students.ID] ?? students.IsActivated) ? "Active" : "Deactive"}</span>
                                                            <Switch
                                                                id={students.ID.toString()}
                                                                checked={switchStates[students.ID] ?? students.IsActivated}
                                                                onChange={() => handleToggle(students.ID)}
                                                            />
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="6" className="text-center">
                                                        No students found.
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
                        {selectedStudent && (
                            <>
                                <Row>
                                    <Col lg="6">
                                        <div className="form-group">
                                            <label>Student Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={selectedStudent.Name}
                                                onChange={(e) =>
                                                    setSelectedStudent({ ...selectedStudent, Name: e.target.value })
                                                }
                                            />
                                            <input type="hidden" value={selectedStudent.ID} onChange={(e) => setSelectedStudent({ ...selectedStudent, ID: e.target.value })} />
                                        </div>
                                    </Col>
                                    <Col lg="6">
                                        <div className="form-group">
                                            <label>Address</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={selectedStudent.Address}
                                                onChange={(e) =>
                                                    setSelectedStudent({ ...selectedStudent, Address: e.target.value })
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
                                                value={selectedStudent.Email}
                                                onChange={(e) =>
                                                    setSelectedStudent({ ...selectedStudent, Email: e.target.value })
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
                                                value={selectedStudent.Mobile}
                                                onChange={(e) =>
                                                    setSelectedStudent({ ...selectedStudent, Mobile: e.target.value })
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
                                console.log("Saving changes", selectedStudent);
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

export default ViewStudents;
