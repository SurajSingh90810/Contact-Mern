import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css"

function AddContact({ reload, setReload, id, setId, contacts }) {
  const [name, setName] = useState("");
  const [gmail, setGmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (id) {
      const contactToEdit = contacts.find(contact => contact._id === id);
      if (contactToEdit) {
        setName(contactToEdit.name);
        setGmail(contactToEdit.gmail);
        setPhone(contactToEdit.phone);
      }
    } else {
      setName("");
      setGmail("");
      setPhone("");
    }
  }, [id, contacts]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await axios.put(
          `http://localhost:2000/edit/${id}`,
          { name, gmail, phone },
          { headers: { "Content-Type": "application/json" } }
        );
        toast('Data Updated', {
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
      } else {
        await axios.post(
          "http://localhost:2000/",
          { name, gmail, phone },
          { headers: { "Content-Type": "application/json" } }
        );

        toast('Data Added', {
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

      setName("");
      setGmail("");
      setPhone("");
      setId(null);
      setReload(!reload);

    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className="flex items-center justify-center">
      <form onSubmit={submitHandler} className="bg-white text-gray-500 w-full max-w-[340px] mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-lg shadow-[0px_0px_10px_0px] shadow-black/10">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          {id ? "Edit Contact" : "Add Contact"}
        </h2>

        <input
          id="name"
          className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3"
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          id="email"
          className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3"
          type="email"
          placeholder="Email"
          value={gmail}
          onChange={(e) => setGmail(e.target.value)}
          required
        />
        <input
          id="phone"
          className="w-full border mt-1 bg-indigo-500/5 mb-7 border-gray-500/10 outline-none rounded py-2.5 px-3"
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full mb-3 bg-indigo-500 hover:bg-indigo-600 transition-all active:scale-95 py-2.5 rounded text-white font-medium"
        >
          {id ? "Update Contact" : "Add Contact"}
        </button>
      </form>
    </div>
  );
}

export default AddContact;