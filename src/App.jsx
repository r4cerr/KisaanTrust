import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Farmer from "./pages/Farmer";
import Consumer from "./pages/Consumer";
import Transporter from "./pages/Transporter";
import ProtectedRoute from "./ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/farmer"
          element={
            <ProtectedRoute>
              <Farmer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/consumer"
          element={
            <ProtectedRoute>
              <Consumer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/transporter"
          element={
            <ProtectedRoute>
              <Transporter />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
