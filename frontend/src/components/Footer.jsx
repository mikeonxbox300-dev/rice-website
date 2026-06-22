import { FaDiscord } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer({ discordUrl, cashappTag }) {
  return (
    <footer className="mt-20 border-t border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="font-mono font-bold text-white uppercase tracking-[0.18em]">
            {"<"}rice<span className="text-[#00d632]">.services</span>{"/>"}
          </div>
          <p className="mt-3 text-sm text-neutral-500 max-w-xs">
            Digital goods, ordered through Discord, paid through Cashapp. Built and shipped by humans, not bots.
          </p>
        </div>
        <div>
          <div className="label mb-3">// links</div>
          <div className="flex flex-col gap-2 font-mono text-sm">
            <a href="#products" className="text-neutral-400 hover:text-white">./products</a>
            <a href="#how-to-order" className="text-neutral-400 hover:text-white">./how-to-order</a>
            <Link to="/admin/login" data-testid="footer-admin-link" className="text-neutral-400 hover:text-white">./admin</Link>
          </div>
        </div>
        <div>
          <div className="label mb-3">// contact</div>
          <a
            href={discordUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-discord"
            data-testid="footer-discord-btn"
          >
            <FaDiscord /> Join Discord
          </a>
          <div className="mt-3 font-mono text-xs text-neutral-500">
            cashtag: <span className="text-[#00d632]">{cashappTag}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-[#1f1f1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between text-xs font-mono text-neutral-600">
          <span>{"// © " + new Date().getFullYear() + " rice.services"}</span>
          <span>{"build: stable.001"}</span>
        </div>
      </div>
    </footer>
  );
}
