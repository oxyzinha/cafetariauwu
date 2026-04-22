import React, { useState } from "react";

const Login = ({ users, setLoggedUser }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      setLoggedUser(user);
      setError("");
    } else {
      setError("Usuário ou senha inválidos");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", maxWidth: 300, margin: "100px auto", padding: 20, background: "#fff", borderRadius: 12, boxShadow: "0 8px 24px rgba(0,0,0,0.1)" }}>
      <h2>Login</h2>
      <input type="text" placeholder="Usuário" value={username} onChange={(e) => setUsername(e.target.value)} style={{ marginBottom: 10, padding: 8, borderRadius: 6, border: "1px solid #ccc" }} />
      <input type="password" placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} style={{ marginBottom: 10, padding: 8, borderRadius: 6, border: "1px solid #ccc" }} />
      <button onClick={handleLogin} style={{ padding: 10, borderRadius: 8, background: "#2563eb", color: "white", fontWeight: 600 }}>Entrar</button>
      {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
    </div>
  );
};

export default Login;