export default function ProductCard({ product, onBuy }) {
  return (
    <div className="card flex flex-col group relative" data-testid={`product-card-${product.id}`}>
      {/* corner accent */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00ff66] opacity-0 group-hover:opacity-100 transition" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00ff66] opacity-0 group-hover:opacity-100 transition" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00ff66] opacity-0 group-hover:opacity-100 transition" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00ff66] opacity-0 group-hover:opacity-100 transition" />

      <div className="relative aspect-[4/3] overflow-hidden border-b border-[#1a1a1a] bg-black">
        <img
          src={product.image_url}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-3 left-3 chip">{product.category}</div>
        {!product.in_stock && (
          <div className="absolute top-3 right-3 chip" style={{ background: "#fff", color: "#000", borderColor: "#fff" }}>
            sold out
          </div>
        )}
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
        <div className="mt-5 flex items-center justify-between">
          <div className="font-mono font-extrabold text-white text-2xl" data-testid={`product-price-${product.id}`}>
            <span className="text-[#00ff66] mr-1">$</span>{Number(product.price).toFixed(2)}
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
