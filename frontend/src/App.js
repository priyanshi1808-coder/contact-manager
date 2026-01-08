import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const fetchContacts = async () => {
    const res = await axios.get("http://localhost:5000/api/contacts");
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const addContact = async () => {
    if (!email.includes("@")) {
      alert("Invalid email");
      return;
    }

    await axios.post("http://localhost:5000/api/contacts", {
      name,
      email,
      phone,
    });

    setName("");
    setEmail("");
    setPhone("");
    fetchContacts();
  };

  const deleteContact = async (id) => {
    await axios.delete(`http://localhost:5000/api/contacts/${id}`);
    fetchContacts();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Contacts Manager</h2>

      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <br />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br />
      <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <br />
      <button onClick={addContact}>Add Contact</button>

      <ul>
        {contacts.map((c) => (
          <li key={c.id}>
            {c.name} - {c.email} - {c.phone}
            <button onClick={() => deleteContact(c.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

