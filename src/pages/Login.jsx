import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc} from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    if (!email || !password) return;

    const res = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );

    const ref = doc(db, "users", res.user.uid);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      throw new Error("User role not found");
    }

    const { role } = snap.data();
    if (!role) {
      throw new Error("User role not found");
    }

    navigate(`/${role}`);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Login</h2>

        <input
          value={email}
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
        />

        <input
          value={password}
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />

        <button type="button" onClick={login}>Login</button>
        <button className="link-btn" onClick={() => navigate("/register")}>
          Create an account
        </button>
      </div>
    </div>
  );
}
