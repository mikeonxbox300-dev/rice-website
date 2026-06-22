import { FaDiscord } from "react-icons/fa";
import { SiCashapp } from "react-icons/si";

const steps = [
  {
    n: "01",
    title: "send cashapp",
    body: "Send the exact item total to our cashtag.",
    icon: <SiCashapp size={28} />,
    accent: "#00d632",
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
    body: "Drop into our Discord and open a ticket with your screenshot.",
    icon: <FaDiscord size={28} />,
    accent: "#5865f2",
    label: "$ ticket --new",
  },
];

export default function HowToOrder({ cashappTag, discordUrl }) {
  return (
    <section id="how-to-order" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="label">// how_to_order.md</div>
            <h2 className="font-mono font-bold uppercase text-white text-3xl sm:text-4xl md:text-5xl tracking-tighter mt-2">
              three steps. zero friction.
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-500 max-w-sm">
            Every order is handled in-Discord by a human. No bots, no waiting on stripe.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="card p-6 relative" data-testid={`step-card-${s.n}`}>
              <div className="flex items-center justify-between mb-5">
                <span
                  className="font-mono font-extrabold text-5xl"
                  style={{ color: s.accent }}
                >
                  {s.n}
                </span>
                <div className="text-white">{s.icon}</div>
              </div>
              <h3 className="font-mono font-bold uppercase text-white text-xl tracking-tight">
                {s.title}
              </h3>
              <p className="mt-2 text-neutral-400 text-sm leading-relaxed">{s.body}</p>
              <div className="mt-5 border-t border-[#1f1f1f] pt-3 label">{s.label}</div>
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
          <span
            className="font-mono text-sm text-neutral-300 border border-[#2a2a2a] px-3 py-2"
            data-testid="cashapp-tag-text"
          >
            cashtag: <span className="text-[#00d632] font-bold">{cashappTag}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
