const BACKEND = process.env.REACT_APP_BACKEND_URL;

function resolveImg(url) {
  if (!url) return "";
  if (url.startsWith("/api/")) return `${BACKEND}${url}`;
  return url;
}

function isNew(createdAt) {
  if (!createdAt) return false;
  const days = (Date.now() - new Date(createdAt).getTime()) / 86400000;
  return days >= 0 && days <= 7;
}

export default function ProductCard({ product, onBuy }) {
  const newDrop = isNew(product.created_at);
  const featured = !!product.featured;

  return (
    <div className="card flex flex-col group relative" data-testid={`product-card-${product.id}`}>
      {/* corner accents */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#b026ff] opacity-0 group-hover:opacity-100 transition" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#b026ff] opacity-0 group-hover:opacity-100 transition" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#b026ff] opacity-0 group-hover:opacity-100 transition" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#b026ff] opacity-0 group-hover:opacity-100 transition" />

      {/* Top-right badges */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5 items-end">
        {featured && (
          <span className="chip chip-green !py-1 !px-2" data-testid={`badge-featured-${product.id}`}>
            ★ featured
          </span>
        )}
        {newDrop && (
          <span className="chip !py-1 !px-2" style={{ background: "#fff", color: "#000", borderColor: "#fff" }} data-testid={`badge-new-${product.id}`}>
            new drop
          </span>
        )}
        {!product.in_stock && (
          <span className="chip !py-1 !px-2" style={{ background: "#ff3366", color: "#fff", borderColor: "#ff3366" }}>
            sold out
          </span>
        )}
      </div>

      <div className="relative aspect-[4/3] overflow-hidden border-b border-[#1a1a1a] bg-black">
        <img
          src={resolveImg(product.image_url)}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-3 left-3 chip">{product.category}</div>
        <div className="absolute bottom-3 left-3 label text-neutral-200 font-mono">
          // sku_{product.id.slice(0, 6)}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3
          className="font-mono font-bold uppercase text-white text-lg tracking-tight"
          data-testid={`product-name-${product.id}`}
        >
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-neutral-400 leading-relaxed flex-1">
          {product.description}
        </p>
        {product.warning && (
          <div className="mt-3 border border-[#3a1a4f] bg-[rgba(176,38,255,0.06)] p-2 text-xs font-mono text-[#d8a5ff]" data-testid={`product-warning-${product.id}`}>
            <span className="text-[#ffd600]">⚠</span> {product.warning}
          </div>
        )}
        <div className="mt-5 flex items-center justify-between">
          <div className="font-mono font-extrabold text-white text-2xl" data-testid={`product-price-${product.id}`}>
            <span className="text-[#b026ff] mr-1">$</span>{Number(product.price).toFixed(2)}
          </div>
          <button
            disabled={!product.in_stock}
            onClick={() => onBuy(product)}
            data-testid={`product-buy-btn-${product.id}`}
            className="btn-mono disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {">"} buy
          </button>
        </div>
      </div>
    </div>
  );
}
