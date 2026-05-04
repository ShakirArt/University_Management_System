import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const role = login(email, password);

    if (!role) {
      setError("Invalid credentials");
      return;
    }

    navigate(`/${role}`);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="text-center">Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          className="form-control my-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control my-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="text-danger">{error}</p>}

        <button className="btn btn-primary w-100 mt-2">
          Login
        </button>
      </form>

      <p className="mt-3 text-muted">
        Demo:<br />
        admin@gmail.com<br />
        teacher@gmail.com<br />
        student@gmail.com
      </p>
    </div>
  );
}

export default Login;