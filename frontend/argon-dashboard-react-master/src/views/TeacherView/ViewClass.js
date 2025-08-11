import React, { useEffect, useRef, useState } from "react";
import {
    Card,
    CardHeader,
    CardBody,
    Container,
    Row,
    Col,
    Form,
    Input,
    Button,
    ListGroup,
    ListGroupItem,
    Badge,
    CardImg,
    CardTitle,
    CardText,
    CardImgOverlay,
    CardFooter,
    ButtonGroup,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button as RBButton,

} from "reactstrap";
import Customeheader from "components/Headers/CustomeHeader";
import { StudentBaseUrl } from "services/api";
import { ViewClassApi } from "services/TeacherServices";
import AvatarGroup from "variables/AvatarGroup";
import imgage from "../../assets/img/brand/cardheaderimg.png"
import { DeleteClassApi } from "services/TeacherServices";
import { CrudStudent } from "services/CollegeServices";
import "bootstrap/dist/css/bootstrap.min.css";
import "datatables.net-bs4/css/dataTables.bootstrap4.min.css";
import $ from "jquery";
import "datatables.net-bs4";
import { DeleteMemberInClassApi } from "services/TeacherServices";
import { CreateClassApi } from "services/TeacherServices";
const ViewClass = () => {
    const tableRef = useRef(null);

    const CollegeId = localStorage.getItem("CollegeId");
    const abc = [];
    const userId = localStorage.getItem("userId");
    const [students, setStudents] = useState([]);
    const [Viewstudents, setViewStudents] = useState([]);
    const [totalStudent, setTotalStudent] = useState([]);
    const [selectedIds, setSelectedIds] = useState(new Set());
    const [className, setClassname] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [addModel, setAddModel] = useState(false);
    const [Action, setAction] = useState("Edits");

    const fetchClass = async () => {
        const data = {
            CollegeId: CollegeId,
            TeacherId: userId
        };
        const res = await ViewClassApi(data);
        setStudents(res || []);
    };
    useEffect(() => { fetchClass(); }, []);

    const GetStudentIDs = (ClassName) => {
        setClassname(ClassName);
        var stu = students.filter(
            s => s.ClassName === ClassName
        );
        for (let index = 0; index < stu[0].Students.length; index++) {
            abc.push(stu[0].Students[index].Id);
        }
        fetchStudentsList();
        fetchTotalStudent();
    }
    const fetchStudentsList = async () => {
        const excludedSet = new Set(abc);
        const fd = new FormData();
        fd.append("ProcID", 3);
        fd.append("CollegeId", CollegeId);
        const res = await CrudStudent(fd);
        const activeStudents = (res.data || []).filter(
            s => s.IsActivated === true && excludedSet.has(s.ID)
        );
        setViewStudents(activeStudents);
    };

    const deleteClass = async (ClassName) => {
        const res = await DeleteClassApi(ClassName);
        fetchClass();
    }
    const toggleSelect = (id) => {
        setSelectedIds((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };
    const fetchTotalStudent = async () => {
        const excludedSett = new Set(abc);
        const fd = new FormData();
        fd.append("ProcID", 3);
        fd.append("CollegeId", CollegeId);
        const res = await CrudStudent(fd);
        const activeStudents = (res.data || []).filter(
            s => s.IsActivated === true && !excludedSett.has(s.ID)
        );
        setTotalStudent(activeStudents);
    };
    const deleteMemberInClass = async (ClassName, Id) => {
        setViewStudents(prev => prev.filter(s => s.ID !== Id));
        try {
            const res = await DeleteMemberInClassApi(ClassName, Id);
            fetchClass();
        } catch (error) {
            console.error("Delete failed:", error);
        }
    }

    const handleUpdateClass = async () => {
        const data = {
            className: className.trim(),
            studentIds: Array.from(selectedIds),
            CollegeId: CollegeId,
            TeacherId: userId,
            ProcID: 2
        };
        await CreateClassApi(data);
        window.location.reload();
        fetchClass();
    };
    return (
        <div className="d-flex flex-column" style={{ minHeight: "93vh" }}>
            <Customeheader />

            <Container className="mt--7 flex-grow-1" fluid>
                <Card>
                    <CardHeader className="d-flex justify-content-between alig    n-items-center">
                        <h5 className="mb-0">Class List</h5>
                    </CardHeader>
                    <CardBody>
                        <Row>
                            {students.map((s, index) => (
                                <Col xl="4">
                                    <div className="card-deck">
                                        <Card className="position-relative mb-2">
                                            <CardImg
                                                alt="..."
                                                src={imgage}
                                                top
                                            />
                                            <CardImgOverlay className="p-0">
                                                <CardTitle className="fw-bold"
                                                    style={{
                                                        position: "absolute",
                                                        top: "0.5rem",
                                                        right: "0.5rem",
                                                        padding: "0.25rem 0.75rem",
                                                        color: "#000",
                                                        borderBottomLeftRadius: ".25rem",
                                                        fontWeight: "bold",
                                                        zIndex: 1,
                                                    }}>
                                                    {students[index].ClassName}
                                                </CardTitle>
                                            </CardImgOverlay>
                                            <CardBody>
                                                <AvatarGroup
                                                    people={s.Students.map(student => ({
                                                        id: student.Id,
                                                        name: student.Name,
                                                        profilePicUrl: `${StudentBaseUrl}/${student.ProfilePic}`,
                                                    }))}
                                                    size={40}
                                                    maxVisible={4}
                                                />

                                            </CardBody>
                                            <CardFooter className="d-flex justify-content-between align-items-center">
                                                <small className="text-muted mb-0">
                                                    <i className="fas fa-calendar"></i> {new Date(s.Createdon).toLocaleDateString()}
                                                </small>
                                                <ButtonGroup size="sm">
                                                    <Button color="dark" title="View/Add Students" onClick={() => { setModalOpen(true); GetStudentIDs(s.ClassName) }}>
                                                        <i className="fas fa-eye me-1"></i>
                                                    </Button>
                                                    <Button color="danger" title="Delete Class" onClick={() => deleteClass(students[index].ClassName)}>
                                                        <i className="fas fa-trash me-1"></i>
                                                    </Button>
                                                </ButtonGroup>
                                            </CardFooter>
                                        </Card>
                                    </div>
                                </Col>
                            ))}

                        </Row>
                    </CardBody>
                </Card>
            </Container >

            <Modal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)}>
                <div className="modal-header justify-content-between align-items-center " toggle={() => setModalOpen(!modalOpen)}>
                    <h5> {Action} Member in Class</h5>
                    <Button color="success" className="btn-sm" title="Add more students" onClick={() => { setAddModel(true); setAction("Add") }}>
                        <span>Add</span>
                        <i
                            className="fas fa-plus text-success rounded p-1 shadow-sm"
                            title="Add new student"
                            style={{
                                borderWidth: "1px",
                                borderColor: "#198754",
                                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                                cursor: "pointer",
                                backgroundColor: "#f9f9f9"
                            }}
                        ></i>

                    </Button>
                </div>

                {/* </ModalHeader> */}
                <ModalBody>
                    {addModel ?
                        <div>
                            <table
                                ref={tableRef}
                                className="table table-striped  align-items-center"
                            >
                                <thead className="thead-light">
                                    <tr>
                                        <th style={{ width: 30 }} />
                                        <th>Profile</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Department</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {totalStudent.map((s) => (
                                        <tr key={s.ID}>
                                            <td className="text-center">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedIds.has(s.ID)}
                                                    onChange={() => toggleSelect(s.ID)}
                                                />
                                            </td>
                                            <td>
                                                {s.ProfilePath && s.ProfilePath !== "string" ? (
                                                    <img
                                                        src={`${StudentBaseUrl}/${s.ProfilePath}`}
                                                        alt="profile"
                                                        className="rounded-circle"
                                                        style={{ width: 40, height: 40 }}
                                                        onError={(e) => {
                                                            e.target.onerror = null;
                                                            const firstLetter = s.Name?.[0]?.toUpperCase() || '?';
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
                                                ) : (
                                                    <div
                                                        className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center"
                                                        style={{ width: 40, height: 40, fontWeight: "bold" }}
                                                    >
                                                        {s.Name?.[0]?.toUpperCase() || "?"}
                                                    </div>
                                                )}
                                            </td>
                                            <td>{s.Name}</td>
                                            <td>{s.Email}</td>
                                            <td>{s.DepartmentName}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        :
                        <div>
                            <table
                                ref={tableRef}
                                className="table table-striped  align-items-center"
                            >
                                <thead className="thead-light">
                                    <tr>
                                        <th style={{ width: 30 }} />
                                        <th>Profile</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Department</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Viewstudents.map((s, index) => (
                                        <tr key={s.ID}>
                                            <td>
                                                <i className="fas fa-trash me-1 text-danger" onClick={() => deleteMemberInClass(className, s.ID)}></i>
                                            </td>
                                            <td>
                                                {s.ProfilePath && s.ProfilePath !== "string" ? (
                                                    <img
                                                        src={`${StudentBaseUrl}/${s.ProfilePath}`}
                                                        alt="profile"
                                                        className="rounded-circle"
                                                        style={{ width: 40, height: 40 }}
                                                        onError={(e) => {
                                                            e.target.onerror = null;
                                                            const firstLetter = s.Name?.[0]?.toUpperCase() || '?';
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
                                                ) : (
                                                    <div
                                                        className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center"
                                                        style={{ width: 40, height: 40, fontWeight: "bold" }}
                                                    >
                                                        {s.Name?.[0]?.toUpperCase() || "?"}
                                                    </div>
                                                )}
                                            </td>
                                            <td>{s.Name}</td>
                                            <td>{s.Email}</td>
                                            <td>{s.DepartmentName}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    }
                </ModalBody>
                <ModalFooter>
                    <RBButton
                        color="primary"
                        onClick={() => {
                            setModalOpen(false);
                            setAddModel(false)
                            setAction("Edit")
                            handleUpdateClass()
                        }}
                    >
                        Save
                    </RBButton>{" "}
                    <RBButton color="secondary" onClick={() => {
                        setModalOpen(false);
                        setAddModel(false);
                        setAction("Edit")

                    }}>
                        Cancel
                    </RBButton>
                </ModalFooter>
            </Modal>
        </div >
    );
};


export default ViewClass;
