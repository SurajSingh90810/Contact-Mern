import React from 'react'
import axios from "axios"
import { useEffect } from 'react'
import { useState } from 'react'
import Contact from './Contact'
import AddContact from './AddContact'
import { ToastContainer, toast, Bounce } from 'react-toastify';

function App() {

  const [contacts, setContacts] = useState([])
  const [reload, setReload] = useState(false)
  const [id, setId] = useState("")

  const url = "http://localhost:2000/get-contact"

  useEffect(() => {
    const fetchData = async () => {
      const api = await axios.get(`${url}`, {
        headers: {
          "Content-Type": "application/json"
        }
      })

      console.log("All fethed Data", api.data)
      setContacts(api.data.data);
    }
    fetchData()
  }, [reload])

  console.log("Edit ID ", id)

  return (
    <>
      <ToastContainer />
      <AddContact reload={reload} setReload={setReload} id={id} setId={setId} contacts={contacts} />
      <Contact contacts={contacts} reload={reload} setReload={setReload} setId={setId} />

    </>
  )
}

export default App