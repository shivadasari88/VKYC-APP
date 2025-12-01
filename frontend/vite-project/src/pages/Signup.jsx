import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "customer" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/auth/register", form);
    navigate("/login");
  };

  return (
    <form className="p-6 max-w-md mx-auto" onSubmit={handleSubmit}>
      <h1 className="text-2xl mb-4">Signup</h1>

      <input className="border p-2 w-full" placeholder="Name"
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <input className="border p-2 w-full mt-2" placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })} />

      <input className="border p-2 w-full mt-2" placeholder="Password" type="password"
        onChange={e => setForm({ ...form, password: e.target.value })} />

      <select className="border p-2 w-full mt-2"
        onChange={e => setForm({ ...form, role: e.target.value })}>
        <option value="customer">Customer</option>
        <option value="agent">Agent</option>
        <option value="admin">Admin</option>
      </select>

      <button type="submit" className="bg-blue-500 text-white p-2 w-full mt-4">Register</button>
    </form>
  );
}
