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
import { CrudTeacher } from "../../services/CollegeServices";
import Customeheader from "components/Headers/CustomeHeader";
import Switch from '@mui/material/Switch';
import { TeacherBaseUrl } from "../../services/api";
import { toast, ToastContainer } from "react-toastify";
const ViewTeahcer = () => {
    const CollegeId = localStorage.getItem("CollegeId");

    const [teachers, setTeacher] = useState([]);
    const tableRef = useRef(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectTeacher, setSelectedTeacher] = useState({
        Name: "",
        Address: "",
        Email: "",
        Mobile: "",
        Id: ""
    })
    const fetchTeacher = async () => {
        const data = new FormData();
        data.append("ProcID", 3);
        data.append("CollegeId", CollegeId);
        const result = await CrudTeacher(data);
        setTeacher(result.data);
        toast.info("Teachers fetch sucessfully")
    };

    useEffect(() => {
        fetchTeacher();
    }, []);

    useEffect(() => {
        if (teachers.length > 0) {
            const $table = $(tableRef.current);
            if ($.fn.dataTable.isDataTable($table)) {
                $table.DataTable().destroy();
            }
            $table.DataTable();
        }
    }, [teachers]);


    const handleSave = async () => {
        try {
            const data = new FormData();
            data.append("Name", selectTeacher.Name);
            data.append("ID", selectTeacher.ID);
            data.append("Address", selectTeacher.Address);
            data.append("Email", selectTeacher.Email);
            data.append("Mobile", selectTeacher.Mobile);
            data.append("ProcID", 2);
            const result = await CrudTeacher(data);
            setModalOpen(false);
            toast.success("Teacher updated.")
            fetchTeacher(); // Refresh list
        } catch (error) {
            toast.error("Failed to update student.");
        }
    };

    const [switchStates, setSwitchStates] = useState({});
    const handleToggle = async (id) => {
        try {
            const data = new FormData();
            data.append("ID", id);
            data.append("ProcID", 4);
            const result = await CrudTeacher(data);
            setSwitchStates((prev) => ({
                ...prev,
                [id]: !(prev[id] ?? teachers.find(c => c.ID === id)?.IsActivated)
            }));
        } catch (error) {
            alert("Failed to delete student.");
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
                                    <h5 className="mb-0">Teacher List</h5>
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
                                                <th scope="col">IsActive?</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {teachers.length > 0 ? (
                                                teachers.map((teachers, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            {
                                                                teachers.ProfilePath && teachers.ProfilePath !== "string" ? (
                                                                    <img
                                                                        src={`${TeacherBaseUrl}/${teachers.ProfilePath}`}
                                                                        alt="Student Profile"
                                                                        className="img-fluid rounded-circle"
                                                                        style={{ width: "40px", height: "40px" }}
                                                                    />
                                                                ) : (
                                                                    <div
                                                                        className="d-flex align-items-center justify-content-center bg-secondary text-white rounded-circle"
                                                                        style={{ width: "40px", height: "40px", fontWeight: "bold" }}
                                                                    >
                                                                        {teachers.Name?.charAt(0).toUpperCase()}
                                                                    </div>
                                                                )
                                                            }

                                                        </td>
                                                        <td>{teachers.Name}</td>
                                                        <td>{teachers.Address}</td>
                                                        <td>{teachers.Email}</td>
                                                        <td>
                                                            <button className="btn btn-sm btn-primary" onClick={() => {
                                                                setSelectedTeacher(teachers);
                                                                setModalOpen(true);
                                                            }}>Edit</button>

                                                        </td>
                                                        <td>
                                                            <span>{(switchStates[teachers.ID] ?? teachers.IsActivated) ? "Active" : "Deactive"}</span>
                                                            <Switch
                                                                id={teachers.ID.toString()}
                                                                checked={switchStates[teachers.ID] ?? teachers.IsActivated}
                                                                onChange={() => handleToggle(teachers.ID)}
                                                            />
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="6" className="text-center">
                                                        No teachers found.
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
                        {selectTeacher && (
                            <>
                                <Row>
                                    <Col lg="6">
                                        <div className="form-group">
                                            <label>Student Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={selectTeacher.Name}
                                                onChange={(e) =>
                                                    setSelectedTeacher({ ...selectTeacher, Name: e.target.value })
                                                }
                                            />
                                            <input type="hidden" value={selectTeacher.ID} onChange={(e) => setSelectedTeacher({ ...selectTeacher, ID: e.target.value })} />
                                        </div>
                                    </Col>
                                    <Col lg="6">
                                        <div className="form-group">
                                            <label>Address</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={selectTeacher.Address}
                                                onChange={(e) =>
                                                    setSelectedTeacher({ ...selectTeacher, Address: e.target.value })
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
                                                value={selectTeacher.Email}
                                                onChange={(e) =>
                                                    setSelectedTeacher({ ...selectTeacher, Email: e.target.value })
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
                                                value={selectTeacher.Mobile}
                                                onChange={(e) =>
                                                    setSelectedTeacher({ ...selectTeacher, Mobile: e.target.value })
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
                                console.log("Saving changes", selectTeacher);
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

export default ViewTeahcer;
