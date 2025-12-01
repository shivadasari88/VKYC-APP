import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/auth/login", form);

    localStorage.setItem("token", res.data.token);
    const role = res.data.role;

    if (role === "admin") navigate("/admin");
    else if (role === "agent") navigate("/agent");
    else navigate("/dashboard");
  };

  return (
    <form className="p-6 max-w-md mx-auto" onSubmit={handleSubmit}>
      <h1 className="text-2xl mb-4">Login</h1>

      <input className="border p-2 w-full" placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })} />

      <input className="border p-2 w-full mt-2" placeholder="Password" type="password"
        onChange={e => setForm({ ...form, password: e.target.value })} />

      <button className="bg-green-500 text-white p-2 w-full mt-4">Login</button>
    </form>
  );
}
