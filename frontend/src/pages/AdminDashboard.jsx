import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

const empty = { name: "", price: "", description: "", image_url: "", category: "Digital", in_stock: true };

export default function AdminDashboard() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate("/admin/login");
  }, [loading, user, navigate]);

  const fetchProducts = async () => {
    const { data } = await api.get("/products");
    setProducts(data);
  };

  useEffect(() => {
    if (user) fetchProducts();
  }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const payload = {
        name: form.name,
        price: parseFloat(form.price),
        description: form.description,
        image_url: form.image_url,
        category: form.category || "Digital",
        in_stock: !!form.in_stock,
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
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    toast.success("Deleted");
    fetchProducts();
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
      <nav className="border-b border-[#1f1f1f] backdrop-blur bg-black/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="font-mono font-bold text-white uppercase tracking-[0.18em]" data-testid="admin-home-link">
            {"<"}rice<span className="text-[#00d632]">.services</span>{"/>"} <span className="text-neutral-500">/ admin</span>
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
        <section className="lg:col-span-2">
          <div className="card p-6 border-2 border-white">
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
              <Field label="image url">
                <input className="input-mono" required value={form.image_url} data-testid="form-image-input"
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." />
              </Field>
              <Field label="description">
                <textarea className="input-mono min-h-[100px]" required value={form.description} data-testid="form-desc-input"
                  onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </Field>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.in_stock} data-testid="form-stock-checkbox"
                  onChange={(e) => setForm({ ...form, in_stock: e.target.checked })} />
                <span className="label">in stock</span>
              </label>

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
              <div key={p.id} className="card p-4 flex items-center gap-4" data-testid={`admin-row-${p.id}`}>
                <img src={p.image_url} alt={p.name} className="w-16 h-16 object-cover border border-[#1f1f1f] grayscale" />
                <div className="flex-1 min-w-0">
                  <div className="font-mono font-bold uppercase text-white text-sm truncate">{p.name}</div>
                  <div className="font-mono text-xs text-neutral-500 truncate">{p.category} · {p.in_stock ? "in stock" : "sold out"}</div>
                </div>
                <div className="font-mono font-extrabold text-white">${Number(p.price).toFixed(2)}</div>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(p)} className="btn-ghost !py-2 !px-3 text-xs" data-testid={`admin-edit-${p.id}`}>edit</button>
                  <button onClick={() => remove(p.id)} className="btn-ghost !py-2 !px-3 text-xs hover:!bg-[#ff3366] hover:!border-[#ff3366]" data-testid={`admin-delete-${p.id}`}>del</button>
                </div>
              </div>
            ))}
            {products.length === 0 && (
              <div className="card p-8 text-center font-mono text-neutral-500" data-testid="admin-empty">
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
