import Marquee from "react-fast-marquee";
import { FaDiscord } from "react-icons/fa";
import { SiCashapp } from "react-icons/si";

export default function Hero({ discordUrl }) {
  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 fade-up">
            <div className="flex items-center gap-3 mb-7">
              <span className="status-dot" />
              <span className="label">system online · accepting orders</span>
            </div>

            <div className="label mb-3 fade-up delay-1">$ ./welcome --user=guest<span className="caret h-3"></span></div>

            <h1 className="font-mono font-extrabold leading-[0.92] tracking-tighter uppercase text-white text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] fade-up delay-1">
              rice
              <br />
              <span className="text-neutral-600">services</span>
              <span className="text-[#00ff66] glow-green">.</span>
            </h1>

            <p className="mt-7 max-w-xl text-neutral-400 text-base md:text-lg leading-relaxed fade-up delay-2">
              Digital goods shipped from a terminal. Send Cashapp,
              screenshot, open a ticket in Discord — get your goods. No accounts,
              no waiting, no nonsense.
            </p>

            <div className="mt-9 flex flex-wrap gap-3 fade-up delay-3" data-testid="hero-ctas">
              <a href="#products" className="btn-mono" data-testid="hero-shop-btn">
                <span>{">"} browse catalog</span>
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

            <div className="mt-12 flex flex-wrap gap-2 fade-up delay-4">
              <span className="chip chip-green"><SiCashapp /> cashapp ready</span>
              <span className="chip"><FaDiscord /> discord native</span>
              <span className="chip">instant delivery</span>
              <span className="chip">no shipping</span>
            </div>
          </div>

          <div className="lg:col-span-5 fade-up delay-2">
            <div className="card-static relative overflow-hidden">
              <div className="absolute inset-0 grid-overlay opacity-50 pointer-events-none" />
              <div className="relative p-5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  <span className="ml-auto label">rice@services ~ %</span>
                </div>
                <pre className="text-xs sm:text-sm leading-6 text-neutral-300 whitespace-pre-wrap font-mono">
{`> connect rice.services
[ok] handshake complete

> list inventory
  3d_asset_pack......`}<span className="text-[#00ff66]">$19.99</span>{`
  stream_overlay.....`}<span className="text-[#00ff66]">$14.99</span>{`
  discord_pfp_pack...`}<span className="text-[#00ff66]">$6.99</span>{`
  ui_kit_terminal....`}<span className="text-[#00ff66]">$24.99</span>{`

> checkout --method cashapp
[->] send to `}<span className="text-[#00ff66]">$mike2shifty2</span>{`
[->] screenshot receipt
[->] open ticket in discord

> status
all systems nominal`}<span className="caret h-3 align-middle"></span>
                </pre>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-4">
              <Stat k="orders" v="100+" />
              <Stat k="avg ship" v="<5m" />
              <Stat k="uptime" v="99.9%" />
            </div>
          </div>
        </div>
      </div>

      <div className="tape py-3 overflow-hidden border-y border-black">
        <Marquee gradient={false} speed={50}>
          <span className="font-mono font-extrabold uppercase tracking-[0.22em] text-sm px-8">
            rice.services • digital goods • cashapp ready • discord native • instant delivery • no shipping • rice.services • digital goods •
          </span>
        </Marquee>
      </div>
    </section>
  );
}

function Stat({ k, v }) {
  return (
    <div className="card-static p-3">
      <div className="label">{k}</div>
      <div className="font-mono font-extrabold text-white text-base mt-1 uppercase">{v}</div>
    </div>
  );
}
