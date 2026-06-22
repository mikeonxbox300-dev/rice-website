import Marquee from "react-fast-marquee";
import { FaDiscord } from "react-icons/fa";

export default function Hero({ discordUrl }) {
  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-6">
              <span className="label">$</span>
              <span className="label">./welcome --user=guest</span>
              <span className="caret h-3"></span>
            </div>
            <h1 className="font-mono font-extrabold leading-[0.95] tracking-tighter uppercase text-white text-5xl sm:text-6xl md:text-7xl">
              digital goods.
              <br />
              <span className="text-neutral-500">deployed by</span>{" "}
              <span className="text-white">discord.</span>
            </h1>
            <p className="mt-6 max-w-xl text-neutral-400 text-base md:text-lg leading-relaxed">
              A shop run out of a terminal. Pay with Cashapp, screenshot the receipt, open
              a ticket in our Discord — you get your goods. No logins, no shipping, no nonsense.
            </p>

            <div className="mt-8 flex flex-wrap gap-3" data-testid="hero-ctas">
              <a href="#products" className="btn-mono" data-testid="hero-shop-btn">
                <span>{">"} shop now</span>
              </a>
              <a
                href={discordUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-discord"
                data-testid="hero-discord-btn"
              >
                <FaDiscord size={18} /> Join Discord
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              <Stat k="products" v="4+" />
              <Stat k="payments" v="cashapp" />
              <Stat k="support" v="24/7 dm" />
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="card p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-neutral-700" />
                <span className="w-3 h-3 rounded-full bg-neutral-700" />
                <span className="w-3 h-3 rounded-full bg-neutral-700" />
                <span className="ml-auto label">~/terminal</span>
              </div>
              <pre className="text-xs sm:text-sm leading-6 text-neutral-300 whitespace-pre-wrap">
{`> connect shop
[ok] handshake complete

> list inventory
  3d_asset_pack.....$19.99
  stream_overlay....$14.99
  discord_pfp_pack...$6.99
  ui_kit_terminal...$24.99

> checkout --method cashapp
[->] send to $mike2shifty2
[->] screenshot receipt
[->] open ticket in discord

> status
all systems nominal_`}
              </pre>
            </div>
          </div>
        </div>
      </div>

      <div className="tape py-3 overflow-hidden">
        <Marquee gradient={false} speed={50}>
          <span className="font-mono font-bold uppercase tracking-[0.2em] text-sm px-8">
            digital goods • fast delivery • discord-native • cashapp ready • no shipping • instant access • discord-native • digital goods •
          </span>
        </Marquee>
      </div>
    </section>
  );
}

function Stat({ k, v }) {
  return (
    <div className="border border-[#1f1f1f] bg-[#0e0e0e] p-3">
      <div className="label">{k}</div>
      <div className="font-mono font-bold text-white text-sm mt-1 uppercase">{v}</div>
    </div>
  );
}
