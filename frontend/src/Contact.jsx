import React from 'react';
import './Contact.css';
import axios from 'axios';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css"

const Contact = ({ contacts, reload, setReload, setId }) => {

    const deleteContact = async (id) => {
        const api = await axios.delete(`http://localhost:2000/delete/${id}`,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        )
        console.log("Deleted Data", api)
        setReload(!reload)
        toast('Data Deleted', {
            position: "top-right",
            autoClose: 1200,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,
        });
    }

    return (
        <div className="contact-container">
            <h2 className="contact-header">Contact List</h2>
            <div className="contact-list">
                {contacts.map((contact) => (
                    <div key={contact._id} className="contact-card">
                        <h3 className="contact-name">{contact.name}</h3>
                        <div className="contact-details">
                            <p className="contact-email">
                                <span className="contact-label">Email:</span> {contact.gmail}
                            </p>
                            <p className="contact-phone">
                                <span className="contact-label">Phone:</span> {contact.phone}
                            </p>
                        </div>
                        <div className="contact-actions">
                            <button className="btn btn-edit" onClick={() => setId(contact._id)} >Edit</button>
                            <button className="btn btn-delete" onClick={() => deleteContact(contact._id)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Contact;