// src/components/Teacher/CreateQuestion.jsx
import React, { useState } from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardHeader,
    CardBody,
    Form,
    FormGroup,
    Label,
    Input,
    Button,
    Alert,
} from "reactstrap";
import { useNavigate } from "react-router-dom";
import Customeheader from "components/Headers/CustomeHeader";
import { CreateQuesSection } from "services/TeacherServices";

const CreateQues = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    /* ───────── state ───────── */
    const [title, setTitle] = useState("");
    const [questionText, setQuestionText] = useState("");
    const [options, setOptions] = useState(["", "", "", ""]);
    const [correctOption, setCorrectOption] = useState(0);
    const [timeLimit, setTimeLimit] = useState(30);
    const [startTime, setStartTime] = useState("");
    const [error, setError] = useState("");

    /* ───────── helpers ───────── */
    const handleOptionChange = (idx, val) => {
        setOptions((prev) => {
            const next = [...prev];
            next[idx] = val;
            return next;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title || !questionText || options.some((o) => !o)) {
            setError("Please fill all fields including every option.");
            return;
        }

        try {
            await CreateQuesSection.post(
                "questions/questionone",
                {
                    questionText,
                    options,
                    correctOption,
                    timeLimit,
                    startTime: startTime
                        ? new Date(new Date(startTime).getTime() - 2000).toISOString()
                        : null,
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert("Question created successfully!");
            navigate("/teacher/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to create question.");
        }
    };

    /* ───────── UI ───────── */
    return (
        <div className="d-flex flex-column" style={{ minHeight: "93vh" }}>
            <Customeheader />

            <Container className="mt--7 flex-grow-1" fluid>
                <Row>
                    <Col lg="9" className="mx-auto">
                        <Card className="shadow">
                            <CardHeader>
                                <h4 className="mb-0">Create New Question</h4>
                            </CardHeader>

                            <CardBody>
                                {error && <Alert color="danger">{error}</Alert>}

                                <Form onSubmit={handleSubmit}>


                                    {/* question text */}
                                    <FormGroup>
                                        <Label>Question Text</Label>
                                        <Input
                                            type="textarea"
                                            rows="3"
                                            value={questionText}
                                            onChange={(e) => setQuestionText(e.target.value)}
                                            placeholder="Write the full question here..."
                                            required
                                        />
                                    </FormGroup>

                                    {/* options */}
                                    <Label className="mt-3 mb-2">Options</Label>
                                    {options.map((opt, idx) => (
                                        
                                            <div className="d-flex align-items-center w-100 ml-2 mb-2">
                                                
                                                <Input
                                                    type="radio"
                                                    name="correctOption"
                                                    checked={correctOption === idx}
                                                    onChange={() => setCorrectOption(idx)}
                                                    className="me-3"
                                                    required
                                                />
                                                <Input
                                                    type="text"
                                                    value={opt}
                                                    onChange={(e) => handleOptionChange(idx, e.target.value)}
                                                    placeholder={`Enter option ${String.fromCharCode(65 + idx)}`}
                                                    required
                                                    className="flex-grow-1"
                                                />
                                            </div>
                                    ))}


                                    <Row>
                                        <Col md="6">
                                            <FormGroup>
                                                <Label>Time Limit (seconds)</Label>
                                                <Input
                                                    type="number"
                                                    min="10"
                                                    max="300"
                                                    value={timeLimit}
                                                    onChange={(e) => setTimeLimit(parseInt(e.target.value))}
                                                    required
                                                />
                                            </FormGroup>
                                        </Col>
                                        <Col md="6">
                                            <FormGroup>
                                                <Label>Start Time (optional)</Label>
                                                <Input
                                                    type="datetime-local"
                                                    value={startTime}
                                                    onChange={(e) => setStartTime(e.target.value)}
                                                />
                                            </FormGroup>
                                        </Col>
                                    </Row>

                                    <div className="text-center">
                                        <Button type="submit" color="primary">
                                            ✅ Create Question
                                        </Button>
                                    </div>
                                </Form>
                            </CardBody>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default CreateQues;
