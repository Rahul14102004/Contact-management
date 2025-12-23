import { useState } from "react";
import api from "../api";

function ContactForm({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async e => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone) {
      alert("Required fields missing");
      return;
    }

    await api.post("/contacts", form);
    setForm({ name: "", email: "", phone: "", message: "" });
    refresh();
  };

  return (
    <form onSubmit={submitForm} className="card p-3">
      <input className="form-control mb-2" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input className="form-control mb-2" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input className="form-control mb-2" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <textarea className="form-control mb-2" name="message" placeholder="Message" value={form.message} onChange={handleChange}></textarea>
      <button className="btn btn-primary">Submit</button>
    </form>
  );
}

export default ContactForm;
