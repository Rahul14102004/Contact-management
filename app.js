import { useEffect, useState } from "react";
import api from "./api";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [contacts, setContacts] = useState([]);

  const loadContacts = async () => {
    const res = await api.get("/contacts");
    setContacts(res.data);
  };

  useEffect(() => {
    loadContacts();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Contact Management</h2>
      <ContactForm refresh={loadContacts} />
      <ContactList contacts={contacts} />
    </div>
  );
}

export default App;
