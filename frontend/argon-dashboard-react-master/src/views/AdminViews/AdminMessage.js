import React from 'react'

const AdminMessage=()=> {
    

    // Example dynamic messages array
    const messages = [
        { id: 1, sender: "John Doe", text: "Hello, Admin!" },
        { id: 2, sender: "Jane Smith", text: "I have a question about my account." }
    ];

    return (
        <>
            <div>
                <h2>Incoming Messages</h2>
                <ul>
                    {messages.map((msg) => (
                        <li key={msg.id}>
                            <strong>{msg.sender}:</strong> {msg.text}
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}
export default AdminMessage;