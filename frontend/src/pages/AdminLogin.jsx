import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Logged in");
      navigate("/admin");
    } catch (e) {
      const d = e.response?.data?.detail;
      setErr(typeof d === "string" ? d : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" data-testid="admin-login-page">
      <div className="w-full max-w-md">
        <Link to="/" className="label hover:text-white" data-testid="login-back-link">
          {"<-"} ./home
        </Link>
        <div className="card p-8 mt-4 border-2 border-white" style={{ boxShadow: "12px 12px 0 0 #00d632" }}>
          <div className="label">// auth.exec</div>
          <h1 className="font-mono font-bold uppercase text-white text-3xl tracking-tighter mt-2">
            admin login<span className="caret h-6 ml-1 align-middle inline-block"></span>
          </h1>
          <p className="mt-2 text-sm text-neutral-400">Operators only. Unauthorized access logged.</p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="label block mb-2">email</label>
              <input
                type="email"
                required
                data-testid="login-email-input"
                className="input-mono"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
              />
            </div>
            <div>
              <label className="label block mb-2">password</label>
              <input
                type="password"
                required
                data-testid="login-password-input"
                className="input-mono"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            {err && (
              <div className="font-mono text-sm text-[#ff3366]" data-testid="login-error">
                {"!"} {err}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              data-testid="login-submit-btn"
              className="btn-mono w-full justify-center disabled:opacity-50"
            >
              {loading ? "authenticating..." : "> log in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
