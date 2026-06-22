import { Link } from "react-router-dom";
import { FaDiscord } from "react-icons/fa";

export default function Navbar({ discordUrl }) {
  return (
    <nav className="sticky top-0 z-30 backdrop-blur-md bg-black/70 border-b border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link
          to="/"
          data-testid="nav-logo"
          className="flex items-center gap-2 font-mono font-bold tracking-tight text-white"
        >
          <span className="text-[#00d632] text-lg">{"<"}</span>
          <span className="text-lg uppercase tracking-[0.18em]">rice<span className="text-[#00d632]">.services</span></span>
          <span className="text-[#00d632] text-lg">{"/>"}</span>
        </Link>

        <div className="flex items-center gap-3">
          <a
            href="#products"
            data-testid="nav-products-link"
            className="hidden sm:inline-block font-mono text-xs uppercase tracking-[0.15em] text-neutral-400 hover:text-white transition"
          >
            ./products
          </a>
          <a
            href="#how-to-order"
            data-testid="nav-how-link"
            className="hidden sm:inline-block font-mono text-xs uppercase tracking-[0.15em] text-neutral-400 hover:text-white transition"
          >
            ./how-to-order
          </a>
          <a
            href={discordUrl || "https://discord.gg/6MQsDPwQCe"}
            target="_blank"
            rel="noreferrer"
            data-testid="nav-discord-btn"
            className="btn-discord"
          >
            <FaDiscord size={16} />
            <span>Discord</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
