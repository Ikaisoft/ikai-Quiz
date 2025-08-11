import React from 'react'

const Message=()=> {
     const messages = [
        { id: 1, sender: "John Doe", text: "Hello, Admin!" },
        { id: 2, sender: "Jane Smith", text: "I have a question about my account." }
    ];

    return (
        <div style={{ maxWidth: "500px", margin: "40px auto", background: "#fff", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", padding: "32px" }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "24px" }}>
                <i className="fas fa-envelope" style={{ fontSize: "2rem", color: "#5e72e4", marginRight: "12px" }}></i>
                <span style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#32325d" }}>Messages</span>
            </div>
            <h2 style={{ color: "#5e72e4", marginBottom: "16px" }}>Incoming Messages</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {messages.map((msg) => (
                    <li key={msg.id} style={{ background: "#f6f9fc", borderRadius: "6px", padding: "16px", marginBottom: "12px", boxShadow: "0 1px 3px rgba(50,50,93,0.05)" }}>
                        <strong style={{ color: "#32325d" }}>{msg.sender}:</strong> <span style={{ color: "#525f7f" }}>{msg.text}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default Message;
