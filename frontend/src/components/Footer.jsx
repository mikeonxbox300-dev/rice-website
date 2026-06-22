import { FaDiscord, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer({ discordUrl, cashappTag }) {
  return (
    <footer className="mt-20 border-t border-[#1a1a1a]">
      {/* Disclaimer band */}
      <div className="bg-[#0a0a0a] border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-start gap-3" data-testid="disclaimer">
          <span className="font-mono text-xs text-[#ffd600] uppercase tracking-[0.18em] mt-0.5">⚠ notice</span>
          <p className="font-mono text-xs sm:text-sm text-neutral-400 leading-relaxed">
            We are not responsible for anything that happens outside of this server.
            Whatever we offer is for <span className="text-white underline decoration-[#b026ff] underline-offset-4">educational</span> purposes only.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="font-mono font-bold text-white uppercase tracking-[0.18em]">
            {"<"}rice<span className="text-[#b026ff]">.services</span>{"/>"}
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
            <Link to="/legal" data-testid="footer-legal-link" className="text-neutral-400 hover:text-white">./legal</Link>
          </div>
        </div>

        <div>
          <div className="label mb-3">// support</div>
          <p className="font-mono text-xs text-neutral-400 leading-relaxed mb-3">
            Need help? Open a ticket in our Discord, or email us directly.
          </p>
          <div className="flex flex-col gap-2">
            <a
              href={discordUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-discord w-fit"
              data-testid="footer-discord-btn"
            >
              <FaDiscord /> Open a Ticket
            </a>
            <a
              href="mailto:respectrice97@gmail.com"
              className="btn-ghost w-fit"
              data-testid="footer-email-btn"
            >
              <FaEnvelope /> respectrice97@gmail.com
            </a>
          </div>
          <div className="mt-4 font-mono text-xs text-neutral-500">
            cashtag: <span className="text-[#b026ff]">{cashappTag}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between text-xs font-mono text-neutral-600">
          <span>{"// © " + new Date().getFullYear() + " rice.services"}</span>
          <span>{"build: stable.002"}</span>
        </div>
      </div>
    </footer>
  );
}
