import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowToOrder from "@/components/HowToOrder";
import ProductCard from "@/components/ProductCard";
import BuyModal from "@/components/BuyModal";
import Footer from "@/components/Footer";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [config, setConfig] = useState({ cashapp_tag: "$mike2shifty2", discord_url: "https://discord.gg/6MQsDPwQCe" });
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState("all");

  useEffect(() => {
    Promise.all([api.get("/products"), api.get("/config")])
      .then(([p, c]) => {
        setProducts(p.data);
        setConfig(c.data);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean));
    return ["all", ...Array.from(set).sort()];
  }, [products]);

  const visible = useMemo(() => {
    let list = products;
    if (activeCat !== "all") list = list.filter((p) => p.category === activeCat);
    // sort featured first, then newest
    return [...list].sort((a, b) => {
      if ((b.featured ? 1 : 0) - (a.featured ? 1 : 0) !== 0) {
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      }
      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });
  }, [products, activeCat]);

  return (
    <div data-testid="home-page">
      <Navbar discordUrl={config.discord_url} />
      <Hero discordUrl={config.discord_url} />

      <section id="products" className="py-24 border-t border-[#1a1a1a] relative">
        {/* subtle radial glow behind catalog */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full opacity-60"
          style={{ background: "radial-gradient(ellipse, rgba(176,38,255,0.10) 0%, transparent 70%)" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <div className="label">// the_arsenal.list</div>
              <h2 className="font-mono font-extrabold uppercase text-white text-3xl sm:text-4xl md:text-5xl tracking-tighter mt-2">
                the <span className="text-[#b026ff] glow-green">arsenal</span>
              </h2>
              <p className="mt-3 font-mono text-sm text-neutral-500 max-w-lg">
                Nuke bots, Nitro generators, raid kits and more. Browse the stock — every item below is in-stock and ships through Discord.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="status-dot" />
              <span className="font-mono text-xs text-neutral-400 uppercase tracking-[0.2em]">
                {loading ? "loading..." : `${visible.length} of ${products.length} item${products.length === 1 ? "" : "s"}`}
              </span>
            </div>
          </div>

          {/* Category filters */}
          {!loading && categories.length > 1 && (
            <div className="mb-10 flex flex-wrap gap-2" data-testid="category-filters">
              {categories.map((c) => {
                const active = activeCat === c;
                return (
                  <button
                    key={c}
                    onClick={() => setActiveCat(c)}
                    data-testid={`cat-filter-${c}`}
                    className={
                      "font-mono uppercase text-xs tracking-[0.18em] px-3 py-2 border transition " +
                      (active
                        ? "bg-[#b026ff] text-black border-[#b026ff]"
                        : "bg-transparent text-neutral-400 border-[#1a1a1a] hover:border-white hover:text-white")
                    }
                  >
                    {c === "all" ? "// all" : c}
                  </button>
                );
              })}
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div key={i} className="card-static aspect-[4/5] animate-pulse" />
              ))}
            </div>
          ) : visible.length === 0 ? (
            <div className="card-static p-10 text-center text-neutral-500" data-testid="empty-products">
              No products in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} onBuy={setSelected} />
              ))}
            </div>
          )}
        </div>
      </section>

      <HowToOrder cashappTag={config.cashapp_tag} discordUrl={config.discord_url} />

      <Footer discordUrl={config.discord_url} cashappTag={config.cashapp_tag} />

      <BuyModal
        open={!!selected}
        onClose={() => setSelected(null)}
        product={selected}
        cashappTag={config.cashapp_tag}
        discordUrl={config.discord_url}
      />
    </div>
  );
}
