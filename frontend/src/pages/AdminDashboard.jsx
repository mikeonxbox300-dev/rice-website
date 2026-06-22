import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

const empty = { name: "", price: "", description: "", image_url: "", category: "Digital", in_stock: true, featured: false, warning: "" };

export default function AdminDashboard() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [analytics, setAnalytics] = useState(null);
  const [winSel, setWinSel] = useState("24h");
  const [catFilter, setCatFilter] = useState("all");

  useEffect(() => {
    if (!loading && !user) navigate("/admin/login");
  }, [loading, user, navigate]);

  const fetchProducts = async () => {
    const { data } = await api.get("/products");
    setProducts(data);
  };

  const fetchAnalytics = async () => {
    try {
      const { data } = await api.get(`/admin/analytics?window=${winSel}&category=${encodeURIComponent(catFilter)}`);
      setAnalytics(data);
    } catch { /* ignore */ }
  };

  useEffect(() => { if (user) fetchAnalytics(); }, [user, winSel, catFilter]);

  const resetAnalytics = async () => {
    if (!window.confirm("Purge ALL buy-intent history? This cannot be undone.")) return;
    const { data } = await api.delete("/admin/analytics");
    toast.success(`Purged ${data.deleted} intents`);
    fetchAnalytics();
  };

  useEffect(() => {
    if (user) { fetchProducts(); fetchAnalytics(); }
  }, [user]);

  const restock = async (id) => {
    await api.put(`/products/${id}`, { in_stock: true });
    toast.success("Restocked");
    fetchProducts();
    fetchAnalytics();
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Max file size is 5 MB");
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { data } = await api.post("/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setForm((f) => ({ ...f, image_url: data.url }));
      toast.success("Image uploaded");
    } catch (err) {
      const d = err.response?.data?.detail;
      toast.error(typeof d === "string" ? d : "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.image_url) {
      toast.error("Please upload or paste an image URL");
      return;
    }
    setBusy(true);
    try {
      const payload = {
        name: form.name,
        price: parseFloat(form.price),
        description: form.description,
        image_url: form.image_url,
        category: form.category || "Digital",
        in_stock: !!form.in_stock,
        featured: !!form.featured,
        warning: form.warning || null,
      };
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
        toast.success("Product updated");
      } else {
        await api.post("/products", payload);
        toast.success("Product created");
      }
      setForm(empty);
      setEditingId(null);
      fetchProducts();
    } catch (e) {
      const d = e.response?.data?.detail;
      toast.error(typeof d === "string" ? d : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      price: p.price,
      description: p.description,
      image_url: p.image_url,
      category: p.category,
      in_stock: p.in_stock,
      featured: !!p.featured,
      warning: p.warning || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    toast.success("Deleted");
    fetchProducts();
  };

  const resolveImg = (url) => {
    if (!url) return "";
    if (url.startsWith("/api/")) return `${process.env.REACT_APP_BACKEND_URL}${url}`;
    return url;
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center font-mono text-neutral-500">
        booting...
      </div>
    );
  }

  return (
    <div className="min-h-screen" data-testid="admin-dashboard">
      <nav className="border-b border-[#1a1a1a] backdrop-blur bg-black/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="font-mono font-bold text-white uppercase tracking-[0.18em]" data-testid="admin-home-link">
            {"<"}rice<span className="text-[#b026ff]">.services</span>{"/>"} <span className="text-neutral-500">/ admin</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="label hidden sm:inline">{user.email}</span>
            <button onClick={() => { logout(); navigate("/admin/login"); }} className="btn-ghost" data-testid="admin-logout-btn">
              log out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-5 gap-8">
        {analytics && (
          <section className="lg:col-span-5" data-testid="analytics-panel">
            <div className="card-static p-6">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <div className="label">// analytics.live</div>
                  <h2 className="font-mono font-bold uppercase text-white text-xl mt-1 tracking-tight">buy-intent leaderboard</h2>
                </div>
                <div className="flex gap-2 items-center flex-wrap">
                  <select value={winSel} onChange={(e) => setWinSel(e.target.value)} data-testid="analytics-window" className="input-mono !w-auto !py-1 !px-2 text-xs">
                    <option value="1h">1h</option><option value="24h">24h</option><option value="7d">7d</option><option value="30d">30d</option><option value="all">all</option>
                  </select>
                  <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} data-testid="analytics-category" className="input-mono !w-auto !py-1 !px-2 text-xs">
                    <option value="all">all categories</option>
                    {[...new Set(products.map((p) => p.category).filter(Boolean))].map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <span className="chip chip-green">window: <span className="ml-1">{analytics.total_window}</span></span>
                  <span className="chip">all-time: <span className="text-white ml-1">{analytics.total_all}</span></span>
                  <button onClick={resetAnalytics} data-testid="analytics-reset-btn" className="btn-ghost !py-1 !px-2 text-xs hover:!bg-[#ff3366] hover:!border-[#ff3366]">reset</button>
                </div>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full font-mono text-sm" data-testid="analytics-table">
                  <thead>
                    <tr className="text-left text-neutral-500 border-b border-[#1a1a1a]">
                      <th className="py-2 label">product</th>
                      <th className="py-2 label">category</th>
                      <th className="py-2 label">intents</th>
                      <th className="py-2 label">status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.rows.map((r) => (
                      <tr key={r.product_id} className="border-b border-[#0f0f0f]" data-testid={`analytics-row-${r.product_id}`}>
                        <td className="py-2 text-white truncate max-w-[280px]">{r.name}</td>
                        <td className="py-2 text-neutral-400">{r.category}</td>
                        <td className="py-2 text-[#b026ff] font-bold">{r.intents_window}</td>
                        <td className="py-2">
                          {r.in_stock ? <span className="chip chip-green">in stock</span> : <span className="chip" style={{background:"#ff3366",color:"#fff",borderColor:"#ff3366"}}>sold out</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        <section className="lg:col-span-2">
          <div className="card-static p-6 border-2 border-white">
            <div className="label">// {editingId ? "edit_product" : "new_product"}</div>
            <h2 className="font-mono font-bold uppercase text-white text-2xl mt-2 tracking-tight">
              {editingId ? "edit" : "add"} product
            </h2>
            <form onSubmit={submit} className="mt-5 space-y-4">
              <Field label="name">
                <input className="input-mono" required value={form.name} data-testid="form-name-input"
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </Field>
              <Field label="price (usd)">
                <input className="input-mono" required type="number" step="0.01" min="0" value={form.price} data-testid="form-price-input"
                  onChange={(e) => setForm({ ...form, price: e.target.value })} />
              </Field>
              <Field label="category">
                <input className="input-mono" value={form.category} data-testid="form-category-input"
                  onChange={(e) => setForm({ ...form, category: e.target.value })} />
              </Field>

              <Field label="product image">
                {form.image_url && (
                  <div className="mb-3 border border-[#1a1a1a] p-2 flex items-center gap-3">
                    <img src={resolveImg(form.image_url)} alt="preview" className="w-16 h-16 object-cover border border-[#2a2a2a]" />
                    <span className="font-mono text-xs text-neutral-400 truncate flex-1">{form.image_url}</span>
                    <button type="button" onClick={() => setForm({ ...form, image_url: "" })} className="btn-ghost !py-1 !px-2 text-xs" data-testid="form-image-clear">x</button>
                  </div>
                )}
                <label className="btn-ghost cursor-pointer w-full justify-center" data-testid="form-upload-label">
                  {uploading ? "uploading..." : "+ upload image (jpg/png/webp, max 5mb)"}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="hidden"
                    onChange={handleUpload}
                    disabled={uploading}
                    data-testid="form-upload-input"
                  />
                </label>
                <div className="mt-2 label">or paste url</div>
                <input className="input-mono mt-1" value={form.image_url} data-testid="form-image-input"
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." />
              </Field>

              <Field label="description">
                <textarea className="input-mono min-h-[100px]" required value={form.description} data-testid="form-desc-input"
                  onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </Field>
              <Field label="warning / risk note (optional)">
                <textarea
                  className="input-mono min-h-[70px]"
                  value={form.warning}
                  data-testid="form-warning-input"
                  placeholder="e.g. self-bot · may flag account · educational use only"
                  onChange={(e) => setForm({ ...form, warning: e.target.value })}
                />
              </Field>
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.in_stock} data-testid="form-stock-checkbox"
                    onChange={(e) => setForm({ ...form, in_stock: e.target.checked })} />
                  <span className="label">in stock</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.featured} data-testid="form-featured-checkbox"
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
                  <span className="label" style={{ color: "#b026ff" }}>featured</span>
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button className="btn-mono flex-1 justify-center" disabled={busy} data-testid="form-submit-btn">
                  {busy ? "saving..." : editingId ? "> update" : "> create"}
                </button>
                {editingId && (
                  <button type="button" className="btn-ghost" onClick={() => { setEditingId(null); setForm(empty); }} data-testid="form-cancel-btn">
                    cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </section>

        <section className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="label">// inventory ({products.length})</div>
              <h2 className="font-mono font-bold uppercase text-white text-2xl tracking-tight mt-1">products</h2>
            </div>
          </div>
          <div className="space-y-3">
            {products.map((p) => (
              <div key={p.id} className="card-static p-4 flex items-center gap-4" data-testid={`admin-row-${p.id}`}>
                <img src={resolveImg(p.image_url)} alt={p.name} className="w-16 h-16 object-cover border border-[#1a1a1a] grayscale" />
                <div className="flex-1 min-w-0">
                  <div className="font-mono font-bold uppercase text-white text-sm truncate flex items-center gap-2">
                    {p.name}
                    {p.featured && <span className="chip chip-green !py-0.5 !px-1.5">★ featured</span>}
                  </div>
                  <div className="font-mono text-xs text-neutral-500 truncate">{p.category} · {p.in_stock ? "in stock" : "sold out"}</div>
                </div>
                <div className="font-mono font-extrabold text-white">${Number(p.price).toFixed(2)}</div>
                <div className="flex gap-2">
                  {!p.in_stock && (
                    <button onClick={() => restock(p.id)} className="btn-ghost !py-2 !px-3 text-xs hover:!bg-[#b026ff] hover:!border-[#b026ff]" data-testid={`admin-restock-${p.id}`}>restock</button>
                  )}
                  <button onClick={() => startEdit(p)} className="btn-ghost !py-2 !px-3 text-xs" data-testid={`admin-edit-${p.id}`}>edit</button>
                  <button onClick={() => remove(p.id)} className="btn-ghost !py-2 !px-3 text-xs hover:!bg-[#ff3366] hover:!border-[#ff3366]" data-testid={`admin-delete-${p.id}`}>del</button>
                </div>
              </div>
            ))}
            {products.length === 0 && (
              <div className="card-static p-8 text-center font-mono text-neutral-500" data-testid="admin-empty">
                no products yet — add your first.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="label block mb-2">{label}</label>
      {children}
    </div>
  );
}
