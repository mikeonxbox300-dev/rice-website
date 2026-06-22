import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

export default function Legal() {
  return (
    <div className="min-h-screen" data-testid="legal-page">
      <nav className="border-b border-[#1a1a1a] backdrop-blur bg-black/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="font-mono font-bold text-white uppercase tracking-[0.18em]" data-testid="legal-home-link">
            {"<"}rice<span className="text-[#b026ff]">.services</span>{"/>"}
          </Link>
          <Link to="/" className="btn-ghost"><FaArrowLeft /> back</Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="label">// legal.md</div>
        <h1 className="font-mono font-extrabold uppercase text-white text-4xl sm:text-5xl tracking-tighter mt-2">
          terms & <span className="text-[#b026ff] glow-green">educational notice</span>
        </h1>

        <div className="card-static p-6 mt-8 space-y-5 font-mono text-sm leading-relaxed text-neutral-300">
          <Section title="01 // educational purpose only">
            All digital goods listed on rice.services — including but not limited to bots, generators, kits,
            scripts, tooling, configs, and any other items — are sold and distributed strictly for
            <span className="text-white"> educational, research, and demonstration purposes</span>. They are intended
            to help operators understand how systems work, how attacks function, and how defenses can be improved.
          </Section>

          <Section title="02 // not responsible for misuse">
            We are not responsible for anything that happens outside of our Discord server. Once a buyer receives
            a product, the buyer alone is responsible for how they use it. We do not condone, encourage, or assist
            in any unlawful use, harassment, raiding, fraud, or violation of any platform&apos;s terms of service.
          </Section>

          <Section title="03 // buyer responsibility">
            By purchasing, you affirm that:
            <ul className="list-disc list-inside mt-2 space-y-1 text-neutral-400">
              <li>You are of legal age in your jurisdiction.</li>
              <li>You will use the product only on systems you own or have explicit written permission to test.</li>
              <li>You will comply with the laws of your country and with Discord&apos;s Terms of Service.</li>
              <li>You accept full responsibility for any consequences of your use.</li>
            </ul>
          </Section>

          <Section title="04 // no refunds on digital goods">
            All sales are final. Because items are delivered digitally over Discord and cannot be &ldquo;returned,&rdquo;
            we do not offer refunds. If a delivery issue occurs, open a ticket within 24 hours and we&apos;ll make it right.
          </Section>

          <Section title="05 // payments">
            Payments are sent via Cashapp to <span className="text-[#b026ff]">$mike2shifty2</span>. We never ask for your
            password, token, or 2FA codes. Anyone who does is impersonating us — report them in the Discord.
          </Section>

          <Section title="06 // contact">
            Questions, takedowns, or disputes? Open a ticket in our Discord or email{" "}
            <a href="mailto:respectrice97@gmail.com" className="text-white hover:text-[#b026ff]">respectrice97@gmail.com</a>.
          </Section>

          <div className="border-t border-[#1a1a1a] pt-4 text-xs text-neutral-500">
            Last updated: {new Date().toLocaleDateString()}. By using this site or purchasing any product, you
            acknowledge that you have read and agreed to these terms.
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <h2 className="font-mono font-bold uppercase text-white text-base tracking-tight">{title}</h2>
      <div className="mt-2 text-neutral-300">{children}</div>
    </div>
  );
}
