import React, { useEffect, useState } from "react";
import {
    Card,
    CardHeader,
    CardBody,
    Container,
    Row,
    Col,
    CardImg,
    CardImgOverlay,
    CardTitle,
    CardFooter,
    ButtonGroup,
    Button,
    ModalFooter,
    Modal,
    Button as RBButton,
    ModalBody,
    Input,
    FormGroup,
    Label
} from "reactstrap";
import Customeheader from "components/Headers/CustomeHeader";
import imgage from "../../assets/img/theme/quizimg-Photoroom.png";
import { getAllQuizzes } from "services/TeacherServices";
import { deleteQuiz } from "services/TeacherServices";
import { reschduleQuiz } from "services/TeacherServices";
import { ViewClassApi } from "services/TeacherServices";
import { toast } from "react-toastify";
import { Department } from "services/CollegeServices";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const ViewQuiz = () => {
    const CollegeId = localStorage.getItem("CollegeId");
    const userId = localStorage.getItem("userId");
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalQuizId, setModalQuizId] = useState(null);
    const [students, setStudents] = useState([]);
    const [departmentData, setDepartmentData] = useState(null)
    const [formData, setFormData] = useState({
        Name: "",
        Email: "",
        Mobile: "",
        Department: "",
        Address: "",
        scheduledFor: "",

    });

    const getDepartmentName = (id) => {
        if (!departmentData || departmentData.length === 0) return id;
        const dept = departmentData.find((d) => String(d.ID) === String(id));
        return dept ? dept.DepartmentName : id;
    };


    const fetchClass = async () => {
        const data = {
            CollegeId: CollegeId,
            TeacherId: userId
        };
        const res = await ViewClassApi(data);
        setStudents(res || []);
    };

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

    const fetchQuizzes = async () => {
        try {
            const data = await getAllQuizzes();
            setQuizzes(data);
        } catch (error) {
            console.error("Failed to fetch quizzes:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchClass();
        fetchDepartment();
        fetchQuizzes();
    }, []);

    const handleDeleteQuiz = async (quizId) => {

        try {
            await deleteQuiz(quizId);
            setQuizzes((prevQuizzes) => prevQuizzes.filter((quiz) => quiz._id !== quizId));
        } catch (error) {
            console.error("Failed to delete quiz:", error);
        }
    }
    const handleRescheduleQuiz = async () => {
        if (!formData.Department || !formData.ClassName || !formData.scheduledFor) {
            toast.error("Please select department, class, and schedule date.");
            return;
        }
        try {
            const payload = {
                quizId: modalQuizId,
                departmentId: formData.Department,
                classId: formData.ClassName,
                scheduledFor: formData.scheduledFor
            };

            const res = await reschduleQuiz(payload);
            toast.success(res.message || "Quiz rescheduled successfully");
            setModalOpen(false);
            fetchQuizzes();
            window.location.reload();
        } catch (error) {
            console.error("Error rescheduling quiz:", error.response
                ?.data || error.message);
            toast.error("Failed to reschedule quiz");
        }
    };

    return (
        <div
            className="d-flex flex-column"
            style={{
                minHeight: "93vh"
            }}>
            <Customeheader />
            <Container className="mt--7 flex-grow-1" fluid>
                <Card >
                    <CardHeader className="d-flex justify-content-between align-items-center">
                        <h5 className="mb-0">Quizzes</h5>
                    </CardHeader>
                    <Row>
                        {loading
                            ? (
                                <Col>
                                    <p className="text-center">Loading quizzes...</p>
                                </Col>
                            )
                            : quizzes.length > 0
                                ? (quizzes.map((quiz, index) => (
                                    <Col xl="4" key={quiz._id || index} className="mb-5">
                                        <Card className="position-relative  m-4 shadow">
                                            <CardImg alt="quiz" src={imgage} top />
                                            <CardImgOverlay className="p-0">
                                                <CardTitle
                                                    className="fw-bold"
                                                    style={{
                                                        position: "absolute",
                                                        top: "8vh",
                                                        left: "14vh",
                                                        padding: "0.25rem 0.75rem",
                                                        color: "#000",
                                                        borderBottomRightRadius: ".25rem",
                                                        fontWeight: "bold",
                                                        fontSize: "1.5rem",
                                                        zIndex: 1
                                                    }}>
                                                    {quiz.classId}
                                                </CardTitle>
                                            </CardImgOverlay>
                                            <CardBody>
                                                <p>
                                                    <strong>Department:</strong> {getDepartmentName(quiz.departmentId)}
                                                </p>
                                                <p>
                                                    <strong>Class:</strong>
                                                    {quiz.classId}
                                                </p>
                                                <p>
                                                    <strong>Scheduled:</strong>{" "} {quiz.scheduledFor
                                                        ? new Date(quiz.scheduledFor).toLocaleString()
                                                        : "Not Scheduled"}
                                                </p>

                                            </CardBody>
                                            <CardFooter className="d-flex justify-content-between align-items-center">
                                                <small className="text-muted mb-0">
                                                    Created: {new Date(quiz.createdAt).toLocaleDateString()}
                                                </small>
                                                <ButtonGroup size="sm">
                                                    <Button
                                                        color="dark"
                                                        title="Reschedule"
                                                        onClick={() => {
                                                            setModalQuizId(quiz._id);
                                                            setFormData({
                                                                Department: quiz.departmentId || "",
                                                                ClassName: quiz.classId || "",
                                                                scheduledFor: quiz.scheduledFor ? new Date(quiz.scheduledFor) : null,
                                                            });
                                                            setModalOpen(true);
                                                        }}
                                                    >
                                                        <i className="fas fa-calendar-alt me-1"></i>
                                                    </Button>

                                                    <Button
                                                        color="danger"
                                                        title="Delete"
                                                        onClick={() => handleDeleteQuiz(quiz._id)}>
                                                        <i className="fas fa-trash me-1"></i>
                                                    </Button>
                                                </ButtonGroup>
                                            </CardFooter>
                                        </Card>
                                    </Col>
                                )))
                                : (
                                    <Col>
                                        <p className="text-center">No quizzes found.</p>
                                    </Col>
                                )}
                    </Row>
                </Card>
            </Container>

            <Modal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)}>
                <div
                    className="modal-header justify-content-between align-items-center "
                    toggle={() => setModalOpen(!modalOpen)}>
                    <h5>
                        Reschdule Quiz</h5>
                    <button
                        aria-label="Close"
                        className="close"
                        type="button"
                        onClick={() => {
                            setModalOpen(false);
                        }}>
                        <i className="fas fa-close"></i>
                    </button>
                </div>

                <ModalBody>
                    <div>
                        <FormGroup>
                            <label className="form-control-label" htmlFor="DepartmentId">
                                Assign to Class & Department
                            </label>
                            <Input
                                type="select"
                                name="DepartmentId"
                                id="DepartmentId"
                                className="form-control-alternative"
                                value={formData.Department}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    Department: e.target.value
                                })}>
                                <option value="">Select Department</option>
                                {departmentData && departmentData.length > 0
                                    ? (departmentData.map((dept, index) => (
                                        <option key={index} value={dept.ID}>
                                            {dept.DepartmentName}
                                        </option>
                                    )))
                                    : (
                                        <option disabled>No departments found</option>
                                    )
                                }
                            </Input>
                            <Input
                                type="select"
                                name="classId"
                                id="classId"
                                className="form-control-alternative"
                                value={formData.ClassName}
                                disabled={false}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    ClassName: e.target.value
                                })}>
                                <option value="">Select Class</option>
                                {students && students.length > 0
                                    ? (students.map((dept, index) => (
                                        <option key={index} value={dept.ID}>
                                            {dept.ClassName}
                                        </option>
                                    )))
                                    : (
                                        <option disabled>No classes found</option>
                                    )}
                            </Input>
                            <FormGroup className="mb-3 p-2">
                                <Label>Schedule Quiz:
                                </Label>
                                <i className="fas fa-calendar-alt ml-2 mr-1"></i>
                                <DatePicker
                                    selected={formData.scheduledFor
                                        ? new Date(formData.scheduledFor)
                                        : null}
                                    onChange={(date) => setFormData({
                                        ...formData,
                                        scheduledFor: date
                                    })}
                                    showTimeSelect
                                    dateFormat="Pp"
                                    className="form-control"
                                    placeholderText="Select date and time" />
                            </FormGroup>

                        </FormGroup>
                    </div>
                </ModalBody>
                <ModalFooter>
                    <RBButton
                        color="primary"
                        onClick={() => {
                            setModalOpen(false);
                            handleRescheduleQuiz()
                        }}>
                        Save
                    </RBButton>{" "}
                    <RBButton
                        color="secondary"
                        onClick={() => {
                            setModalOpen(false);
                        }}>
                        Cancel
                    </RBButton>
                </ModalFooter>
            </Modal>
        </div>
    );
};

export default ViewQuiz;
