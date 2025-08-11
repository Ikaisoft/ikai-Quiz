import React, { useEffect, useState } from "react";
import { Button, Input, Label, FormGroup, Row, Col, Container, Card, CardHeader, CardBody } from "reactstrap";
import Customeheader from "components/Headers/CustomeHeader";
import { Editor } from '@tinymce/tinymce-react';
import { Department } from "services/CollegeServices";
import { toast } from "react-toastify";
import { ViewClassApi } from "services/TeacherServices";
import { QuizCreation } from "services/TeacherServices";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function CreateQuizWithTinyEditor() {
  const CollegeId = localStorage.getItem("CollegeId");
  const userId = localStorage.getItem("userId");

  const [students, setStudents] = useState([]);
  const [scheduleDateTime, setScheduleDateTime] = useState(null);
  const [departmentData, setDepartmentData] = useState(null)
  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Mobile: "",
    Department: "",
    Address: "",
  });

  const [questions, setQuestions] = useState([
    {
      questionText: '',
      options: ['', '', '', ''],
      correctOption: 0,
      timeLimit: 30,
      marks: 1,
    },
  ]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        questionText: '',
        options: ['', '', '', ''],
        correctOption: 0,
        timeLimit: 30,
        marks: 1,
      },
    ]);
  };

  const removeQuestion = (index) => {
    const updated = [...questions];
    updated.splice(index, 1);
    setQuestions(updated);
  };

  const handleQuestionChange = (index, field, value) => {
    const updated = [...questions];
    if (field === 'option') {
      updated[index].options[value.optionIndex] = value.optionValue;
    } else {
      updated[index][field] = value;
    }
    setQuestions(updated);
  };
  const fetchClass = async () => {
    const data = {
      CollegeId: CollegeId,
      TeacherId: userId
    };
    const res = await ViewClassApi(data);

    setStudents(res || []);
  };
  useEffect(() => { fetchClass(); }, []);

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
  useEffect(() => {
    fetchDepartment();
  }, [])

  const handleSubmit = async () => {
    if (!formData.Department || !formData.ClassName) {
      toast.error("Please select both Department and Class.");
      return;
    }

    const payload = {
      collegeId: CollegeId,
      userId: userId,
      departmentId: formData.Department,
      classId: formData.ClassName,
      questions: questions.map((q) => ({
        questionText: q.questionText,
        options: q.options.map((opt) => ({ text: opt })),
        correctOption: q.correctOption,
        timeLimit: q.timeLimit,
        marks: q.marks,
      })),
      scheduledFor: scheduleDateTime ? scheduleDateTime.toISOString() : null,


    };

    try {
      const response = await QuizCreation(payload);

      if (response.status === 200 || response.status === 201) {
        toast.success("Quiz created successfully!");

        setQuestions([
          {
            questionText: '',
            options: ['', '', '', ''],
            correctOption: 0,
            timeLimit: 30,
            marks: 1,
          },
        ]);
      } else {
        toast.error(response.data?.message || "Failed to create quiz.");
      }
    } catch (error) {
      console.error("Error submitting quiz:", error);
      toast.error(error.response?.data?.message || "Server error while submitting quiz.");
    }
  };



  return (

    <div className="d-flex flex-column" style={{ minHeight: "93vh" }}>
      <Customeheader />
      <Container className="mt--7 flex-grow-1" fluid>

        <Row>
          <Col>
            <Card>
              <CardHeader>
                <h4 className="mb-3">Create New Quiz</h4>

              </CardHeader>
              <CardBody>
                <div className="container py-4">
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
                      onChange={(e) => setFormData({ ...formData, Department: e.target.value })}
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
                    </Input>
                    <Input
                      type="select"
                      name="classId"
                      id="classId"
                      className="form-control-alternative"
                      value={formData.ClassName}
                      disabled={!formData.Department}

                      onChange={(e) => setFormData({ ...formData, ClassName: e.target.value })}
                    >
                      <option value="">Select Class</option>
                      {students && students.length > 0 ? (
                        students.map((dept, index) => (
                          <option key={index} value={dept.ID}>
                            {dept.ClassName}
                          </option>
                        ))
                      ) : (
                        <option disabled>No classes found</option>
                      )}
                    </Input>


                  </FormGroup>
                  {questions.map((q, idx) => (
                    <div key={idx} className="border p-3 mb-4 rounded bg-white shadow-sm">
                      <Row className="align-items-center mb-2">
                        <Col><strong>Question {idx + 1}</strong></Col>
                        <Col className="text-end">
                          {questions.length > 1 && (
                            <Button color="danger" size="sm" onClick={() => removeQuestion(idx)}>Remove</Button>
                          )}
                        </Col>
                      </Row>

                      <FormGroup>
                        <Label>Question (Rich Text)</Label>
                        <Editor
                          apiKey="3lidfv4bzmln2e63cwgpybaqm5p8o14ure7kcyagdgkckk4y"
                          value={q.questionText}
                          init={{
                            height: 300,
                            menubar: true,
                            plugins: ['lists link image code table image'],

                            toolbar:
                              'undo redo | bold italic underline | alignleft aligncenter alignright | bullist numlist outdent indent | code',

                          }}
                          onEditorChange={(content) => handleQuestionChange(idx, 'questionText', content)}
                        />
                      </FormGroup>

                      <FormGroup>
                        <h6 className="ml-5">Options</h6>
                        {q.options.map((opt, optIdx) => (
                          <Row key={optIdx} className="align-items-center ">
                            <Col xs="0" className="mb-4 ml-7">
                              <Input
                                type="radio"
                                name={`correctOption-${idx}`}
                                checked={q.correctOption === optIdx}
                                onChange={() => handleQuestionChange(idx, 'correctOption', optIdx)}
                              />
                            </Col>
                            <Col className="ml-0 p-3 mr-7">
                              <Input

                                type="text"
                                placeholder={`Option ${optIdx + 1}`}
                                value={opt}
                                onChange={(e) =>
                                  handleQuestionChange(idx, 'option', {
                                    optionIndex: optIdx,
                                    optionValue: e.target.value,
                                  })
                                }
                              />
                            </Col>
                          </Row>
                        ))}
                      </FormGroup>

                      <Row>
                        <Col md="6">
                          <FormGroup>
                            <Label>Time Limit (seconds)</Label>
                            <Input
                              type="number"
                              min="10"
                              max="300"
                              value={q.timeLimit}
                              onChange={(e) => handleQuestionChange(idx, 'timeLimit', parseInt(e.target.value))}
                            />
                          </FormGroup>
                        </Col>
                        <Col md="6">
                          <FormGroup>
                            <Label>Marks</Label>
                            <Input
                              type="number"
                              min="1"
                              max="10"
                              value={q.marks}
                              onChange={(e) => handleQuestionChange(idx, 'marks', parseInt(e.target.value))}
                            />
                          </FormGroup>
                        </Col>
                      </Row>
                      <Row>
                        <Col md="12" >
                          <FormGroup className="mb-3 p-2">
                            <Label>Schedule Quiz: </Label>
                            <i className="fas fa-calendar-alt ml-2"></i>
                            <DatePicker
                              selected={scheduleDateTime}
                              onChange={(date) => setScheduleDateTime(date)}
                              showTimeSelect
                              timeFormat="HH:mm"
                              timeIntervals={15}
                              dateFormat="MMMM d, yyyy h:mm aa"
                              placeholderText="Select date and time"
                              className="form-control ml-2"
                              icon="fas fa-calendar-alt"
                            />
                          </FormGroup>
                        </Col>
                      </Row>
                    </div>
                  ))}

                  <div className="text-center mb-3">
                    <Button color="warning" onClick={addQuestion}>+ Add Question</Button>
                  </div>

                  <div className="text-center">
                    <Button color="primary" onClick={handleSubmit}>✅ Submit Quiz</Button>
                  </div>
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>

    </div>

  );
}
