export default function ProductCard({ product, onBuy }) {
  return (
    <div className="card flex flex-col" data-testid={`product-card-${product.id}`}>
      <div className="relative aspect-[4/3] overflow-hidden border-b border-[#1f1f1f] bg-black">
        <img
          src={product.image_url}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 label bg-black/70 border border-[#1f1f1f] px-2 py-1">
          {product.category}
        </div>
        {!product.in_stock && (
          <div className="absolute top-3 right-3 label bg-white text-black px-2 py-1 font-bold">
            sold out
          </div>
        )}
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
            ${Number(product.price).toFixed(2)}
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
