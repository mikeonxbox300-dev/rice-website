import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import CodeRain from "@/components/CodeRain";
import Home from "@/pages/Home";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import Legal from "@/pages/Legal";
import { AuthProvider } from "@/context/AuthContext";

export default function App() {
  return (
    <div className="App">
      <CodeRain />
      <div className="code-rain-veil" />
      <div className="scanlines" />
      <div className="app-shell">
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/legal" element={<Legal />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
        <Toaster theme="dark" position="top-right" />
      </div>
    </div>
  );
}
