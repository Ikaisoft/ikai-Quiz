import Customeheader from 'components/Headers/CustomeHeader';
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { Card, Container, FormGroup, Input, Row } from 'reactstrap';
import { Department } from 'services/CollegeServices';

const Broadcast = () => {
    const CollegeId = localStorage.getItem("CollegeId");
    const userId = localStorage.getItem("userId");
    const [departmentData, setDepartmentData] = useState(null)
    const [formData, setFormData] = useState({
        Name: "",
        Department: "",
    });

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

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Form submitted with data:", formData);

        setFormData({
            Name: "",
            Email: "",
            Mobile: "",
            Department: "",
            Address: "",
        });
        toast.success("Broadcast message sent successfully!");

    }

    return (
        <div className="d-flex flex-column" style={{ minHeight: "93vh" }}>
            <Customeheader />
            <Container className="mt--4 flex-grow-1" fluid>
                <Card className='p-4'>
                        <h2 style={{ marginBottom: "24px", fontWeight: 600 }}>New Broadcast</h2>
                        <form>
                            <FormGroup>
                                <label className="form-control-label" htmlFor="DepartmentId">
                                    To a Department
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
                            </FormGroup>

                            <div style={{ marginBottom: "16px" }}>
                                <label style={{ fontWeight: 500, display: "block", marginBottom: "6px" }}>Subject</label>
                                <input
                                    type="text"
                                    placeholder="Subject"
                                    style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
                                />
                            </div>
                            <div style={{ marginBottom: "24px" }}>
                                <label style={{ fontWeight: 500, display: "block", marginBottom: "6px" }}>Message</label>
                                <textarea
                                    rows={8}
                                    placeholder="Type your message here..."
                                    style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #ccc", resize: "vertical" }}
                                />
                            </div>
                            <div style={{ marginBottom: "24px" }} className='d-flex flex-column'>
                                <label style={{ fontWeight: 500, display: "block", marginBottom: "6px" }}>Attachment</label>
                                <input
                                    type="file"
                                    style={{ width: "100%", border: "1px solid #ccc", padding: "10px", borderRadius: "4px" }}
                                    multiple={false}
                                />
                            </div>
                            <button
                                type="submit"
                                style={{
                                    background: "#5e72e4",
                                    color: "#fff",
                                    padding: "10px 28px",
                                    border: "none",
                                    borderRadius: "4px",
                                    fontWeight: 600,
                                    cursor: "pointer",
                                    gap: "8px",
                                    display: "flex",
                                    alignItems: "center",
                                }}
                            >
                                Send <i className="ni ni-send"></i> 
                            </button>
                        </form>
                </Card>
            </Container>
        </div>
    )
}
export default Broadcast;

