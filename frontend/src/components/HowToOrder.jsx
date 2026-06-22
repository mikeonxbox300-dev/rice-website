import { FaDiscord } from "react-icons/fa";
import { SiCashapp } from "react-icons/si";

const steps = [
  {
    n: "01",
    title: "send cashapp",
    body: "Send the exact item total to our cashtag.",
    icon: <SiCashapp size={26} />,
    accent: "#b026ff",
    label: "$ pay --to $mike2shifty2",
  },
  {
    n: "02",
    title: "screenshot",
    body: "Capture the payment confirmation screen.",
    icon: <span className="font-mono text-2xl">{"[#]"}</span>,
    accent: "#ffffff",
    label: "$ capture --proof",
  },
  {
    n: "03",
    title: "open ticket",
    body: "Hop into Discord and open a ticket with your screenshot.",
    icon: <FaDiscord size={26} />,
    accent: "#5865f2",
    label: "$ ticket --new",
  },
];

export default function HowToOrder({ cashappTag, discordUrl }) {
  return (
    <section id="how-to-order" className="py-24 border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="label">// how_to_order.md</div>
            <h2 className="font-mono font-extrabold uppercase text-white text-3xl sm:text-4xl md:text-5xl tracking-tighter mt-2">
              three steps. <span className="text-[#b026ff] glow-green">zero friction.</span>
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-500 max-w-sm">
            Need help? Open a ticket in Discord or email
            <a href="mailto:respectrice97@gmail.com" className="text-white hover:text-[#b026ff] ml-1" data-testid="how-email-link">respectrice97@gmail.com</a>.
            For educational use only.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="card p-6 relative" data-testid={`step-card-${s.n}`}>
              <div className="flex items-center justify-between mb-5">
                <span
                  className="font-mono font-extrabold text-6xl"
                  style={{ color: s.accent, textShadow: s.accent === "#b026ff" ? "0 0 18px rgba(176,38,255,0.4)" : "none" }}
                >
                  {s.n}
                </span>
                <div className="text-white">{s.icon}</div>
              </div>
              <h3 className="font-mono font-bold uppercase text-white text-xl tracking-tight">
                {s.title}
              </h3>
              <p className="mt-2 text-neutral-400 text-sm leading-relaxed">{s.body}</p>
              <div className="mt-5 border-t border-[#1a1a1a] pt-3 label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3 items-center">
          <span className="label">ready?</span>
          <a
            href={discordUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-discord"
            data-testid="how-discord-btn"
          >
            <FaDiscord size={18} /> Open Discord
          </a>
          <span className="chip" data-testid="cashapp-tag-text">
            cashtag: <span className="text-[#b026ff] font-bold ml-1">{cashappTag}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
