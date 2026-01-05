import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("farmer");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const register = async () => {
    setError("");

    if (!email || !password) {
      setError("Email and password required");
      return;
    }

    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);

      await setDoc(doc(db, "users", res.user.uid), {
        role
      });

      navigate(`/${role}`);
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Register</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="farmer">Farmer</option>
          <option value="consumer">Consumer</option>
          <option value="transporter">Transporter</option>
        </select>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="button" onClick={register}>
          Register
        </button>

        <button
          type="button"
          onClick={() => navigate("/login")}
          style={{
            marginTop: "10px",
            background: "transparent",
            border: "none",
            color: "#555",
            fontSize: "0.9rem",
            cursor: "pointer"
          }}
        >
          Already have an account?
        </button>
      </div>
    </div>
  );
}
