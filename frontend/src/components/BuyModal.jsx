import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FaDiscord, FaCopy, FaCheck } from "react-icons/fa";
import { SiCashapp } from "react-icons/si";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import api from "@/lib/api";

export default function BuyModal({ open, onClose, product, cashappTag, discordUrl }) {
  const [copied, setCopied] = useState(false);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (open && product?.id) {
      setQty(1);
      // fire-and-forget webhook ping
      api.post("/notify/buy", { product_id: product.id }).catch(() => {});
    }
  }, [open, product?.id]);

  if (!product) return null;
  const total = Number(product.price) * qty;

  const cashappUrl = `https://cash.app/${cashappTag.replace(/^\$/, "$")}/${total.toFixed(2)}`;
  const handleCopy = () => {
    navigator.clipboard.writeText(cashappTag);
    setCopied(true);
    toast.success("Cashtag copied");
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-testid="buy-modal"
        className="!bg-[#0a0a0a] !border-2 !border-white !rounded-none !p-0 max-w-lg !shadow-[12px_12px_0px_0px_#b026ff]"
      >
        <div className="p-6 border-b border-[#1f1f1f]">
          <div className="flex items-center justify-between">
            <span className="label">// checkout.exec</span>
            <span className="label">order #{product.id.slice(0, 6)}</span>
          </div>
          <DialogHeader className="mt-3">
            <DialogTitle className="font-mono uppercase text-white text-2xl tracking-tight">
              {product.name}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-2 font-mono text-3xl font-extrabold text-white">
            ${total.toFixed(2)}
            <span className="ml-2 text-sm font-mono text-neutral-500">
              ({qty} × ${Number(product.price).toFixed(2)})
            </span>
          </div>

          {/* Quantity selector */}
          <div className="mt-4 flex items-center gap-3" data-testid="qty-selector">
            <span className="label">amount</span>
            <div className="flex items-center border border-[#2a2a2a]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-2 font-mono text-white hover:bg-[#b026ff] hover:text-white transition"
                data-testid="qty-minus"
                aria-label="decrease quantity"
              >−</button>
              <input
                type="number"
                min="1"
                max="99"
                value={qty}
                onChange={(e) => {
                  const v = parseInt(e.target.value, 10);
                  setQty(Number.isFinite(v) && v >= 1 ? Math.min(99, v) : 1);
                }}
                className="w-14 text-center bg-transparent text-white font-mono font-bold focus:outline-none"
                data-testid="qty-input"
              />
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                className="px-3 py-2 font-mono text-white hover:bg-[#b026ff] hover:text-white transition"
                data-testid="qty-plus"
                aria-label="increase quantity"
              >+</button>
            </div>
          </div>

          {product.warning && (
            <div className="mt-3 border border-[#3a1a4f] bg-[rgba(176,38,255,0.08)] p-3 text-xs font-mono text-[#d8a5ff]" data-testid="modal-warning">
              <span className="text-[#ffd600] font-bold">⚠ WARNING</span> · {product.warning}
            </div>
          )}
        </div>

        <div className="p-6 space-y-5">
          <Step n="01" title="Send via Cashapp">
            <div className="flex items-center gap-2 mt-2">
              <div
                className="flex-1 font-mono text-sm bg-[#0e0e0e] border border-[#1f1f1f] px-3 py-2 text-[#b026ff] font-bold"
                data-testid="modal-cashapp-tag"
              >
                {cashappTag}
              </div>
              <button
                onClick={handleCopy}
                className="btn-ghost"
                data-testid="modal-copy-btn"
              >
                {copied ? <FaCheck /> : <FaCopy />} {copied ? "copied" : "copy"}
              </button>
            </div>
            <a
              href={cashappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-cash mt-3 w-full justify-center"
              data-testid="modal-cashapp-link"
            >
              <SiCashapp /> Open Cashapp · ${total.toFixed(2)}
            </a>
          </Step>

          <Step n="02" title="Screenshot the payment">
            <p className="text-sm text-neutral-400 mt-1">
              Snap the confirmation screen showing the amount and recipient.
            </p>
          </Step>

          <Step n="03" title="Open a ticket in Discord">
            <p className="text-sm text-neutral-400 mt-1">
              Drop your screenshot + product name in a new ticket. You&apos;ll get your goods.
            </p>
            <a
              href={discordUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-discord mt-3 w-full justify-center"
              data-testid="modal-discord-link"
            >
              <FaDiscord /> Join & Open Ticket
            </a>
          </Step>

          <div className="pt-2 border-t border-[#1a1a1a] text-center">
            <Link
              to="/legal"
              data-testid="modal-legal-link"
              onClick={onClose}
              className="font-mono text-xs text-neutral-500 hover:text-[#b026ff] underline underline-offset-4"
            >
              By purchasing you agree to the ./legal &amp; educational-use notice
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Step({ n, title, children }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="font-mono text-white font-extrabold text-2xl">{n}</span>
        <h4 className="font-mono uppercase text-white text-base tracking-tight">{title}</h4>
      </div>
      <div className="pl-9">{children}</div>
    </div>
  );
}
