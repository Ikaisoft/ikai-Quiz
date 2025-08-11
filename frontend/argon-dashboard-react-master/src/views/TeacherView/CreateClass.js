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
} from "reactstrap";
import Customeheader from "components/Headers/CustomeHeader";
import { CrudStudent } from "services/CollegeServices";
import { CreateClassApi } from "../../services/TeacherServices";
import { StudentBaseUrl } from "services/api";
import "bootstrap/dist/css/bootstrap.min.css";
import "datatables.net-bs4/css/dataTables.bootstrap4.min.css";
import $ from "jquery";
import "datatables.net-bs4";

const CreateClass = () => {
    const CollegeId = localStorage.getItem("CollegeId");
    const userId = localStorage.getItem("userId");

    const [students, setStudents] = useState([]);
    const [selectedIds, setSelectedIds] = useState(new Set());
    const [className, setClassName] = useState("");
    const tableRef = useRef(null);

    const fetchStudents = async () => {
        const fd = new FormData();
        fd.append("ProcID", 3);
        fd.append("CollegeId", CollegeId);

        const res = await CrudStudent(fd);
        const activeStudents = (res.data || []).filter(
            s => s.IsActivated === true
        );
        setStudents(activeStudents);
    };

    useEffect(() => { fetchStudents(); }, []);

    useEffect(() => {
        const $table = $(tableRef.current);
        if ($.fn.dataTable.isDataTable($table)) $table.DataTable().destroy();
        if (students.length) $table.DataTable();
    }, [students]);

    const toggleSelect = (id) => {
        setSelectedIds((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    const handleCreateClass = async (e) => {
        e.preventDefault();
        if (!className.trim()) { alert("Enter a class name."); return; }
        if (selectedIds.size === 0) { alert("Select at least one student."); return; }

        const data = {
            className: className.trim(),
            studentIds: Array.from(selectedIds),
            CollegeId: CollegeId,
            TeacherId: userId,
            ProcID: 1
        };
        const res = await CreateClassApi(data);
        if (res === "ClassCreate") {
            alert("Class created!");
        }
        else {
            alert("Failed to Create class");
        }
        setClassName("");
        setSelectedIds(new Set());
    };

    return (
        <div className="d-flex flex-column" style={{ minHeight: "93vh" }}>
            <Customeheader />

            <Container className="mt--7 flex-grow-1" fluid>
                <Row>
                    <Col>
                        <Card className="shadow">
                            <CardHeader className="d-flex justify-content-between alig    n-items-center">
                                <h5 className="mb-0">Create Class & Select Students</h5>

                                {/* inline form */}
                                <Form
                                    className="d-flex gap-2 mb-0"
                                    onSubmit={handleCreateClass}
                                    style={{ maxWidth: 400 }}
                                >
                                    <Input
                                        value={className}
                                        onChange={(e) => setClassName(e.target.value)}
                                        placeholder="Class Name"
                                    />
                                    <Button color="primary" type="submit">
                                        Create
                                    </Button>
                                </Form>
                            </CardHeader>

                            <CardBody>
                                <table
                                    ref={tableRef}
                                    className="table table-striped  align-items-center"
                                >
                                    <thead className="thead-light">
                                        <tr>
                                            <th style={{ width: 30 }} />
                                            <th>Profile</th>
                                            <th>Name</th>
                                            <th>Address</th>
                                            <th>Email</th>
                                            <th>Department</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {students.map((s) => (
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
                                                <td>{s.Address}</td>
                                                <td>{s.Email}</td>
                                                <td>{s.DepartmentName}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </CardBody>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};


export default CreateClass;
